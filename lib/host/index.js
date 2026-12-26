/**
 * dsh-obsidian-prism Host 主入口。
 * 注册健康检查、三源合一余额与 Token 统计遥测、模型元信息、外观偏好持久化及本地字体路由。
 */
import { readFile } from 'node:fs/promises'
import { homedir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { promisify } from 'node:util'
import * as zlib from 'node:zlib'

import { queryAliyunTelemetry } from './aliyun-bss.js'
import { queryDeepSeekTelemetry } from './deepseek-balance.js'
import { checkRequestRejection, readJsonBody, sendJson } from './http.js'
import { queryKimiTelemetry } from './kimi-balance.js'
import { createCredentialsStore, InvalidCredentials } from './credentials-store.js'
import { createPrefsStore } from './prefs-store.js'
import { createTokenUsageTracker } from './token-usage.js'
import { applyUpdate, checkForUpdate } from './updater.js'

export const name = 'dsh-obsidian-prism'
export const inject = ['webServer']

const ROUTE_HEALTH = '/dsh-obsidian-prism/health'
const ROUTE_TELEMETRY = '/dsh-obsidian-prism/telemetry'
const ROUTE_STUDIO_STATS = '/dsh-obsidian-prism/studio-stats'
const ROUTE_PREFS = '/dsh-obsidian-prism/prefs'
const ROUTE_UPDATE = '/dsh-obsidian-prism/update'
const ROUTE_MODELS = '/dsh-obsidian-prism/models-meta'
const ROUTE_FONTS_PREFIX = '/dsh-obsidian-prism/fonts'
const ROUTE_DEEPY_PREFIX = '/dsh-obsidian-prism/assets/deepy'
const brotliDecompressAsync = promisify(zlib.brotliDecompress)

const ALLOWED_DEEPY_SHEETS = new Set([
  'idle', 'idle-look', 'idle-spout',
  'thinking', 'typing', 'music', 'conducting', 'building',
  'error', 'happy', 'notification', 'compacting',
  'sleeping', 'waking',
  'poke-left', 'poke-right', 'tickle', 'drag',
])
const DEEPY_ASSETS_DIR = fileURLToPath(new URL('../assets/deepy/', import.meta.url))

const BALANCE_TTL_MS = 120_000
const BALANCE_ERROR_TTL_MS = 30_000
const USAGE_TTL_MS = 25_000
const STUDIO_STATS_TTL_MS = 45_000
const FORCE_MIN_GAP_MS = 5_000

const ALLOWED_FONT_FILES = new Set([
  'AnthropicSerifWebText.ttf',
  'AnthropicSansWebText.ttf',
  'AnthropicMonoWeb.ttf',
])

/** 幂等激活守卫：防止 dsh 同进程二次激活时撞 duplicate exact route。 */
const liveDisposers = []
function disposePreviousActivations() {
  const prev = liveDisposers.splice(0)
  for (const fn of prev) {
    try { fn() } catch { /* 忽略清理异常 */ }
  }
}

/** 根据 Provider 配置（baseURL、apiKeyEnv 与 ID）推断所属余额渠道（aliyun / kimi / deepseek / null）。 */
export function inferProviderBalanceSource(providerId, spec = null) {
  const baseURL = String(spec?.baseURL || spec?.baseUrl || spec?.url || spec?.connection?.baseURL || '').toLowerCase()
  if (baseURL) {
    if (/(?:aliyuncs\.com|aliyun\.com|alicloud|qianwenaiapi\.com|qianwen|dashscope|bailian|modelstudio|tongyi)/.test(baseURL)) return 'aliyun'
    if (/(?:moonshot\.cn|moonshot\.ai|kimi\.com|kimi\.ai)/.test(baseURL)) return 'kimi'
    if (/deepseek\.com/.test(baseURL)) return 'deepseek'
  }
  const keyEnv = String(spec?.apiKeyEnv || spec?.connection?.apiKeyEnv || '').toLowerCase()
  if (keyEnv) {
    if (/(?:qwen|qianwen|aliyun|alicloud|alibaba|dashscope|bailian|tongyi|modelstudio|(?:^|[_-])ali(?:[_-]|$))/.test(keyEnv)) return 'aliyun'
    if (/(?:moonshot|kimi)/.test(keyEnv)) return 'kimi'
    if (/deepseek/.test(keyEnv)) return 'deepseek'
  }
  const label = `${providerId || ''} ${spec?.displayName || ''}`.toLowerCase()
  if (/(?:aliyun|alicloud|alibaba|qwen|qianwen|bailian|dashscope|tongyi|modelstudio|(?:^|[_-\s])ali(?:[_-\s]|$)|阿里|百炼|千问|通义)/.test(label)) return 'aliyun'
  if (/(?:kimi|moonshot|月之暗面)/.test(label)) return 'kimi'
  if (/(?:deepseek|深度求索)/.test(label)) return 'deepseek'
  return null
}

export function toHostThemePreference(override) {
  return override === 'dark' || override === 'light' ? override : 'system'
}

export function fromHostThemePreference(pref) {
  if (pref === 'dark' || pref === 'light') return pref
  return pref === 'system' ? 'auto' : null
}

export function readHostThemePreference(ctx) {
  try {
    const settingsSvc = ctx?.get?.('settings') ?? ctx?.settings
    const rows = settingsSvc.describe({ redactSecrets: true })
    const pref = rows.find(row => row.ns === 'ui-theme')?.value?.preference
    return fromHostThemePreference(pref) ? pref : null
  } catch { return null }
}

export async function syncHostThemePreference(ctx, override) {
  try {
    const settingsSvc = ctx?.get?.('settings') ?? ctx?.settings
    if (typeof settingsSvc?.update !== 'function') return
    const current = readHostThemePreference(ctx)
    const hostPref = toHostThemePreference(override)
    if (current && current !== hostPref) {
      await settingsSvc.update('ui-theme', { preference: hostPref })
    }
  } catch { /* 宿主设置不可写时仍保留插件偏好 */ }
}

/** 从 dsh 宿主 settings 提取已配置 Provider、余额来源映射与模型元信息（严格脱敏）。 */
export function extractModelsMeta(ctx) {
  const settingsSvc = ctx?.get?.('settings') ?? ctx?.settings
  if (typeof settingsSvc?.describe !== 'function') return { providers: [], providerSources: {} }
  let rows = []
  try {
    rows = settingsSvc.describe({ redactSecrets: true }) || []
  } catch {
    return { providers: [], providerSources: {} }
  }

  const providers = []
  const providerSources = {}
  const seen = new Set()
  const orderedRows = [...rows.filter(row => row?.ns === 'llm-pi-ai'), ...rows.filter(row => row?.ns !== 'llm-pi-ai')]
  for (const row of orderedRows) {
    const entries = row?.value?.providers
    if (!entries || typeof entries !== 'object' || Array.isArray(entries)) continue
    for (const [providerId, spec] of Object.entries(entries)) {
      const id = providerId.toLowerCase()
      if (seen.has(id)) continue
      seen.add(id)
      const balanceSource = inferProviderBalanceSource(providerId, spec)
      if (balanceSource) providerSources[id] = balanceSource
      const models = Array.isArray(spec?.models)
        ? spec.models.map((m) => ({
            id: String(m?.id || ''),
            name: String(m?.name || m?.id || ''),
            contextWindow: typeof m?.contextWindow === 'number' ? m.contextWindow : null,
            maxTokens: typeof m?.maxTokens === 'number' ? m.maxTokens : null,
            input: Array.isArray(m?.input) ? m.input.map(String) : ['text'],
            reasoningEfforts: m?.reasoningEfforts && typeof m.reasoningEfforts === 'object'
              ? Object.keys(m.reasoningEfforts)
              : [],
          })).filter((m) => m.id)
        : []
      providers.push({ id: providerId, balanceSource, models })
    }
  }
  return { providers, providerSources }
}

/** 解析本机 DSH_HOME 路径。 */
function resolveDshHome(ctx, ...segments) {
  const fn = ctx?.get?.('dshHomePath')
  if (typeof fn === 'function') return fn(...segments)
  return join(process.env.DSH_HOME || join(homedir(), '.dsh'), ...segments)
}

/** 按白名单读取可选本地字体文件（优先插件自有目录，回退兼容旧目录）。 */
async function readOptionalFont(ctx, filename) {
  if (!ALLOWED_FONT_FILES.has(filename)) return null
  const candidates = [
    resolveDshHome(ctx, 'dsh-obsidian-prism', 'fonts', filename),
    resolveDshHome(ctx, 'dsh-claude-style', 'fonts', filename),
  ]
  for (const file of candidates) {
    try {
      return await readFile(file)
    } catch { /* 尝试下一候选路径 */ }
  }
  return null
}

/** 提取指定活跃会话的实时上下文占用与单轮缓存命中率。 */
export function extractSessionContext(ctx, sessionId, modelsMeta) {
  const result = {
    sessionId: sessionId || null,
    provider: '',
    model: '',
    usedTokens: 0,
    contextWindow: 1_000_000,
    percent: 0,
    lastCacheHitRate: null,
  }
  const sessionsSvc = ctx?.get?.('sessions') ?? ctx?.sessions
  let target = null
  if (sessionsSvc) {
    if (sessionId && typeof sessionsSvc.get === 'function') {
      target = sessionsSvc.get(sessionId)
    }
    if (!target && typeof sessionsSvc.list === 'function') {
      const list = sessionsSvc.list() || []
      target = list[list.length - 1] || null
    }
  }
  if (target && typeof target.snapshotEvents === 'function') {
    try {
      const events = target.snapshotEvents() || []
      for (let i = events.length - 1; i >= 0; i -= 1) {
        const ev = events[i]
        if (ev?.type !== 'assistant/message' || !ev?.data?.usage) continue
        const u = ev.data.usage
        const input = Number(u.inputTokens ?? u.promptTokens) || 0
        const cacheRead = Number(u.cacheReadTokens) || 0
        const output = Number(u.outputTokens ?? u.completionTokens) || 0
        const total = Number(u.totalTokens) || (input + cacheRead + output)
        result.usedTokens = Math.max(0, total)
        result.provider = String(ev.data?.message?.source?.provider || '')
        result.model = String(ev.data?.message?.source?.model || '')
        const denom = input + cacheRead
        if (denom > 0) result.lastCacheHitRate = Math.round((cacheRead / denom) * 1000) / 10
        break
      }
    } catch { /* 忽略单会话快照读取异常 */ }
  }

  // 根据模型元数据匹配真实 contextWindow
  if (modelsMeta?.providers) {
    for (const p of modelsMeta.providers) {
      for (const m of p.models || []) {
        if (result.model && m.id === result.model && Number(m.contextWindow) > 0) {
          result.contextWindow = m.contextWindow
        }
      }
    }
  }
  if (result.contextWindow > 0 && result.usedTokens > 0) {
    result.percent = Math.min(100, Math.round((result.usedTokens / result.contextWindow) * 100))
  }
  return result
}

/** 创建带独立 TTL 与并发去重的三源遥测聚合器。 */
export function createTelemetryAggregator(ctx, options = {}) {
  const usageTracker = createTokenUsageTracker({ sessionsDir: options.sessionsDir })
  const fetchImpl = options.fetchImpl || fetch
  const state = {
    deepseek: { data: null, until: 0, lastAt: 0, job: null },
    aliyun: { data: null, until: 0, lastAt: 0, job: null },
    kimi: { data: null, until: 0, lastAt: 0, job: null },
    usage: { data: null, until: 0, lastAt: 0, job: null },
    studio: { data: null, until: 0, lastAt: 0, job: null },
  }

  async function refreshChannel(key, enabled, ttlMs, runner, force, now) {
    const slot = state[key]
    if (!enabled) {
      return { status: 'disabled' }
    }
    const needFetch = !slot.data
      || now >= slot.until
      || (force && now - slot.lastAt >= FORCE_MIN_GAP_MS)
    if (!needFetch) return slot.data
    if (!slot.job) {
      slot.job = Promise.resolve()
        .then(() => runner())
        .then((fresh) => {
          const ts = Date.now()
          const ok = fresh && (fresh.status === 'ready' || fresh.status === 'partial' || fresh.today || Array.isArray(fresh.records))
          if (ok) {
            slot.data = fresh
            slot.until = ts + ttlMs
          } else {
            // 若历史已有成功数据，保留旧余额并附加错误提示（stale: true）
            slot.data = slot.data
              ? { ...slot.data, stale: true, lastError: fresh?.error || '刷新失败' }
              : (fresh || { status: 'error', error: '查询失败' })
            slot.until = ts + BALANCE_ERROR_TTL_MS
          }
          slot.lastAt = ts
          return slot.data
        })
        .catch(() => {
          const ts = Date.now()
          slot.data = slot.data
            ? { ...slot.data, stale: true, lastError: '查询异常' }
            : { status: 'error', error: '查询异常' }
          slot.lastAt = ts
          slot.until = ts + BALANCE_ERROR_TTL_MS
          return slot.data
        })
        .finally(() => {
          slot.job = null
        })
    }
    return slot.job
  }

  async function snapshot(prefs, { force = false } = {}) {
    const now = Date.now()
    const [deepseek, aliyun, kimi, usage] = await Promise.all([
      refreshChannel(
        'deepseek',
        prefs.sourceDeepSeek !== false,
        BALANCE_TTL_MS,
        () => queryDeepSeekTelemetry(ctx, { fetchImpl, credentialsStore: options.credentialsStore }),
        force,
        now
      ),
      refreshChannel(
        'aliyun',
        prefs.sourceAliyun !== false,
        BALANCE_TTL_MS,
        () => queryAliyunTelemetry(ctx, { fetchImpl, credentialsStore: options.credentialsStore }),
        force,
        now
      ),
      refreshChannel(
        'kimi',
        prefs.sourceKimi !== false,
        BALANCE_TTL_MS,
        () => queryKimiTelemetry(ctx, { fetchImpl, credentialsStore: options.credentialsStore }),
        force,
        now
      ),
      refreshChannel(
        'usage',
        true,
        USAGE_TTL_MS,
        () => usageTracker.collectToday(ctx, now),
        force,
        now
      ),
    ])

    // 计算可汇总的人民币总余额（仅累加 CNY 且有效数值，防止不同币种错加）
    let totalCnyCents = 0
    let cnySources = 0
    for (const item of [deepseek, aliyun, kimi]) {
      if (!item || (item.status !== 'ready' && item.status !== 'partial')) continue
      if ((item.currency || 'CNY') !== 'CNY') continue
      const n = Number(item.total)
      if (Number.isFinite(n)) {
        totalCnyCents += Math.round(n * 100)
        cnySources += 1
      }
    }

    return {
      ok: true,
      generatedAt: Date.now(),
      summary: {
        currency: 'CNY',
        totalCny: cnySources > 0 ? (totalCnyCents / 100).toFixed(2) : null,
        readySources: cnySources,
      },
      sources: { deepseek, aliyun, kimi },
      usage,
    }
  }

  async function studioSnapshot({ force = false } = {}) {
    const now = Date.now()
    return refreshChannel(
      'studio',
      true,
      STUDIO_STATS_TTL_MS,
      () => usageTracker.collectStudioStats(ctx, now),
      force,
      now
    )
  }

  function clearBalances() {
    // 替换整个缓存槽，旧的在途请求只能写回已弃用的对象。
    for (const key of ['deepseek', 'aliyun', 'kimi']) {
      state[key] = { data: null, until: 0, lastAt: 0, job: null }
    }
  }
  return { snapshot, studioSnapshot, clearBalances }
}

/**
 * Cordis 插件激活入口。
 * @param {object} ctx Cordis 上下文。
 * @param {{health?: boolean, prefsPath?: string, sessionsDir?: string, fetchImpl?: Function, requireHostTrust?: boolean}} [config]
 * @returns {Function} 可重复调用的清理函数。
 */
export function apply(ctx, config = {}) {
  disposePreviousActivations()

  const prefsStore = createPrefsStore(ctx, { filePath: config.prefsPath })
  const credentialsStore = createCredentialsStore(ctx)
  const telemetry = createTelemetryAggregator(ctx, {
    credentialsStore,
    sessionsDir: config.sessionsDir,
    fetchImpl: config.fetchImpl,
  })
  const removers = []

  const registerRoute = (spec) => {
    const remove = ctx.webServer.register(spec)
    if (typeof remove === 'function') removers.push(remove)
  }

  // 1. 健康检查端点
  if (config.health !== false) {
    registerRoute({
      kind: 'exact',
      path: ROUTE_HEALTH,
      handler: (req, res) => {
        const denied = checkRequestRejection(ctx, req)
        if (denied) return sendJson(res, denied, { ok: false, name })
        if (req.method !== 'GET') return sendJson(res, 405, { ok: false, name }, { Allow: 'GET' })
        return sendJson(res, 200, { ok: true, name })
      },
    })
  }

  registerRoute({
    kind: 'exact',
    path: '/dsh-obsidian-prism/credentials',
    handler: async (req, res) => {
      const denied = checkRequestRejection(ctx, req, { requireHostTrust: config.requireHostTrust })
      if (denied) return sendJson(res, denied, { ok: false, error: '拒绝访问' })
      if (!['GET', 'POST'].includes(req.method)) {
        return sendJson(res, 405, { ok: false }, { Allow: 'GET, POST' })
      }
      try {
        if (req.method === 'POST') {
          const body = await readJsonBody(req)
          if (!body.ok) return sendJson(res, body.status, { ok: false, error: body.error })
          await credentialsStore.update(body.value)
          telemetry.clearBalances()
        }
        return sendJson(res, 200, { ok: true, credentials: await credentialsStore.status() })
      } catch (error) {
        if (error instanceof InvalidCredentials) {
          return sendJson(res, 400, { ok: false, error: '请检查凭据字段与阿里云端点' })
        }
        return sendJson(res, 500, { ok: false, error: '无法读写本地凭据' })
      }
    },
  })

  // 2. 三源余额与 Token 用量聚合端点
  registerRoute({
    kind: 'exact',
    path: ROUTE_TELEMETRY,
    handler: async (req, res) => {
      const denied = checkRequestRejection(ctx, req, { requireHostTrust: config.requireHostTrust })
      if (denied) return sendJson(res, denied, { ok: false, error: 'forbidden' })
      if (req.method !== 'GET') return sendJson(res, 405, { ok: false, error: 'method not allowed' }, { Allow: 'GET' })
      try {
        const parsedUrl = new URL(req.url || ROUTE_TELEMETRY, 'http://localhost')
        const force = parsedUrl.searchParams.get('refresh') === '1'
        const sessionId = parsedUrl.searchParams.get('sessionId') || ''
        const prefs = await prefsStore.load()
        const payload = await telemetry.snapshot(prefs, { force })
        const modelsMeta = extractModelsMeta(ctx)
        payload.context = extractSessionContext(ctx, sessionId, modelsMeta)
        payload.providerSources = modelsMeta.providerSources || {}
        return sendJson(res, 200, payload)
      } catch {
        return sendJson(res, 500, { ok: false, error: '遥测查询失败' })
      }
    },
  })

  // 2.5 首页 Studio 全历史会话统计聚合端点
  registerRoute({
    kind: 'exact',
    path: ROUTE_STUDIO_STATS,
    handler: async (req, res) => {
      const denied = checkRequestRejection(ctx, req, { requireHostTrust: config.requireHostTrust })
      if (denied) return sendJson(res, denied, { ok: false, error: 'forbidden' })
      if (req.method !== 'GET') return sendJson(res, 405, { ok: false, error: 'method not allowed' }, { Allow: 'GET' })
      try {
        const parsedUrl = new URL(req.url || ROUTE_STUDIO_STATS, 'http://localhost')
        const force = parsedUrl.searchParams.get('refresh') === '1'
        const payload = await telemetry.studioSnapshot({ force })
        return sendJson(res, 200, payload)
      } catch {
        return sendJson(res, 500, { ok: false, error: '统计查询失败' })
      }
    },
  })

  // 3. 外观偏好读写端点
  registerRoute({
    kind: 'exact',
    path: ROUTE_PREFS,
    handler: async (req, res) => {
      const denied = checkRequestRejection(ctx, req, { requireHostTrust: config.requireHostTrust })
      if (denied) return sendJson(res, denied, { ok: false, error: 'forbidden' })
      if (req.method === 'GET') {
        let prefs = await prefsStore.load()
        const hostOverride = fromHostThemePreference(readHostThemePreference(ctx))
        if (hostOverride && hostOverride !== prefs.themeOverride) {
          prefs = await prefsStore.update({ themeOverride: hostOverride })
        }
        return sendJson(res, 200, { ok: true, prefs })
      }
      if (req.method === 'PUT' || req.method === 'POST') {
        const body = await readJsonBody(req)
        if (!body.ok) return sendJson(res, body.status, { ok: false, error: body.error })
        const prefs = await prefsStore.update(body.value)
        if (['auto', 'dark', 'light'].includes(body.value?.themeOverride) && body.value.syncHost !== false) {
          await syncHostThemePreference(ctx, prefs.themeOverride)
        }
        return sendJson(res, 200, { ok: true, prefs })
      }
      return sendJson(res, 405, { ok: false, error: 'method not allowed' }, { Allow: 'GET, PUT' })
    },
  })

  // 4. 已配置模型元信息只读端点（用于棱镜晶体矩阵模型选择器）
  registerRoute({
    kind: 'exact',
    path: ROUTE_MODELS,
    handler: (req, res) => {
      const denied = checkRequestRejection(ctx, req, { requireHostTrust: config.requireHostTrust })
      if (denied) return sendJson(res, denied, { ok: false, error: 'forbidden' })
      if (req.method !== 'GET') return sendJson(res, 405, { ok: false, error: 'method not allowed' }, { Allow: 'GET' })
      return sendJson(res, 200, { ok: true, ...extractModelsMeta(ctx) })
    },
  })

  // 4.5 插件本地检查更新与一键更新端点（受同源回环鉴权保护）
  registerRoute({
    kind: 'exact',
    path: ROUTE_UPDATE,
    handler: async (req, res) => {
      const denied = checkRequestRejection(ctx, req, { requireHostTrust: config.requireHostTrust })
      if (denied) return sendJson(res, denied, { ok: false, error: 'forbidden' })
      if (req.method === 'GET') {
        const result = await checkForUpdate({ repoRoot: config.repoRoot })
        return sendJson(res, 200, result)
      }
      if (req.method === 'POST') {
        const body = await readJsonBody(req)
        const stash = body.ok && body.value?.stash === true
        const result = await applyUpdate({ repoRoot: config.repoRoot, stash })
        return sendJson(res, 200, result)
      }
      return sendJson(res, 405, { ok: false, error: 'method not allowed' }, { Allow: 'GET, POST' })
    },
  })

  // 5. 可选本地字体只读白名单路由（dsh-host-webserver 的 prefix 路由禁止带末尾斜杠，会自动补 '/'）
  registerRoute({
    kind: 'prefix',
    path: ROUTE_FONTS_PREFIX,
    handler: async (req, res) => {
      const denied = checkRequestRejection(ctx, req)
      if (denied) return sendJson(res, denied, { ok: false, error: 'forbidden' })
      if (req.method !== 'GET' && req.method !== 'HEAD') return sendJson(res, 405, { ok: false, error: 'method not allowed' }, { Allow: 'GET, HEAD' })
      const pathname = new URL(req.url || '/', 'http://localhost').pathname
      const file = pathname.startsWith(`${ROUTE_FONTS_PREFIX}/`) ? pathname.slice(ROUTE_FONTS_PREFIX.length + 1) : ''
      const buf = await readOptionalFont(ctx, file)
      if (!buf) {
        res.writeHead(404)
        res.end()
        return
      }
      res.writeHead(200, {
        'Content-Type': 'font/ttf',
        'Content-Length': String(buf.byteLength),
        'Cache-Control': 'public, max-age=86400',
      })
      res.end(req.method === 'HEAD' ? undefined : buf)
    },
  })

  // 6. Deepy 小鲸鱼矢量精灵图只读白名单路由（支持 Brotli 透传与自动解压回退）
  registerRoute({
    kind: 'prefix',
    path: ROUTE_DEEPY_PREFIX,
    handler: async (req, res) => {
      const denied = checkRequestRejection(ctx, req)
      if (denied) return sendJson(res, denied, { ok: false, error: 'forbidden' })
      if (req.method !== 'GET' && req.method !== 'HEAD') return sendJson(res, 405, { ok: false, error: 'method not allowed' }, { Allow: 'GET, HEAD' })
      const pathname = new URL(req.url || '/', 'http://localhost').pathname
      const rel = pathname.startsWith(`${ROUTE_DEEPY_PREFIX}/`) ? pathname.slice(ROUTE_DEEPY_PREFIX.length + 1) : ''
      const match = rel.match(/^([a-z-]+)\.svg$/)
      if (!match || !ALLOWED_DEEPY_SHEETS.has(match[1])) {
        res.writeHead(404)
        res.end()
        return
      }
      try {
        const brBuf = await readFile(join(DEEPY_ASSETS_DIR, `${match[1]}.svg.br`))
        const accept = String(req.headers['accept-encoding'] || '')
        if (accept.includes('br')) {
          res.writeHead(200, {
            'Content-Type': 'image/svg+xml; charset=utf-8',
            'Content-Encoding': 'br',
            'Content-Length': String(brBuf.byteLength),
            'Cache-Control': 'public, max-age=604800, immutable',
            Vary: 'Accept-Encoding',
          })
          res.end(req.method === 'HEAD' ? undefined : brBuf)
          return
        }
        const plainBuf = await brotliDecompressAsync(brBuf)
        res.writeHead(200, {
          'Content-Type': 'image/svg+xml; charset=utf-8',
          'Content-Length': String(plainBuf.byteLength),
          'Cache-Control': 'public, max-age=604800, immutable',
          Vary: 'Accept-Encoding',
        })
        res.end(req.method === 'HEAD' ? undefined : plainBuf)
      } catch {
        res.writeHead(404)
        res.end()
      }
    },
  })

  let disposed = false
  function dispose() {
    if (disposed) return
    disposed = true
    for (const remove of removers.splice(0)) {
      try { remove() } catch { /* 忽略 */ }
    }
    const idx = liveDisposers.indexOf(dispose)
    if (idx !== -1) liveDisposers.splice(idx, 1)
  }

  liveDisposers.push(dispose)
  ctx.effect?.(() => dispose)
  return dispose
}
