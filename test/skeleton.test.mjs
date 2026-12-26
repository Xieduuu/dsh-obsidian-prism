import test from 'node:test'
import assert from 'node:assert/strict'
import { copyFile, mkdir, mkdtemp, readdir, readFile, rm } from 'node:fs/promises'
import { join } from 'node:path'
import { tmpdir } from 'node:os'
import { pathToFileURL } from 'node:url'
import { createServer } from 'node:http'
import { once } from 'node:events'
import { runInNewContext } from 'node:vm'
import { render } from '../scripts/build.mjs'

const root = new URL('../', import.meta.url)
const route = '/dsh-obsidian-prism/health'
const host = await import('../lib/host/index.js')
const read = (path) => readFile(new URL(path, root), 'utf8')

test('中文父路径经过文件 URL 往返后可导入两个 ESM 入口', async t => {
  const dir = await mkdtemp(join(tmpdir(), '中文示例-'))
  t.after(() => rm(dir, { recursive: true, force: true }))
  await copyFile(new URL('package.json', root), join(dir, 'package.json'))
  for (const side of ['host', 'client']) {
    const source = new URL('lib/' + side + '/', root)
    const dest = join(dir, 'lib', side)
    await mkdir(dest, { recursive: true })
    for (const name of await readdir(source)) {
      if (name.endsWith('.js')) await copyFile(new URL(name, source), join(dest, name))
    }
    const file = join(dest, 'index.js')
    assert.match(file, /[\u4e00-\u9fff]/u)
    const entry = await import(pathToFileURL(file).href)
    assert.equal(typeof entry.apply, 'function')
  }
})

test('声明、皮肤元信息和 Cordis 单行插入项一致', async () => {
  const pkg = JSON.parse(await read('package.json'))
  const skin = JSON.parse(await read('skin.json'))
  assert.equal(pkg.name, 'dsh-obsidian-prism')
  assert.equal(pkg.type, 'module')
  assert.equal(pkg.main, './lib/host/index.js')
  assert.equal(pkg.exports['.'], pkg.main)
  assert.equal(pkg.exports['./package.json'], './package.json')
  assert.equal(pkg.exports['./client'], './lib/client/dsh.js')
  assert.equal(pkg.scripts.test, 'node --test test/*.test.mjs')
  assert.deepEqual(pkg.dsh.client, { platform: 'web', inject: [] })
  assert.equal(pkg.dsh.bundle.patch, './cordis.patch.yml')
  assert.equal(skin.package, pkg.name)
  assert.equal(skin.bodyAttr, 'data-dsh-obsidian-prism')
  assert.equal(skin.id, 'obsidian-prism')
  assert.equal(skin.wiring.id, 'ui-skin-' + skin.id)
  assert.ok(skin.name && skin.tagline)
  assert.match(skin.accent, /^#[\da-f]{6}$/i)
  assert.deepEqual((await read(pkg.dsh.bundle.patch)).trimEnd().split(/\r?\n/), [
    '- insert:',
    '    - id: ' + skin.wiring.id,
    '      name: ' + pkg.name,
  ])
})

/** 模拟 Cordis 路由表与生命周期。 */
function fixture(config = {}, connection) {
  const routes = new Map()
  let stop
  const ctx = {
    get(key) {
      if (key === 'connection') return connection
      return undefined
    },
    effect(setup) {
      stop = setup()
    },
    webServer: {
      register(row) {
        const key = `${row.kind}:${row.path}`
        assert.ok(!routes.has(key), `重复注册路由: ${key}`)
        routes.set(key, row.handler)
        return () => assert.ok(routes.delete(key))
      },
    },
  }
  const dispose = host.apply(ctx, config)
  return { routes, dispose, stop }
}

test('健康检查仅接受回环同源 GET，支持关闭端点、幂等激活和重复释放', () => {
  assert.deepEqual(host.inject, ['webServer'])
  const noHealth = fixture({ health: false })
  assert.equal(noHealth.routes.has(`exact:${route}`), false)
  noHealth.dispose()

  const { routes, dispose, stop } = fixture()
  const handler = routes.get(`exact:${route}`)
  assert.equal(typeof handler, 'function')

  function status(remoteAddress, headers = {}, method = 'GET') {
    let code
    handler(
      { method, url: route, socket: { remoteAddress }, headers: { host: 'localhost:8080', ...headers } },
      { writeHead(value) { code = value }, end() {} }
    )
    return code
  }

  assert.equal(status('192.0.2.1', { 'x-forwarded-for': '127.0.0.1' }), 403)
  assert.equal(status('::ffff:192.0.2.1'), 403)
  assert.equal(status('::1', { 'sec-fetch-site': 'cross-site' }), 403)
  assert.equal(status('::1', { origin: 'http://localhost:8081' }), 403)
  assert.equal(status('::1', { origin: 'null' }), 403)
  assert.equal(status('::1', { host: 'foreign.invalid' }), 403)
  assert.equal(status('::1', { host: '[::1]:8080' }), 200)
  assert.equal(status('::ffff:127.0.0.1', { origin: 'http://localhost:8080' }), 200)
  assert.equal(status('127.0.0.1', {}, 'POST'), 405)

  dispose()
  assert.equal(routes.size, 0)
  stop()
})

test('真实回环 HTTP GET 遵守宿主鉴权，授权返回 200 JSON，退出移除路由', async (t) => {
  const { routes, stop } = fixture({}, {
    requestRejection(req) {
      return req.headers['x-test-peer'] === 'ok' ? undefined : 401
    },
  })
  const server = createServer((req, res) => routes.get(`exact:${req.url}`)(req, res))
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  t.after(() => new Promise((resolve) => server.close(resolve)))
  const url = 'http://127.0.0.1:' + server.address().port + route

  const refused = await fetch(url)
  assert.equal(refused.status, 401)
  await refused.text()

  const response = await fetch(url, { headers: { 'x-test-peer': 'ok' } })
  assert.equal(response.status, 200)
  assert.match(response.headers.get('content-type'), /^application\/json/)
  assert.deepEqual(await response.json(), { ok: true, name: host.name })

  stop()
  assert.equal(routes.size, 0)
})

test('经典脚本注册工厂与 ESM 同步，重复挂载、清理和重挂互不干扰', async () => {
  const script = await read('lib/client/dsh.js')
  assert.equal(script, await render())

  const attrs = new Map()
  const styles = new Set()
  const document = {
    body: {
      hasAttribute: (key) => attrs.has(key),
      getAttribute: (key) => attrs.get(key) ?? null,
      setAttribute: (key, value) => attrs.set(key, value),
      removeAttribute: (key) => attrs.delete(key),
    },
    head: { appendChild: (node) => styles.add(node) },
    createElement(tag) {
      assert.equal(tag, 'style')
      return { remove() { styles.delete(this) } }
    },
  }
  let registration
  let stop
  runInNewContext(script, {
    document,
    window: { __ModuleLoader__: { load(row) { registration = row } } },
  })
  assert.equal(registration.id, host.name)

  const plugin = registration.factory()
  const ctx = { effect(setup) { stop = setup() } }
  const release = plugin.apply(ctx, {})
  assert.equal(plugin.apply(ctx), release)

  const key = 'data-dsh-obsidian-prism'
  assert.equal(attrs.get(key), '1')
  assert.equal(attrs.get('data-op-palette'), 'obsidian')
  assert.equal(styles.size, 1)
  assert.match([...styles][0].textContent, /--op-bg-canvas:\s*#0e0e11/)

  stop()
  assert.equal(attrs.size, 0)
  assert.equal(styles.size, 0)

  attrs.set(key, 'old')
  plugin.apply(ctx)
  release()
  assert.equal(styles.size, 1)
  plugin.dispose()
  assert.equal(attrs.get(key), 'old')
  assert.equal(styles.size, 0)
})
