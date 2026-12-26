import test from 'node:test'
import assert from 'node:assert/strict'
import { createClient } from '../lib/client/index.js'

function createMockDoc({ dark = true } = {}) {
  const attrs = new Map()
  if (dark) attrs.set('data-ds-dark-theme', '')
  const styles = new Set()
  const observers = []

  class MockMutationObserver {
    constructor(cb) { this.cb = cb }
    observe() { observers.push(this) }
    disconnect() {}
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

  return {
    doc,
    attrs,
    styles,
    triggerHostTheme(isDark) {
      if (isDark) attrs.set('data-ds-dark-theme', '')
      else attrs.delete('data-ds-dark-theme')
      for (const ob of observers) ob.cb()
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
