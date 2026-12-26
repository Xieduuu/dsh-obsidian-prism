import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { runInNewContext } from 'node:vm'

import { formatCompactTokens, formatCny, mountTelemetryUi, resolveActiveBalanceSource } from '../lib/client/telemetry-ui.js'
import { formatContextWindow, matchProviderBalance, normalizeEffortKey, groupModelsBySource, resolveVendorLogoSvg, computeStarfieldParams } from '../lib/client/model-picker.js'
import { resolveRimPalette } from '../lib/client/prism-rim.js'
import { detectHostPhase, triggerHeroWhale } from '../lib/client/conv-aura.js'
import { createWaterVialPhysics, findHostComposerStatButtons, mountContextVial } from '../lib/client/context-vial.js'
import { aggregateStudioRollup, findHeroMountAnchor, mountHomeStudio } from '../lib/client/home-studio.js'
import { isHostAnimatedPopup, mountUiMotion } from '../lib/client/ui-motion.js'
import { WHALE_PALETTE, WHALE_ATLAS, resolveWhaleBasePose, buildWhaleLayers, mountMascot } from '../lib/client/mascot.js'

/** 创建轻量 DOM 树夹具，支持节点增删、事件派发、属性与子元素查询。 */
function createRichMockDom() {
  class MockNode {
    constructor(tag) {
      this.tagName = String(tag).toUpperCase()
      this.id = ''
      this.className = ''
      this.hidden = false
      this.textContent = ''
      this.innerHTML = ''
      this.style = { setProperty(k, v) { this[k] = v }, removeProperty(k) { delete this[k] } }
      this.attrs = new Map()
      this.children = []
      this.parentNode = null
      this.listeners = new Map()
    }
    get isConnected() {
      let cur = this
      while (cur) {
        if (cur === doc.body || cur === doc.head) return true
        cur = cur.parentNode
      }
      return false
    }
    setAttribute(k, v) {
      this.attrs.set(k, String(v))
      if (k === 'id') this.id = String(v)
    }
    getAttribute(k) { return this.attrs.has(k) ? this.attrs.get(k) : null }
    hasAttribute(k) { return this.attrs.has(k) }
    removeAttribute(k) { this.attrs.delete(k) }
    appendChild(child) {
      if (child.parentNode) child.remove()
      child.parentNode = this
      this.children.push(child)
      return child
    }
    insertBefore(child, ref) {
      if (child.parentNode) child.remove()
      child.parentNode = this
      const idx = ref ? this.children.indexOf(ref) : -1
      if (idx === -1) this.children.push(child)
      else this.children.splice(idx, 0, child)
      return child
    }
    remove() {
      if (!this.parentNode) return
      const idx = this.parentNode.children.indexOf(this)
      if (idx !== -1) this.parentNode.children.splice(idx, 1)
      this.parentNode = null
    }
    replaceChildren(...nodes) {
      for (const c of this.children) c.parentNode = null
      this.children = []
      for (const n of nodes) this.appendChild(n)
    }
    contains(target) {
      if (target === this) return true
      return this.children.some((c) => c.contains(target))
    }
    addEventListener(type, fn) {
      if (!this.listeners.has(type)) this.listeners.set(type, new Set())
      this.listeners.get(type).add(fn)
    }
    removeEventListener(type, fn) {
      this.listeners.get(type)?.delete(fn)
    }
    dispatch(type, ev = {}) {
      for (const fn of this.listeners.get(type) || []) fn(ev)
    }
    click() {
      this.dispatch('click', { target: this, stopPropagation() {} })
    }
    focus() {}
    querySelector(sel) { return this.querySelectorAll(sel)[0] || null }
    querySelectorAll(sel) {
      const out = []
      const match = (n, single) => {
        if (single.startsWith('#')) return n.id === single.slice(1)
        if (single.startsWith('.')) return n.className.split(/\s+/).includes(single.slice(1))
        const tagAttr = single.match(/^([a-zA-Z0-9_-]+)\[([^=\]]+)(?:="([^"]*)")?\]$/)
        if (tagAttr) {
          if (n.tagName !== tagAttr[1].toUpperCase()) return false
          return tagAttr[3] === undefined ? n.hasAttribute(tagAttr[2]) : n.getAttribute(tagAttr[2]) === tagAttr[3]
        }
        const m = single.match(/^\[([^=\]]+)(?:="([^"]*)")?\]$/)
        if (m) return m[2] === undefined ? n.hasAttribute(m[1]) : n.getAttribute(m[1]) === m[2]
        if (/^[a-zA-Z0-9_-]+$/.test(single)) return n.tagName === single.toUpperCase()
        return false
      }
      const walk = (node) => {
        for (const c of node.children) {
          if (sel.split(',').some((part) => match(c, part.trim()))) out.push(c)
          walk(c)
        }
      }
      walk(this)
      return out
    }
  }

  const docListeners = new Map()
  const winListeners = new Map()
  const head = new MockNode('head')
  const body = new MockNode('body')
  body.setAttribute('data-ds-dark-theme', '')

  const win = {
    devicePixelRatio: 1,
    addEventListener(t, fn) {
      if (!winListeners.has(t)) winListeners.set(t, new Set())
      winListeners.get(t).add(fn)
    },
    removeEventListener(t, fn) { winListeners.get(t)?.delete(fn) },
    setInterval() { return 1 },
    clearInterval() {},
  }

  const doc = {
    hidden: false,
    defaultView: win,
    head,
    body,
    createElement: (tag) => new MockNode(tag),
    querySelector: (sel) => body.querySelector(sel),
    querySelectorAll: (sel) => body.querySelectorAll(sel),
    getElementById: (id) => body.querySelector(`#${id}`),
    addEventListener(t, fn) {
      if (!docListeners.has(t)) docListeners.set(t, new Set())
      docListeners.get(t).add(fn)
    },
    removeEventListener(t, fn) { docListeners.get(t)?.delete(fn) },
    dispatch(t, ev = {}) {
      for (const fn of docListeners.get(t) || []) fn(ev)
    },
  }
  return { doc, win, head, body }
}

test('胶囊与模型分组、余额共用渠道别名，后端映射优先', () => {
  const sources = { aliyun: { total: '12' }, kimi: { total: '23' }, deepseek: { total: '34' } }
  for (const [key, aliases] of [
    ['aliyun', ['ALI', 'my-ali_cn', 'my ali cn', 'alicloud', 'alibaba', 'qianwen', 'bailian', 'tongyi', 'ModelStudio', '阿里', '百炼', '千问', '通义']],
    ['kimi', ['月之暗面', 'qwen-custom']],
    ['deepseek', ['深度求索']],
  ]) {
    for (const provider of aliases) {
      const snap = { sources, context: { provider }, providerSources: { 'qwen-custom': 'kimi' } }
      const active = resolveActiveBalanceSource(null, snap)
      assert.equal(active.providerId, provider.toLowerCase())
      assert.equal(active.key, key)
      assert.equal(matchProviderBalance(provider, snap), `¥${sources[key].total}`)
      assert.equal(groupModelsBySource([{ providerId: provider, modelId: 'test' }], snap)[0].key, key)
    }
  }
  assert.equal(matchProviderBalance('valid', { sources }), '')
})

test('刷新渲染后切回原渠道仍重绘，未知渠道互切更新汇总提示', async (context) => {
  const { doc, win } = createRichMockDom()
  let notify
  win.MutationObserver = class {
    constructor(callback) { notify = callback }
    observe() {}
    disconnect() {}
  }
  const model = doc.createElement('button')
  const query = doc.querySelector
  doc.querySelector = selector => selector.includes('[data-provider-id]') ? model : query(selector)
  model.setAttribute('data-provider-id', 'custom-a')
  const snap = { ok: true, summary: { totalCny: '35.00' }, sources: { aliyun: { status: 'ready', total: '12.00' } } }
  const prefs = { get: () => ({}), subscribe: () => () => {} }
  const ui = mountTelemetryUi(doc, prefs, { fetchImpl: async () => ({ ok: true, json: async () => snap }) })
  context.after(() => ui.dispose())
  await new Promise(resolve => ui.subscribe(resolve))
  const capsule = doc.getElementById('op-telemetry-capsule')
  model.setAttribute('data-provider-id', '百炼')
  await ui.refresh(true)
  assert.match(capsule.getAttribute('title'), /阿里云 ¥12\.00/)
  for (const id of ['custom-a', 'custom-b']) {
    model.setAttribute('data-provider-id', id)
    notify()
    assert.equal(capsule.getAttribute('data-active-source'), 'all')
    assert.equal(capsule.getAttribute('title'), `余额与今日 Token · 当前渠道 ${id} 未归属已知余额源，显示汇总余额（悬停预览，点击固定）`)
  }
  model.setAttribute('data-provider-id', '')
  notify()
  assert.equal(capsule.getAttribute('title'), '余额与今日 Token（悬停预览，点击固定）')
})

test('遥测格式化、上下文窗口与厂商余额匹配准确', () => {
  assert.equal(formatCompactTokens(0), '0')
  assert.equal(formatCompactTokens(850), '850')
  assert.equal(formatCompactTokens(42800), '42.8K')
  assert.equal(formatCompactTokens(1_250_000), '1.25M')
  assert.equal(formatCny('17.50'), '¥17.50')
  assert.equal(formatCny(null), '—')

  assert.equal(formatContextWindow(1_000_000), '1M')
  assert.equal(formatContextWindow(128_000), '128K')

  const snap = {
    sources: {
      deepseek: { total: '18.00' },
      aliyun: { total: '15.00' },
      kimi: { total: '30.50' },
    },
    providerSources: {
      ds: 'aliyun',
    },
  }
  assert.equal(matchProviderBalance('deepseek-official', snap), '¥18.00')
  assert.equal(matchProviderBalance('qwen-token-plan-cn', snap), '¥15.00')
  assert.equal(matchProviderBalance('ds', snap), '¥15.00')
  assert.equal(matchProviderBalance('moonshotai-cn', snap), '¥30.50')
  assert.equal(matchProviderBalance('unknown-vendor', snap), '')

  // 验证左下角自动按当前对话所选模型来源映射对应单一来源余额（含自定义名称如 ds 通过 baseURL 映射）
  const mkModelDoc = (prov) => ({
    querySelector: () => (prov ? { getAttribute: (k) => (k === 'data-provider-id' ? prov : 'm1') } : null),
  })
  assert.equal(resolveActiveBalanceSource(mkModelDoc('qwen-token-plan-cn'), snap).key, 'aliyun')
  assert.equal(resolveActiveBalanceSource(mkModelDoc('qwen-token-plan-cn'), snap).item.total, '15.00')
  assert.equal(resolveActiveBalanceSource(mkModelDoc('ds'), snap).key, 'aliyun')
  assert.equal(resolveActiveBalanceSource(mkModelDoc('ds'), snap).label, '阿里云')
  assert.equal(resolveActiveBalanceSource(mkModelDoc('moonshotai-cn'), snap).key, 'kimi')
  assert.equal(resolveActiveBalanceSource(mkModelDoc('deepseek-official'), snap).key, 'deepseek')
  assert.equal(resolveActiveBalanceSource(mkModelDoc(''), snap).key, 'all')
  assert.equal(normalizeEffortKey('High'), 'high')
  assert.equal(normalizeEffortKey('关闭'), 'off')
  assert.equal(normalizeEffortKey('极高'), 'max')

  // 验证三来源分组排序与去重余额、不同厂商 Logo 区分
  const grouped = groupModelsBySource([
    { providerId: 'moonshotai-cn', modelId: 'kimi-k2.6', name: 'Kimi K2.6' },
    { providerId: 'qwen-token-plan-cn', modelId: 'deepseek-v4.1-flash-1214', name: 'DeepSeek V4.1 Flash' },
    { providerId: 'deepseek-official', modelId: 'deepseek-v4-pro', name: 'DeepSeek-V4-Pro' },
  ], snap)
  assert.deepEqual(grouped.map((g) => [g.key, g.balance]), [
    ['deepseek', '¥18.00'],
    ['aliyun', '¥15.00'],
    ['kimi', '¥30.50'],
  ])
  assert.match(resolveVendorLogoSvg('deepseek-v4-pro'), /viewBox="0 0 23\.16 17\.04"/)
  assert.match(resolveVendorLogoSvg('kimi-k3.1-pro'), /#38BDF8/)
  assert.match(resolveVendorLogoSvg('qwen3-max'), /#7C5CFF/)

  // 验证星场参数：思考等级越高，粒子越多、飞行周期越短（速度越快）、扫光越快、颜色从蓝连续过渡到紫
  const low = computeStarfieldParams(0.35, 0.25)
  const high = computeStarfieldParams(0.85, 0.25)
  const max = computeStarfieldParams(1.0, 0.25)
  assert.ok(high.visibleStars > low.visibleStars && max.visibleStars === 22)
  assert.ok(high.speed > low.speed && max.speed > high.speed)
  assert.ok(max.baseDurationSec < high.baseDurationSec && high.baseDurationSec < low.baseDurationSec)
  assert.ok(max.sweepDurationSec < low.sweepDurationSec)
  assert.notEqual(low.endColor, max.endColor)
})

test('Prism Rim 色板与 Conv Aura 五种宿主状态判定准确', () => {
  assert.equal(resolveRimPalette({ accentTone: 'iris' })[2], '#a58af8')
  assert.equal(resolveRimPalette({ accentTone: 'follow', palette: 'warm' })[1], '#f6bd60')

  const mkDoc = (present) => ({
    querySelector: (sel) => sel.split(',').some((s) => present.includes(s.trim())) ? {} : null,
  })
  assert.equal(detectHostPhase(mkDoc(['[data-approval-key]'])), 'awaiting')
  assert.equal(detectHostPhase(mkDoc(['[data-streaming]'])), 'running')
  assert.equal(detectHostPhase(mkDoc(['[data-chat-flow-kind="turn-error"]'])), 'error')
  assert.equal(detectHostPhase(mkDoc(['[data-phase="hero"]'])), 'hero')
  assert.equal(detectHostPhase(mkDoc(['[data-phase="active"]', '[data-phase="hero"]'])), 'idle')
  assert.equal(detectHostPhase(mkDoc([])), 'idle')

  // 验证首页跃海鲸鱼自动唤醒器能向滚动容器派发主按钮冒泡点击
  let clicked = false
  const fakeScroll = { dispatchEvent(ev) { if (ev?.button === 0 && ev?.bubbles) clicked = true } }
  const fakeDoc = {
    querySelector(sel) {
      if (sel.includes('canvas[data-home-whale]')) return { parentElement: fakeScroll }
      if (sel.includes('[data-conversation-scroll]')) return fakeScroll
      return null
    },
  }
  assert.equal(triggerHeroWhale(fakeDoc), true)
  assert.equal(clicked, true)
  assert.equal(triggerHeroWhale({ querySelector: () => null }), false)
})

test('打包后的 lib/client/dsh.js 完整装配所有 UI 模块并支持快捷键与无残留卸载', async () => {
  const script = await readFile(new URL('../lib/client/dsh.js', import.meta.url), 'utf8')
  const { doc, win, head, body } = createRichMockDom()

  let reg
  win.__ModuleLoader__ = { load(entry) { reg = entry } }
  runInNewContext(script, { document: doc, window: win })
  assert.equal(reg.id, 'dsh-obsidian-prism')

  const plugin = reg.factory()
  const release = plugin.apply({})

  // 验证样式表、遥测胶囊、实体试管浮层（无顶部三药丸）、星场模型下拉面板等全部就位
  assert.equal(head.children.length, 1)
  assert.equal(doc.getElementById('op-matrix-trigger'), null)
  assert.equal(doc.getElementById('op-home-kpi-bar'), null)
  const cap = doc.getElementById('op-telemetry-capsule')
  const telPop = doc.getElementById('op-telemetry-popover')
  const ctxPop = doc.getElementById('op-context-vial-popover')
  assert.ok(cap)
  assert.ok(telPop)
  assert.ok(ctxPop)
  assert.equal(telPop.getAttribute('data-open'), '0')
  assert.equal(telPop.querySelector('.op-glass-tube'), null)
  assert.equal(ctxPop.getAttribute('data-open'), '0')
  cap.dispatch('pointerenter')
  assert.equal(telPop.getAttribute('data-open'), '1')
  doc.dispatch('keydown', { key: 'Escape' })
  assert.equal(telPop.getAttribute('data-open'), '0')
  assert.ok(doc.getElementById('op-model-popover'))
  assert.ok(doc.getElementById('op-conv-aura-layer'))
  assert.ok(doc.getElementById('op-smooth-caret'))
  assert.ok(doc.getElementById('op-dock-trigger'))
  assert.ok(doc.getElementById('op-prism-dock'))

  // 测试 Alt+Shift+P 呼出 Prism Dock（双向淡入淡出状态机 data-open）
  const dock = doc.getElementById('op-prism-dock')
  assert.equal(dock.getAttribute('data-open'), '0')
  doc.dispatch('keydown', { altKey: true, shiftKey: true, key: 'P', preventDefault() {} })
  assert.equal(dock.getAttribute('data-open'), '1')
  doc.dispatch('keydown', { key: 'Escape' })
  assert.equal(dock.getAttribute('data-open'), '0')

  // 测试 Alt+M 呼出星场滑块模型菜单（使用 data-open 淡入淡出状态机）
  const pop = doc.getElementById('op-model-popover')
  assert.equal(pop.getAttribute('data-open'), '0')
  doc.dispatch('keydown', { altKey: true, key: 'm', preventDefault() {} })
  assert.equal(pop.getAttribute('data-open'), '1')
  assert.ok(pop.querySelector('.op-star-slider'))
  assert.ok(pop.querySelector('.op-star-sweep'))
  doc.dispatch('keydown', { key: 'Escape' })
  assert.equal(pop.getAttribute('data-open'), '0')

  // 测试卸载后彻底清零
  release()
  assert.equal(head.children.length, 0)
  assert.equal(body.children.length, 0)
  assert.equal(body.hasAttribute('data-dsh-obsidian-prism'), false)
})

test('实体试管物理流体引擎与输入框下方三按钮统一触发联动准确', () => {
  // 1. 物理引擎：液位平滑上升、轻戳/晃动波浪与倾角有限且无 NaN
  const phys = createWaterVialPhysics({ fill: 0.1, streaming: true })
  phys.setTargetFill(0.55)
  phys.injectSlosh(1.2)
  phys.injectFingerPoke(0.2, 0.4, 8, -6)
  for (let i = 0; i < 40; i += 1) phys.step(0.016)
  const st = phys.getState()
  assert.ok(st.fill > 0.35 && st.fill <= 0.56)
  assert.ok(Number.isFinite(st.tiltAngle) && Math.abs(st.tiltAngle) <= 0.3)
  assert.ok(phys.waveH.every((h) => Number.isFinite(h) && Math.abs(h) <= 8.6))

  // 2. 三枚统计按钮统一绑定到同一张实体试管浮层
  const { doc, body } = createRichMockDom()
  const actSpan = doc.createElement('span')
  actSpan.setAttribute('data-composer-stat', 'activity')
  const actBtn = doc.createElement('button')
  actBtn.setAttribute('aria-haspopup', 'dialog')
  actBtn.textContent = '1 轮 26 步 · 182 tok/s'
  actSpan.appendChild(actBtn)

  const usageSpan = doc.createElement('span')
  usageSpan.setAttribute('data-composer-stat', 'usage')
  const usageBtn = doc.createElement('button')
  usageBtn.setAttribute('aria-haspopup', 'dialog')
  usageBtn.textContent = '823K tok · 缓存命中 97%'
  usageSpan.appendChild(usageBtn)

  const ctxBtn = doc.createElement('button')
  ctxBtn.setAttribute('aria-haspopup', 'dialog')
  ctxBtn.textContent = '4%'

  body.appendChild(actSpan)
  body.appendChild(usageSpan)
  body.appendChild(ctxBtn)

  const found = findHostComposerStatButtons(doc)
  assert.deepEqual(found, [actBtn, usageBtn, ctxBtn])

  const prefsCtrl = { get: () => ({ telemetryPill: true, reducedMotion: false, accentTone: 'cobalt', palette: 'obsidian' }), subscribe: () => () => {} }
  const vial = mountContextVial(doc, prefsCtrl, { getSnapshot: () => ({ context: { contextWindow: 1_000_000 } }) })

  assert.equal(actBtn.getAttribute('data-op-ctx-enhanced'), '1')
  assert.equal(usageBtn.getAttribute('data-op-ctx-enhanced'), '1')
  assert.equal(ctxBtn.getAttribute('data-op-ctx-enhanced'), '1')

  const pop = doc.getElementById('op-context-vial-popover')
  assert.ok(pop.querySelector('.op-vial-canvas'))
  assert.equal(pop.getAttribute('data-open'), '0')

  // 悬停最左侧 activity 按钮即打开实体试管浮层并高亮该按钮
  actBtn.dispatch('pointerenter')
  assert.equal(pop.getAttribute('data-open'), '1')
  assert.equal(actBtn.getAttribute('data-op-ctx-active'), '1')

  // 横向移到中间 usage 按钮保持打开并切换高亮
  usageBtn.dispatch('pointerenter')
  assert.equal(pop.getAttribute('data-open'), '1')
  assert.equal(usageBtn.getAttribute('data-op-ctx-active'), '1')
  assert.equal(actBtn.getAttribute('data-op-ctx-active'), null)

  // 点击右侧 ctxBtn 拦截宿主弹窗并固定浮层，Esc 关闭
  let prevented = false
  ctxBtn.dispatch('click', { preventDefault() { prevented = true }, stopImmediatePropagation() {} })
  assert.equal(prevented, true)
  assert.equal(pop.getAttribute('data-open'), '1')
  doc.dispatch('keydown', { key: 'Escape' })
  assert.equal(pop.getAttribute('data-open'), '0')

  vial.dispose()
  assert.equal(doc.getElementById('op-context-vial-popover'), null)
  assert.equal(actBtn.hasAttribute('data-op-ctx-enhanced'), false)
  assert.equal(usageBtn.hasAttribute('data-op-ctx-enhanced'), false)
  assert.equal(ctxBtn.hasAttribute('data-op-ctx-enhanced'), false)
})

test('首页 Studio 统计仪表盘聚合计算、Hero 挂点插入与三视图切换准确', async () => {
  const sampleRecords = [
    {
      id: 's1',
      workspace: '示例甲',
      subagent: false,
      calls: 4,
      days: {
        '2026-12-26': {
          input: 10000,
          output: 2000,
          cacheRead: 88000,
          cacheWrite: 0,
          total: 100000,
          calls: 4,
          models: {
            'qwen-token-plan-cn/deepseek-v4.1-flash-1214': {
              provider: 'qwen-token-plan-cn',
              model: 'deepseek-v4.1-flash-1214',
              input: 10000,
              output: 2000,
              cacheRead: 88000,
              cacheWrite: 0,
              total: 100000,
              calls: 4,
            },
          },
        },
      },
    },
    {
      id: 's2',
      workspace: '示例乙',
      subagent: true,
      calls: 2,
      days: {
        '2026-12-10': {
          input: 5000,
          output: 1000,
          cacheRead: 4000,
          cacheWrite: 0,
          total: 10000,
          calls: 2,
          models: {
            'moonshotai-cn/kimi-k2.6': {
              provider: 'moonshotai-cn',
              model: 'kimi-k2.6',
              input: 5000,
              output: 1000,
              cacheRead: 4000,
              cacheWrite: 0,
              total: 10000,
              calls: 2,
            },
          },
        },
      },
    },
  ]

  const nowDate = new Date(2026, 11, 26, 14, 0, 0)
  const aggAll = aggregateStudioRollup(sampleRecords, { rangeId: 'all', workspace: 'all', metricMode: 'all', bookPick: 0.2, nowDate })
  assert.equal(aggAll.sessions, 2)
  assert.equal(aggAll.calls, 6)
  assert.equal(aggAll.tokens, 110000)
  assert.equal(aggAll.activeDays, 2)
  assert.equal(aggAll.favoriteModel, 'DeepSeek V4.1 Flash 1214')
  assert.ok(aggAll.grid.cells.length >= 182)
  assert.match(aggAll.funBook, /你的 Token 用量相当于/)

  const aggBillable = aggregateStudioRollup(sampleRecords, { rangeId: '7d', workspace: '示例甲', metricMode: 'billable', bookPick: 0.2, nowDate })
  assert.equal(aggBillable.sessions, 1)
  assert.equal(aggBillable.tokens, 12000)
  assert.match(aggBillable.funBook, /计费 Token/)

  // 模拟真实 dsh 首页 DOM：hero -> composerSeat -> fallbackWrap -> stack -> [heroShell, wsRow, cardWrap]
  const { doc, body } = createRichMockDom()
  const heroRoot = doc.createElement('div')
  heroRoot.setAttribute('data-phase', 'hero')
  const seat = doc.createElement('div')
  seat.setAttribute('data-composer-seat', '')
  const fallbackWrap = doc.createElement('div')
  fallbackWrap.setAttribute('data-chain-overlay-fallback', 'conversation.composer')
  const stack = doc.createElement('div')
  const heroShell = doc.createElement('div')
  heroShell.textContent = '探索未至之境'
  const wsRow = doc.createElement('div')
  const wsBtn = doc.createElement('button')
  wsBtn.setAttribute('aria-haspopup', 'menu')
  wsBtn.textContent = '默认工作区'
  wsRow.appendChild(wsBtn)
  const cardWrap = doc.createElement('div')
  const card = doc.createElement('div')
  card.setAttribute('data-composer-card', '')
  const composerDock = doc.createElement('div')
  composerDock.setAttribute('data-composer-dock', '')
  cardWrap.appendChild(card)
  cardWrap.appendChild(composerDock)
  stack.appendChild(heroShell)
  stack.appendChild(wsRow)
  stack.appendChild(cardWrap)
  fallbackWrap.appendChild(stack)
  seat.appendChild(fallbackWrap)
  heroRoot.appendChild(seat)
  body.appendChild(heroRoot)

  const anchor = findHeroMountAnchor(doc)
  assert.equal(anchor.parent, stack)
  assert.equal(anchor.heroShell, heroShell)
  assert.equal(anchor.wsRow, wsRow)
  assert.equal(anchor.before, wsRow)

  const prefsCtrl = { get: () => ({ homeStudio: true }), subscribe: () => () => {} }
  const telCtrl = {
    getSnapshot: () => ({
      summary: { totalCny: '30.00' },
      sources: {
        deepseek: { status: 'ready', total: '10.00' },
        aliyun: { status: 'ready', total: '20.00' },
        kimi: { status: 'unconfigured' },
      },
      usage: { today: { total: 100000 }, byProvider: {} },
    }),
    subscribe: () => () => {},
    refresh: () => {},
  }
  let opened
  const studio = mountHomeStudio(doc, prefsCtrl, telCtrl, {
    onOpenDock: tab => { opened = tab },
    fetchImpl: async () => ({ ok: true, async json() { return { ok: true, records: sampleRecords } } }),
  })
  await new Promise((r) => setTimeout(r, 10))

  const seatNode = doc.getElementById('op-home-studio-seat')
  assert.ok(seatNode)
  assert.equal(stack.children[1], seatNode)
  assert.equal(seatNode.querySelectorAll('.op-hs-stat').length, 6)

  // 切换到「模型」Tab
  seatNode.querySelector('button[data-tab="models"]').click()
  assert.ok(seatNode.querySelector('.op-hs-models-wrap'))
  assert.ok(seatNode.querySelector('.op-hs-chart-plot'))

  // 切换到「三源余额」Tab
  seatNode.querySelector('button[data-tab="balances"]').click()
  assert.equal(seatNode.querySelectorAll('.op-hs-bal-card').length, 3)

  seatNode.querySelector('.op-hs-setup').click()
  assert.equal(opened, 'telemetry')

  // 离开首页（切换为 active phase）后自动移除
  heroRoot.setAttribute('data-phase', 'active')
  studio.sync()
  assert.equal(doc.getElementById('op-home-studio-seat'), null)

  studio.dispose()
})

test('全站弹层退场淡出引擎能识别宿主菜单并过滤插件自有浮层', () => {
  const mkEl = (id, attrs = {}) => ({
    id,
    className: '',
    matches(sel) {
      return sel.split(',').some((part) => {
        const s = part.trim()
        if (s === '[data-trigger-menu]') return 'data-trigger-menu' in attrs
        const m = s.match(/^\[role="([^"]+)"\]$/)
        return m ? attrs.role === m[1] : false
      })
    },
    closest() { return null },
  })
  assert.equal(isHostAnimatedPopup(mkEl('', { 'data-trigger-menu': '' })), true)
  assert.equal(isHostAnimatedPopup(mkEl('', { role: 'menu' })), true)
  assert.equal(isHostAnimatedPopup(mkEl('op-model-popover', { role: 'dialog' })), false)

  const { doc } = createRichMockDom()
  const motion = mountUiMotion(doc, { get: () => ({ performanceMode: 'balanced' }) })
  assert.ok(doc.getElementById('op-motion-ghost-layer'))
  motion.dispose()
  assert.equal(doc.getElementById('op-motion-ghost-layer'), null)
})

test('黑曜棱镜原版方块像素小鲸鱼图集、状态映射、爬顶避让与挂载准确', () => {
  assert.equal(WHALE_PALETTE['#'], '#4e6fff')
  assert.equal(WHALE_PALETTE.U, '#e5f0ff')
  assert.ok(WHALE_ATLAS.body.stand.rows.length > 0)
  assert.ok(WHALE_ATLAS.props.whaleSpout1.rows.length > 0)

  assert.equal(resolveWhaleBasePose(null, 'awaiting'), 'worry')
  assert.equal(resolveWhaleBasePose(null, 'error'), 'siren')
  assert.equal(resolveWhaleBasePose({ querySelector: () => ({}) }, 'running'), 'think')
  assert.equal(resolveWhaleBasePose({ querySelector: () => null }, 'running'), 'write')
  assert.equal(resolveWhaleBasePose(null, 'idle'), 'idle')

  const spoutLayers = buildWhaleLayers('whaleSpout', 3, { clipTick: 1 })
  assert.ok(spoutLayers.includes(WHALE_ATLAS.props.whaleSpout1))

  const { doc, body } = createRichMockDom()
  const card = doc.createElement('div')
  card.setAttribute('data-composer-card', '')
  body.appendChild(card)

  const mascot = mountMascot(
    doc,
    { get: () => ({ mascot: 'deepy', performanceMode: 'balanced', accent: 'default' }), subscribe: () => () => {} },
    { getPhase: () => 'idle', subscribe: () => () => {} }
  )
  const host = doc.getElementById('op-mascot-host')
  assert.ok(host)
  assert.equal(host.parentNode, card)
  assert.equal(host.getAttribute('data-animation'), 'idle')
  assert.equal(host.getAttribute('data-ready'), '1')
  assert.ok(host.querySelector('.op-whale-canvas'))
  assert.ok(host.querySelector('.op-whale-hit'))

  // 出现排队消息卡片后，小鲸鱼自动停靠到排队消息卡片顶沿（不被遮挡），清空后回到输入框
  const queueDock = doc.createElement('div')
  queueDock.setAttribute('data-queue-dock', '')
  const queuePanel = doc.createElement('div')
  queueDock.appendChild(queuePanel)
  body.insertBefore(queueDock, card)
  mascot.tick()
  assert.equal(host.parentNode, queuePanel)

  queueDock.remove()
  mascot.tick()
  assert.equal(host.parentNode, card)

  mascot.dispose()
  assert.equal(doc.getElementById('op-mascot-host'), null)
})

import { mountPrismDock } from '../lib/client/prism-dock.js'

test('余额遥测直达、凭据掩码、保存后清空与强制刷新', async () => {
  const { doc } = createRichMockDom()
  const posts = []
  const refresh = []
  const fetchImpl = async (url, options) => {
    if (options.body) posts.push(JSON.parse(options.body))
    return Response.json({ ok: true, credentials: {
      aliyun: { source: 'none' }, deepseek: { source: 'none' },
      kimi: posts.length === 1 ? { source: 'local', configured: true, keyMask: 'mock****demo' } : { source: 'host', configured: true },
    } })
  }
  const dock = mountPrismDock(doc, { get: () => ({}), subscribe: () => () => {} },
    { refresh: force => refresh.push(force) }, null, fetchImpl)
  dock.open('telemetry')
  const tick = () => new Promise(resolve => setImmediate(resolve))
  await tick()
  const cards = doc.querySelectorAll('.op-dk-credential')
  assert.equal(cards.length, 3)
  assert.equal(doc.querySelectorAll('input').filter(n => n.type === 'password').length, 4)
  const kimi = cards[1]
  assert.match(kimi.querySelector('span').textContent, /宿主/)
  const input = kimi.querySelector('input')
  input.value = 'mock-local-demo'
  kimi.querySelector('button').click()
  await tick()
  assert.equal(input.value, '')
  assert.deepEqual(posts[0], { provider: 'kimi', action: 'save', kimiApiKey: 'mock-local-demo' })
  assert.equal(kimi.querySelector('span').textContent, '已配置 mock****demo')
  kimi.querySelectorAll('button')[1].click()
  await tick()
  assert.deepEqual(posts[1], { provider: 'kimi', action: 'clear' })
  assert.deepEqual(refresh, [true, true])
  dock.dispose()
})
