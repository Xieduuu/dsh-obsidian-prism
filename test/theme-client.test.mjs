import test from 'node:test'
import assert from 'node:assert/strict'
import { createClient } from '../lib/client/index.js'
import { createPrefsController } from '../lib/client/prefs.js'

function createMockDoc({ dark = true, source } = {}) {
  const attrs = new Map()
  if (dark) attrs.set('data-ds-dark-theme', '')
  const styles = new Set()
  const observers = []

  class MockMutationObserver {
    constructor(cb) { this.cb = cb }
    observe(target, options) { observers.push({ observer: this, target, ...options }) }
    disconnect() { this.disconnected = true }
  }

  const doc = {
    defaultView: { MutationObserver: MockMutationObserver },
    body: {
      hasAttribute: (k) => attrs.has(k),
      getAttribute: (k) => attrs.get(k) ?? null,
      setAttribute: (k, v) => attrs.set(k, v),
      removeAttribute: (k) => attrs.delete(k),
    },
    head: { appendChild: (el) => styles.add(el) },
    createElement: (tag) => ({
      tag,
      id: '',
      textContent: '',
      remove() { styles.delete(this) },
    }),
  }

  if (source) doc.documentElement = { getAttribute: key => key === 'data-ds-theme-source' ? source : null }

  function notify(target, attributeName) {
    for (const entry of observers) {
      if (entry.target === target && entry.attributeFilter.includes(attributeName) && !entry.observer.disconnected) {
        entry.observer.cb([{ attributeName, target }])
      }
    }
  }

  return {
    doc,
    attrs,
    styles,
    triggerSource(next) {
      source = next
      notify(doc.documentElement, 'data-ds-theme-source')
    },
    triggerHostTheme(isDark) {
      if (isDark) attrs.set('data-ds-dark-theme', '')
      else attrs.delete('data-ds-dark-theme')
      notify(doc.body, 'data-ds-dark-theme')
    },
  }
}

test('客户端偏好控制器正确跟随宿主明暗主题并响应用户切换与清理', async () => {
  const { doc, attrs, styles, triggerHostTheme } = createMockDoc({ dark: true })
  const memStore = new Map()
  const storage = {
    getItem: (k) => memStore.get(k) ?? null,
    setItem: (k, v) => memStore.set(k, v),
  }

  const client = createClient({ cssText: 'body[data-dsh-obsidian-prism="1"]{}' })
  const release = client.mount({}, doc, { storage, fetchImpl: null })

  assert.equal(attrs.get('data-dsh-obsidian-prism'), '1')
  assert.equal(attrs.get('data-op-effective-theme'), 'dark')
  assert.equal(attrs.get('data-op-palette'), 'obsidian')
  assert.equal(attrs.get('data-op-corner'), 'soft')
  assert.equal(styles.size, 1)

  // 宿主切到浅色，auto 模式下自动跟随为 light
  triggerHostTheme(false)
  assert.equal(attrs.get('data-op-effective-theme'), 'light')

  // 手动强制暗色 + 切换强调色与字体
  await doc.defaultView.__dshObsidianPrism.prefs.update({
    themeOverride: 'dark',
    accentTone: 'iris',
    proseFont: 'anthropic-serif',
  })
  assert.equal(attrs.get('data-op-effective-theme'), 'dark')
  assert.equal(attrs.get('data-op-accent'), 'iris')
  assert.equal(attrs.get('data-op-prose-font'), 'anthropic-serif')

  // 卸载彻底清理所有 data-op-* 与 style
  release()
  assert.equal(attrs.has('data-dsh-obsidian-prism'), false)
  assert.equal(attrs.has('data-op-palette'), false)
  assert.equal(styles.size, 0)
})

test('可选主题注入：主动切换不回环，原生设置反向静默保存，卸载解除监听', async () => {
  const { doc, attrs, triggerSource } = createMockDoc({ source: 'dark' })
  const writes = []
  const calls = []
  let cached, bind, change, cleanup, released = false
  const ctx = {
    inject(keys, callback) {
      assert.deepEqual(keys, ['theme'])
      bind = callback
      return { dispose() { released = true } }
    },
  }
  const release = createClient().mount(ctx, doc, {
    storage: { setItem(key, value) { cached = JSON.parse(value) } },
    fetchImpl: async (url, init) => {
      if (init.method === 'PUT') writes.push(JSON.parse(init.body))
      return { ok: false }
    },
  })
  const prefs = doc.defaultView.__dshObsidianPrism.prefs
  assert.equal(prefs.get().themeOverride, 'dark')
  bind({
    theme: {
      getTheme: () => ({ preference: 'light' }),
      setTheme(preference) {
        calls.push(preference)
        change({ preference })
        triggerSource(preference)
      },
    },
    on(event, callback) {
      assert.equal(event, 'theme/change')
      change = callback
      return () => { change = null }
    },
    effect(start) { cleanup = start() },
  })
  assert.equal(cached.themeOverride, 'light')
  assert.equal(writes.length, 0)
  for (const themeOverride of ['auto', 'light', 'dark']) await prefs.update({ themeOverride })
  assert.deepEqual(calls, ['system', 'light', 'dark'])
  assert.deepEqual(writes, [{ themeOverride: 'auto' }, { themeOverride: 'light' }, { themeOverride: 'dark' }])
  change({ preference: 'system' })
  triggerSource('system')
  attrs.delete('data-ds-dark-theme')
  change({ preference: 'system' })
  assert.equal(attrs.get('data-op-effective-theme'), 'light')
  assert.equal(cached.themeOverride, 'auto')
  assert.equal(writes.length, 4)
  assert.deepEqual(writes.at(-1), { themeOverride: 'auto', syncHost: false })
  assert.equal(calls.length, 3)
  cleanup()
  assert.equal(change, null)
  release()
  assert.equal(released, true)
})

test('无主题服务时按 DOM 首帧对齐，跳过挂起期间的旧属性和迟到的 GET', async () => {
  const { doc, triggerSource } = createMockDoc({ source: 'light' })
  const writes = []
  let finishGet, finishPut
  const prefs = createPrefsController(doc, {
    storage: { getItem: () => JSON.stringify({ themeOverride: 'dark' }) },
    fetchImpl(url, init) {
      if (!init.method) return new Promise(resolve => { finishGet = resolve })
      writes.push(JSON.parse(init.body))
      return new Promise(resolve => { finishPut = resolve })
    },
  })
  assert.equal(prefs.get().themeOverride, 'light')
  const loading = prefs.hydrateFromHost()
  const saving = prefs.update({ themeOverride: 'dark' })
  triggerSource('system')
  assert.equal(prefs.get().themeOverride, 'dark')
  finishPut({ ok: false })
  await saving
  triggerSource('invalid')
  triggerSource('system')
  finishGet({ ok: true, json: () => ({ ok: true, prefs: { themeOverride: 'light', palette: 'warm' } }) })
  await loading
  assert.equal(prefs.get().themeOverride, 'auto')
  assert.equal(prefs.get().palette, 'warm')
  assert.deepEqual(writes, [{ themeOverride: 'dark' }, { themeOverride: 'auto', syncHost: false }])
  finishPut({ ok: false })
  prefs.dispose()
  triggerSource('light')
  assert.equal(writes.length, 2)
})

test('直接获取主题服务：setTheme 抛错仍提交，旧 PUT 不覆盖原生切换', async () => {
  const { doc } = createMockDoc()
  let change, finish
  const writes = []
  const prefs = createPrefsController(doc, {
    ctx: {
      get: key => key === 'theme' ? { setTheme() { throw new Error('不可用') } } : null,
      on(event, callback) { change = callback },
    },
    fetchImpl(url, init) {
      writes.push(JSON.parse(init.body))
      if (writes.length === 1) return new Promise(resolve => { finish = resolve })
    },
  })
  const saving = prefs.update({ themeOverride: 'light' })
  change({ preference: 'dark' })
  finish({ ok: true, json: () => ({ ok: true, prefs: { themeOverride: 'light' } }) })
  await saving
  assert.equal(prefs.get().themeOverride, 'dark')
  assert.deepEqual(writes, [{ themeOverride: 'light' }, { themeOverride: 'dark', syncHost: false }])
  prefs.dispose()
})
