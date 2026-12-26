import test from 'node:test'
import assert from 'node:assert/strict'
import { createServer } from 'node:http'
import { once } from 'node:events'
import { mkdtemp, readFile, rm, stat } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

import { buildSignedRequest, normalizeAliyunBalance, normalizeAliyunCoupons } from '../lib/host/aliyun-bss.js'
import { normalizeDeepSeekAccountBalance, normalizeDeepSeekApiBalance } from '../lib/host/deepseek-balance.js'
import { normalizeKimiBalance } from '../lib/host/kimi-balance.js'
import { extractWorkspaceName, foldAssistantRecord, parseSessionTextForStudio } from '../lib/host/token-usage.js'
import { apply, extractModelsMeta, inferProviderBalanceSource, readHostThemePreference, syncHostThemePreference } from '../lib/host/index.js'

test('自定义渠道按连接地址、密钥环境变量名、渠道名称依次识别余额源', () => {
  for (const host of ['api.aliyun.com', 'alicloud', 'qianwen', 'modelstudio', 'tongyi']) {
    assert.equal(inferProviderBalanceSource('kimi', { connection: { baseURL: `https://${host}/v1`, apiKeyEnv: 'DEEPSEEK_KEY' } }), 'aliyun')
  }
  assert.equal(inferProviderBalanceSource('qwen', { baseUrl: 'https://api.kimi.ai' }), 'kimi')
  assert.equal(inferProviderBalanceSource('kimi', { url: 'https://api.deepseek.com' }), 'deepseek')
  assert.equal(inferProviderBalanceSource('custom', { connection: { apiKeyEnv: 'MY_ALI_KEY' } }), 'aliyun')
  assert.equal(inferProviderBalanceSource('qwen', { apiKeyEnv: 'MOONSHOT_KEY' }), 'kimi')
  assert.equal(inferProviderBalanceSource('custom', { apiKeyEnv: 'DEEPSEEK_KEY' }), 'deepseek')
  assert.equal(inferProviderBalanceSource('valid', { apiKeyEnv: 'VALID_KEY' }), null)
  for (const [displayName, source] of [['通义千问', 'aliyun'], ['月之暗面', 'kimi'], ['深度求索', 'deepseek']]) {
    assert.equal(inferProviderBalanceSource('custom', { displayName }), source)
  }
})

test('跨设置行汇总渠道，优先保留 llm-pi-ai 原项并忽略数组', () => {
  const rows = [
    { ns: 'custom', value: { providers: { ds: { displayName: 'Kimi' }, Foo: { displayName: '深度求索' } } } },
    { ns: 'invalid', value: { providers: [{ displayName: '百炼' }] } },
    { ns: 'llm-pi-ai', value: { providers: { DS: { connection: { baseURL: 'https://api.aliyun.com' } } } } },
  ]
  const meta = extractModelsMeta({ settings: { describe: () => rows } })
  assert.deepEqual(meta.providerSources, { ds: 'aliyun', foo: 'deepseek' })
  assert.deepEqual(meta.providers, [
    { id: 'DS', balanceSource: 'aliyun', models: [] },
    { id: 'Foo', balanceSource: 'deepseek', models: [] },
  ])
})

test('偏好路由按宿主初始化，双向持久化且只向宿主写入显式变化', async (context) => {
  const dir = await mkdtemp(join(tmpdir(), 'prism-theme-'))
  context.after(() => rm(dir, { recursive: true, force: true }))
  const prefsPath = join(dir, 'prefs.json')
  const writes = []
  let preference = 'light'
  let handler, describeOptions
  const settings = {
    describe(options) {
      describeOptions = options
      return [{ ns: 'other' }, { ns: 'ui-theme', value: { preference } }]
    },
    async update(ns, patch) {
      writes.push([ns, patch])
      preference = patch.preference
    },
  }
  const ctx = {
    get: key => key === 'settings' ? settings : undefined,
    webServer: { register(route) {
      if (route.path === '/dsh-obsidian-prism/prefs') handler = route.handler
    } },
  }
  const dispose = apply(ctx, { prefsPath })
  context.after(() => dispose())
  async function request(method, body) {
    const req = { method, body, socket: { remoteAddress: '127.0.0.1' }, headers: { host: 'localhost' } }
    let result
    await handler(req, {
      writeHead(status) { assert.equal(status, 200) },
      end(data) { result = JSON.parse(data) },
    })
    assert.equal(result.ok, true)
    assert.deepEqual(JSON.parse(await readFile(prefsPath, 'utf8')), result.prefs)
    return result.prefs
  }
  assert.equal((await request('GET')).themeOverride, 'light')
  assert.deepEqual(describeOptions, { redactSecrets: true })
  await request('PUT', { themeOverride: 'dark' })
  await request('PUT', { themeOverride: 'dark' })
  await request('POST', { themeOverride: 'auto' })
  const saved = await request('PUT', { themeOverride: 'light', syncHost: false })
  assert.equal(saved.themeOverride, 'light')
  assert.equal('syncHost' in saved, false)
  await request('PUT', { palette: 'warm' })
  await request('PUT', { themeOverride: 'invalid' })
  assert.equal((await request('GET')).themeOverride, 'auto')
  assert.deepEqual(writes, [['ui-theme', { preference: 'dark' }], ['ui-theme', { preference: 'system' }]])
  settings.update = async () => { throw new Error('只读') }
  assert.equal((await request('PUT', { themeOverride: 'light' })).themeOverride, 'light')
})

test('宿主主题服务缺失、未注册、取值未知或读取异常时不写设置', async () => {
  let count = 0
  const settings = { update() { count++ } }
  for (const describe of [() => [], () => [{ ns: 'ui-theme', value: { preference: 'custom' } }], () => { throw new Error() }]) {
    settings.describe = describe
    assert.equal(readHostThemePreference({ settings }), null)
    await syncHostThemePreference({ settings }, 'dark')
  }
  assert.equal(count, 0)
  await syncHostThemePreference({}, 'light')
  settings.describe = () => [{ ns: 'ui-theme', value: { preference: 'dark' } }]
  await syncHostThemePreference({ settings }, 'light')
  assert.equal(count, 1)
})

test('阿里云 ACS3 签名构造符合规范（CanonicalHeaders 末行无多余空行）', () => {
  const req = buildSignedRequest({
    ak: 'SAMPLE_ACCESS_ID',
    sk: 'TEST_SECRET_KEY',
    action: 'QueryAccountBalance',
    params: {},
    atMs: Date.UTC(2026, 11, 26, 5, 0, 0),
    nonce: 'deadbeef01234567',
  })
  assert.equal(req.method, 'POST')
  assert.equal(req.url, 'https://business.aliyuncs.com/')
  assert.match(req.headers.authorization, /^ACS3-HMAC-SHA256 Credential=SAMPLE_ACCESS_ID,SignedHeaders=/)
  // CanonicalHeaders 之后通过单 \n 与 signedHeaders 分隔，不含连续三个换行
  assert.ok(!req.canonicalRequest.includes('\n\n\n'))
  assert.equal(req.canonicalHash.length, 64)
})

test('阿里云、DeepSeek、Kimi 响应归一化与容错逻辑准确', () => {
  const aliBal = normalizeAliyunBalance({
    Data: { AvailableAmount: '12.345', AvailableCashAmount: '10', CreditAmount: '0', Currency: 'CNY' },
  })
  assert.deepEqual(aliBal, { available: '12.35', cash: '10.00', credit: '0.00', currency: 'CNY' })

  const aliCoupons = normalizeAliyunCoupons({
    Data: {
      CashCoupon: [
        { CashCouponNo: 'B', Balance: '5.50', Status: 'Expired', ExpiryTime: '2026-01-01T00:00:00Z' },
        { CashCouponNo: 'A', Balance: '20.10', Status: 'Available', ExpiryTime: '2027-01-01T00:00:00Z' },
        { CashCouponNo: 'C', Balance: '3.40', Status: 'Available', ExpiryTime: '2026-12-31T00:00:00Z' },
      ],
    },
  })
  assert.equal(aliCoupons.availableBalance, '23.50')
  assert.equal(aliCoupons.activeCount, 2)
  assert.equal(aliCoupons.items[0].no, 'C')

  const dsAcc = normalizeDeepSeekAccountBalance({
    status: 'ready',
    value: [{ currency: 'CNY', balance: '15.20' }],
    bonusWallets: [{ currency: 'CNY', balance: '2.80' }],
  })
  assert.equal(dsAcc.total, '18.00')
  assert.equal(dsAcc.source, 'account')

  const dsApi = normalizeDeepSeekApiBalance({
    is_available: true,
    balance_infos: [{ currency: 'CNY', total_balance: '17.50', granted_balance: '0.00', topped_up_balance: '17.50' }],
  })
  assert.equal(dsApi.total, '17.50')

  const kimi = normalizeKimiBalance({
    data: { available_balance: 45.6, cash_balance: 40, voucher_balance: 5.6 },
  })
  assert.deepEqual(kimi, {
    currency: 'CNY',
    total: '45.60',
    cash: '40.00',
    voucher: '5.60',
    isAvailable: true,
  })
})

test('Token 统计正确折叠今日记录并按 Provider / Model 分桶', () => {
  const dayStart = Date.UTC(2026, 11, 26, 0, 0, 0)
  const acc = {
    today: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0, total: 0, turns: 0 },
    byProvider: {},
    byModel: {},
  }
  // 昨天的数据应被忽略
  foldAssistantRecord(acc, {
    type: 'assistant/message',
    time: dayStart - 1000,
    data: { usage: { totalTokens: 9999 } },
  }, dayStart)
  // 今天的数据应正确计入
  foldAssistantRecord(acc, {
    type: 'assistant/message',
    time: dayStart + 5000,
    data: {
      message: { source: { provider: 'qwen-token-plan-cn', model: 'deepseek-v4.1-flash-1214' } },
      usage: { inputTokens: 1000, outputTokens: 250, cacheReadTokens: 800, totalTokens: 2050 },
    },
  }, dayStart)
  assert.equal(acc.today.total, 2050)
  assert.equal(acc.today.turns, 1)
  assert.equal(acc.byProvider['qwen-token-plan-cn'].output, 250)
  assert.equal(acc.byModel['qwen-token-plan-cn/deepseek-v4.1-flash-1214'].cacheRead, 800)
})

test('三源遥测聚合、偏好持久化、模型元信息与单源故障降级端到端验证', async (t) => {
  const dir = await mkdtemp(join(tmpdir(), 'dsh-op-test-'))
  t.after(() => rm(dir, { recursive: true, force: true }))

  const routes = new Map()
  const kimiHeaders = []
  const mockFetch = async (url, init = {}) => {
    const u = String(url)
    if (u.includes('api.moonshot.cn')) {
      kimiHeaders.push(init.headers.Authorization)
      return new Response(JSON.stringify({
        data: { available_balance: 30.5, cash_balance: 20.5, voucher_balance: 10 },
      }), { status: 200, headers: { 'content-type': 'application/json' } })
    }
    if (u.includes('business.aliyuncs.com')) {
      const action = init.headers?.['x-acs-action']
      if (action === 'QueryAccountBalance') {
        return new Response(JSON.stringify({
          Data: { AvailableAmount: '10.00', AvailableCashAmount: '10.00', CreditAmount: '0.00', Currency: 'CNY' },
        }), { status: 200 })
      }
      return new Response(JSON.stringify({
        Data: { CashCoupon: [{ CashCouponNo: 'CP1', Balance: '5.00', Status: 'Available' }] },
      }), { status: 200 })
    }
    return new Response('unexpected', { status: 500 })
  }

  const ctx = {
    get(key) {
      if (key === 'dshHomePath') return (...parts) => join(dir, ...parts)
      if (key === 'credentials') {
        return {
          async resolve(ref) {
            if (ref === 'ALIYUN_BILLING_AK') return { value: 'ak_mock' }
            if (ref === 'ALIYUN_BILLING_SK') return { value: 'sk_mock' }
            if (ref === 'MOONSHOTAI_CN_API_KEY') return { value: 'kimi_mock' }
            return undefined
          },
        }
      }
      if (key === 'deepseekAccount') {
        return {
          async getBalance() {
            return {
              status: 'ready',
              value: [{ currency: 'CNY', balance: '17.50' }],
              bonusWallets: [{ currency: 'CNY', balance: '0.50' }],
            }
          },
        }
      }
      if (key === 'settings') {
        return {
          describe() {
            return [{
              ns: 'llm-pi-ai',
              value: {
                providers: {
                  'qwen-token-plan-cn': {
                    models: [{ id: 'deepseek-v4.1-flash-1214', name: 'DeepSeek V4.1', contextWindow: 1000000, input: ['text', 'image'], reasoningEfforts: { off: null, high: 'high' } }],
                  },
                },
              },
            }]
          },
        }
      }
      return undefined
    },
    webServer: {
      register(row) {
        routes.set(row.path, row)
        return () => routes.delete(row.path)
      },
    },
  }

  const dispose = apply(ctx, {
    prefsPath: join(dir, 'prefs.json'),
    sessionsDir: join(dir, 'sessions'),
    fetchImpl: mockFetch,
  })
  t.after(() => dispose())

  const server = createServer((req, res) => {
    const pathname = new URL(req.url, 'http://localhost').pathname
    let matched = routes.get(pathname)?.handler
    if (!matched) {
      for (const row of routes.values()) {
        // 严格对齐 dsh-host-webserver/src/index.ts 的 prefix 匹配契约：pathname === prefix || pathname.startsWith(`${prefix}/`)
        if (row.kind === 'prefix' && (pathname === row.path || pathname.startsWith(`${row.path}/`))) {
          matched = row.handler
          break
        }
      }
    }
    if (!matched) {
      res.writeHead(404)
      res.end()
      return
    }
    matched(req, res)
  })
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  t.after(() => new Promise((resolve) => server.close(resolve)))
  const base = `http://127.0.0.1:${server.address().port}`

  // 1. 聚合遥测接口：DeepSeek(18.00) + Aliyun(10.00 + 5.00 = 15.00) + Kimi(30.50) = 63.50
  const telRes = await fetch(`${base}/dsh-obsidian-prism/telemetry`)
  assert.equal(telRes.status, 200)
  const tel = await telRes.json()
  assert.equal(tel.ok, true)
  assert.equal(tel.sources.deepseek.total, '18.00')
  assert.equal(tel.sources.aliyun.total, '15.00')
  assert.equal(tel.sources.kimi.total, '30.50')
  assert.equal(tel.summary.totalCny, '63.50')
  assert.equal(tel.summary.readySources, 3)

  const url = base + '/dsh-obsidian-prism/credentials'
  const post = body => fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
  assert.equal((await fetch(url, { headers: { Origin: 'https://invalid.example' } })).status, 403)
  ctx.connection = { requestRejection: () => 401 }
  assert.equal((await post({ kimiApiKey: 'sample' })).status, 401)
  delete ctx.connection
  assert.equal((await fetch(url, { method: 'PUT' })).status, 405)
  assert.equal((await post({ aliyunEndpoint: 'business.aliyuncs.com.invalid' })).status, 400)
  assert.equal((await post({ action: 'clear' })).status, 400)
  assert.equal((await post({ action: 'clear', provider: ['kimi'] })).status, 400)
  assert.equal((await post({ provider: 'kimi', aliyunSk: 'example' })).status, 400)
  const initial = await (await fetch(url)).json()
  assert.equal(initial.credentials.kimi.source, 'host')
  assert.doesNotMatch(JSON.stringify(initial), /kimi_mock|ak_mock|sk_mock/)
  const saved = await (await post({ provider: 'kimi', kimiApiKey: 'mock-local-demo' })).json()
  assert.deepEqual(saved.credentials.kimi, { configured: true, source: 'local', keyMask: 'mock****demo' })
  assert.doesNotMatch(JSON.stringify(saved), /mock-local-demo/)
  await (await fetch(base + '/dsh-obsidian-prism/telemetry')).json()
  assert.equal(kimiHeaders.at(-1), 'Bearer mock-local-demo')
  const cleared = await (await post({ action: 'clear', provider: 'kimi' })).json()
  assert.equal(cleared.credentials.kimi.source, 'host')
  await (await fetch(base + '/dsh-obsidian-prism/telemetry')).json()
  assert.equal(kimiHeaders.at(-1), 'Bearer kimi_mock')

  // 2. 偏好白名单读写
  const putRes = await fetch(`${base}/dsh-obsidian-prism/prefs`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ palette: 'warm', accentTone: 'iris', evilKey: 'drop', ambientIntensity: 999 }),
  })
  assert.equal(putRes.status, 200)
  const updated = await putRes.json()
  assert.equal(updated.prefs.palette, 'warm')
  assert.equal(updated.prefs.accentTone, 'iris')
  assert.equal(updated.prefs.ambientIntensity, 100)
  assert.equal('evilKey' in updated.prefs, false)

  // 3. 模型元信息提取
  const modRes = await fetch(`${base}/dsh-obsidian-prism/models-meta`)
  assert.equal(modRes.status, 200)
  const meta = await modRes.json()
  assert.equal(meta.providers[0].id, 'qwen-token-plan-cn')
  assert.deepEqual(meta.providers[0].models[0].reasoningEfforts, ['off', 'high'])
  assert.equal(extractModelsMeta(ctx).providers.length, 1)

  // 4. 首页 Studio 全历史统计接口可访问且结构正确
  const studioRes = await fetch(`${base}/dsh-obsidian-prism/studio-stats`)
  assert.equal(studioRes.status, 200)
  const studio = await studioRes.json()
  assert.equal(studio.ok, true)
  assert.ok(Array.isArray(studio.records))

  // 5. Deepy 小鲸鱼静态精灵图白名单路由返回合法 SVG，非法路径返回 404
  const deepyRes = await fetch(`${base}/dsh-obsidian-prism/assets/deepy/idle.svg`)
  assert.equal(deepyRes.status, 200)
  assert.match(deepyRes.headers.get('content-type') || '', /image\/svg\+xml/)
  const svgBody = await deepyRes.text()
  assert.match(svgBody, /<svg\b/i)

  const badDeepy = await fetch(`${base}/dsh-obsidian-prism/assets/deepy/not-exist.svg`)
  assert.equal(badDeepy.status, 404)
})

test('全历史 Studio 会话解析与中文工作区名解码准确', () => {
  assert.equal(extractWorkspaceName('Z:\\Example\\deepseek-harness-default-workspace'), '默认工作区')
  assert.equal(extractWorkspaceName('Z:\\Example\\示例乙'), '示例乙')
  assert.equal(extractWorkspaceName('', '--Z-Example-~793A~4F8B~4E59--'), '示例乙')

  const sampleJsonl = [
    JSON.stringify({
      type: 'session',
      id: 'sess-alpha',
      createdAt: Date.UTC(2026, 11, 25, 10, 0, 0),
      cwd: 'Z:\\Example\\示例甲',
      delegationDepth: 0,
    }),
    JSON.stringify({
      type: 'assistant/message',
      time: Date.UTC(2026, 11, 25, 12, 0, 0),
      data: {
        message: { source: { provider: 'qwen-token-plan-cn', model: 'deepseek-v4.1-flash-1214' } },
        usage: { inputTokens: 2000, outputTokens: 500, cacheReadTokens: 8000, totalTokens: 10500 },
      },
    }),
  ].join('\n')

  const rec = parseSessionTextForStudio(sampleJsonl, { sessionId: 'fallback', workspaceDir: 'fallback' })
  assert.equal(rec.id, 'sess-alpha')
  assert.equal(rec.workspace, '示例甲')
  assert.equal(rec.subagent, false)
  assert.equal(rec.calls, 1)
  const dayKeys = Object.keys(rec.days)
  assert.equal(dayKeys.length, 1)
  assert.equal(rec.days[dayKeys[0]].total, 10500)
  assert.equal(rec.days[dayKeys[0]].cacheRead, 8000)
})

import { createCredentialsStore, maskSecret } from '../lib/host/credentials-store.js'
import { queryDeepSeekTelemetry } from '../lib/host/deepseek-balance.js'
import { queryAliyunTelemetry } from '../lib/host/aliyun-bss.js'

test('本地凭据分渠道原子合并、逐字段回退、钱包优先且错误脱敏', async t => {
  const dir = await mkdtemp(join(tmpdir(), 'prism-store-'))
  t.after(() => rm(dir, { recursive: true, force: true }))
  const refs = []
  const ctx = {
    get: key => key === 'dshHomePath' ? name => join(dir, name) : undefined,
    credentials: { resolve(ref) { refs.push(ref); return { value: 'host-example' } } },
  }
  const store = createCredentialsStore(ctx)
  assert.equal(maskSecret('12345678'), '****')
  assert.equal(maskSecret('abcd12345wxyz'), 'abcd****wxyz')
  await Promise.all([
    store.update({ aliyunAk: 'example-access', kimiApiKey: 'example-moon' }),
    store.update({ deepseekApiKey: 'example-deep', kimiApiKey: ' ' }),
  ])
  const file = join(dir, 'dsh-obsidian-prism', 'credentials.json')
  assert.equal(JSON.parse(await readFile(file)).kimiApiKey, 'example-moon')
  if (process.platform !== 'win32') assert.equal((await stat(file)).mode & 0o777, 0o600)
  const status = await store.status()
  assert.equal(status.aliyun.hasSk, true)
  assert.equal(status.aliyun.akMask, 'exam****cess')
  assert.deepEqual(refs, ['ALIYUN_BILLING_SK'])
  const headers = []
  const options = {
    credentialsStore: store,
    fetchImpl: async (url, init) => {
      headers.push(init.headers.Authorization || init.headers.authorization)
      return Response.json({ Code: 'example-access', Message: 'host-example' }, { status: 403 })
    },
  }
  const result = await queryAliyunTelemetry(ctx, options)
  assert.doesNotMatch(JSON.stringify(result), /example-access|host-example/)
  assert.match(headers[0], /Credential=example-access,/)
  ctx.deepseekAccount = { getBalance: () => ({ status: 'ready', value: [{ currency: 'CNY', balance: '1' }] }) }
  assert.equal((await queryDeepSeekTelemetry(ctx, options)).source, 'account')
  delete ctx.deepseekAccount
  await queryDeepSeekTelemetry(ctx, options)
  assert.equal(headers.at(-1), 'Bearer example-deep')
  await store.update({ provider: 'deepseek', action: 'clear' })
  await queryDeepSeekTelemetry(ctx, options)
  assert.equal(headers.at(-1), 'Bearer host-example')
  assert.equal((await store.load()).kimiApiKey, 'example-moon')
})

test('没有宿主解析服务时从环境变量读取，状态只显示掩码', async t => {
  const dir = await mkdtemp(join(tmpdir(), 'prism-env-'))
  t.after(() => rm(dir, { recursive: true, force: true }))
  const ref = 'MOONSHOTAI_CN_API_KEY'
  const prev = process.env[ref]
  t.after(() => {
    if (prev === undefined) delete process.env[ref]
    else process.env[ref] = prev
  })
  process.env[ref] = 'demo-environment-only'
  const store = createCredentialsStore({ get: key => key === 'dshHomePath' ? () => dir : undefined })
  assert.deepEqual((await store.status()).kimi, {
    configured: true, source: 'host', keyMask: 'demo****only',
  })
})
