/**
 * 左下角三源合一余额与今日 Token 遥测胶囊 & 悬停淡入淡出浮层。
 * - 左下角纯粹专注「余额 + 今日 Token」，不混入上下文试管
 * - 上下文实体玻璃试管由 context-vial.js 挂载在输入框正下方原生百分比处
 */

const TELEMETRY_URL = '/dsh-obsidian-prism/telemetry'

/** 将 Token 数格式化为易读短文本（如 42.8K / 1.24M）。 */
export function formatCompactTokens(n) {
  const v = Number(n)
  if (!Number.isFinite(v) || v <= 0) return '0'
  if (v >= 1_000_000) return `${(v / 1_000_000).toFixed(2)}M`
  if (v >= 1_000) return `${(v / 1_000).toFixed(1)}K`
  return String(Math.round(v))
}

/** 格式化人民币金额显示。 */
export function formatCny(val) {
  if (val === null || val === undefined || val === '') return '—'
  const n = Number(val)
  return Number.isFinite(n) ? `¥${n.toFixed(2)}` : '—'
}

/** 读取当前页面活跃会话 ID（传给后端用于按需附带 contextWindow 元信息）。 */
function readActiveSessionId(doc) {
  return doc.querySelector?.('[data-conversation-content][data-conversation-session]')
    ?.getAttribute?.('data-conversation-session') || ''
}

export function resolveProviderBalanceKey(providerId, snapshot) {
  const id = String(providerId || '').toLowerCase()
  const mapped = snapshot?.providerSources?.[id]
  if (mapped === 'aliyun' || mapped === 'kimi' || mapped === 'deepseek') return mapped
  if (/(?:aliyun|alicloud|alibaba|qwen|qianwen|bailian|dashscope|tongyi|modelstudio|(?:^|[_-\s])ali(?:[_-\s]|$)|阿里|百炼|千问|通义)/.test(id)) return 'aliyun'
  if (/(?:kimi|moonshot|月之暗面)/.test(id)) return 'kimi'
  if (/(?:deepseek|深度求索)/.test(id)) return 'deepseek'
  return null
}

/** 读取当前对话输入框所选模型的 Provider ID，并映射到对应的单一余额来源。 */
export function resolveActiveBalanceSource(doc, snapshot) {
  const modelEl = doc?.querySelector?.('[data-composer-card] [data-provider-id][data-model-id]')
    || doc?.querySelector?.('[data-provider-id][data-model-id]')
  const providerId = String(
    modelEl?.getAttribute?.('data-provider-id')
    || snapshot?.context?.provider
    || ''
  ).toLowerCase()

  const key = resolveProviderBalanceKey(providerId, snapshot)
  if (!key) return { key: 'all', label: '', item: null, providerId }
  const label = { aliyun: '阿里云', kimi: 'Kimi', deepseek: 'DS' }[key]
  return { key, label, item: snapshot?.sources?.[key] || null, providerId }
}

/**
 * 挂载左下角三源余额与今日 Token 胶囊。
 * @param {Document} doc 文档对象。
 * @param {object} prefsCtrl 偏好控制器。
 * @param {{fetchImpl?: Function}} [options]
 */
export function mountTelemetryUi(doc, prefsCtrl, options = {}) {
  const fetchImpl = options.fetchImpl ?? (typeof fetch === 'function' ? fetch : null)
  const win = doc.defaultView || (typeof window !== 'undefined' ? window : null)
  const subscribers = new Set()

  let snapshot = null
  let lastSourceKey = ''
  let pending = false
  let refreshQueued = false
  let isOpen = false
  let pinned = false
  let hoverTimer = null
  let pollTimer = null
  let disposed = false

  const capsule = doc.createElement('button')
  capsule.id = 'op-telemetry-capsule'
  capsule.type = 'button'
  capsule.setAttribute('aria-expanded', 'false')
  capsule.setAttribute('aria-controls', 'op-telemetry-popover')
  capsule.setAttribute('title', '余额与今日 Token（悬停预览，点击固定）')

  const popover = doc.createElement('section')
  popover.id = 'op-telemetry-popover'
  popover.setAttribute('data-open', '0')
  popover.setAttribute('aria-hidden', 'true')

  doc.body.appendChild(capsule)
  doc.body.appendChild(popover)

  /** 定位侧栏底部 footArea（账号设置行的直接父容器），实现原生整行嵌入。 */
  function findSidebarFootAnchor() {
    const settingsSlot = doc.querySelector?.('[data-slot="sidebar.settings"]')
    const settingsArea = settingsSlot?.parentNode
    const footArea = settingsArea?.parentNode
    if (footArea && footArea !== doc.body && settingsArea) {
      return { parent: footArea, before: settingsArea }
    }
    const accBtn = doc.querySelector?.('button[data-collapsed]')
    if (accBtn) {
      let cur = accBtn.parentNode
      for (let i = 0; i < 4 && cur && cur.parentNode && cur.parentNode !== doc.body; i += 1) {
        if (cur.parentNode.children?.length >= 2) {
          return { parent: cur.parentNode, before: cur }
        }
        cur = cur.parentNode
      }
    }
    return null
  }

  function syncSidebarDock() {
    if (disposed) return
    const anchor = findSidebarFootAnchor()
    if (anchor) {
      if (capsule.parentNode !== anchor.parent || capsule.nextSibling !== anchor.before) {
        anchor.parent.insertBefore(capsule, anchor.before)
      }
      capsule.setAttribute('data-op-docked', 'sidebar')
      const collapsedBtn = doc.querySelector?.('button[data-collapsed="true"]')
      const parentW = typeof anchor.parent.getBoundingClientRect === 'function'
        ? anchor.parent.getBoundingClientRect().width
        : 240
      const isCollapsed = Boolean(collapsedBtn) || (parentW > 0 && parentW < 100)
      if (isCollapsed) capsule.setAttribute('data-op-collapsed', '1')
      else capsule.removeAttribute('data-op-collapsed')
    } else {
      capsule.removeAttribute('data-op-docked')
      capsule.removeAttribute('data-op-collapsed')
      if (capsule.parentNode !== doc.body) doc.body.appendChild(capsule)
    }
  }

  function el(tag, cls, text) {
    const node = doc.createElement(tag)
    if (cls) node.className = cls
    if (text !== undefined) node.textContent = text
    return node
  }

  function safeClearTimer() {
    if (hoverTimer && typeof clearTimeout === 'function') clearTimeout(hoverTimer)
    hoverTimer = null
  }

  function renderBalanceRow(sourceKey, name, item, subDetail, isCurrent = false) {
    const row = el('div', isCurrent ? 'op-bal-row is-current' : 'op-bal-row')
    row.setAttribute('data-source', sourceKey)
    const ready = item && (item.status === 'ready' || item.status === 'partial')

    const left = el('span', 'op-bal-left')
    left.appendChild(el('span', 'op-bal-src-dot'))
    left.appendChild(el('span', 'op-bal-name', name))
    if (isCurrent) left.appendChild(el('span', 'op-bal-cur-tag', '当前'))
    row.appendChild(left)

    const numEl = el('span', 'op-bal-num')
    if (!item || item.status === 'disabled') {
      numEl.className = 'op-bal-num is-muted'
      numEl.textContent = '已关'
    } else if (item.status === 'unconfigured') {
      numEl.className = 'op-bal-num is-muted'
      numEl.textContent = '未配'
    } else if (ready) {
      const detail = subDetail(item)
      if (detail) numEl.appendChild(el('small', 'op-bal-sub', detail))
      const valSpan = el('span', item.stale || item.status === 'partial' ? 'op-bal-val is-warn' : 'op-bal-val', formatCny(item.total) + (item.stale ? ' *' : ''))
      numEl.appendChild(valSpan)
    } else {
      numEl.className = 'op-bal-num is-warn'
      numEl.textContent = '失败'
    }
    row.appendChild(numEl)
    return row
  }

  function render() {
    const activeSrc = resolveActiveBalanceSource(doc, snapshot)
    lastSourceKey = `${activeSrc.key}:${activeSrc.providerId || ''}`
    const prefs = prefsCtrl.get()
    const visible = prefs.telemetryPill !== false
    const isDocked = capsule.getAttribute('data-op-docked') === 'sidebar'
    capsule.style.display = visible ? (isDocked ? 'flex' : 'inline-flex') : 'none'
    if (!visible) {
      setPopoverOpen(false)
      return
    }

    const totalStr = snapshot?.summary?.totalCny ? formatCny(snapshot.summary.totalCny) : (pending ? '…' : '¥—')
    const todayTotal = snapshot?.usage?.today?.total || 0

    // 1. 左侧栏原生整行：仅显示当前对话所选模型来源的单一剩余余额（未知来源时回退总余额）
    let displayMoney = totalStr
    if (activeSrc.key !== 'all') {
      const it = activeSrc.item
      const ok = it && (it.status === 'ready' || it.status === 'partial')
      if (ok) displayMoney = formatCny(it.total) + (it.stale ? '*' : '')
      else if (pending || !snapshot) displayMoney = '…'
      else if (it?.status === 'disabled') displayMoney = '已关'
      else if (it?.status === 'unconfigured') displayMoney = '未配'
      else displayMoney = '¥—'
    }

    capsule.setAttribute('data-active-source', activeSrc.key)
    capsule.setAttribute(
      'title',
      activeSrc.label
        ? `当前来源：${activeSrc.label} ${displayMoney}（悬停查看全部余额，点击固定）`
        : activeSrc.key === 'all' && activeSrc.providerId
          ? `余额与今日 Token · 当前渠道 ${activeSrc.providerId} 未归属已知余额源，显示汇总余额（悬停预览，点击固定）`
          : '余额与今日 Token（悬停预览，点击固定）'
    )

    capsule.replaceChildren()
    const leftGroup = el('span', 'op-bar-left')
    leftGroup.appendChild(el('span', 'op-bar-orb'))
    if (activeSrc.label) leftGroup.appendChild(el('span', 'op-bar-src', activeSrc.label))
    leftGroup.appendChild(el('span', 'op-bar-money', displayMoney))
    capsule.appendChild(leftGroup)
    capsule.appendChild(el('span', 'op-bar-tokens', `${formatCompactTokens(todayTotal)} tok`))

    // 2. 左下角悬停淡入淡出浮层（纯粹三源余额与今日 Token）
    popover.replaceChildren()
    const inner = el('div', 'op-bal-card')

    const head = el('div', 'op-vm-head')
    const titleWrap = el('span', 'op-bal-title-wrap', '余额')
    head.appendChild(titleWrap)

    const refreshBtn = el('button', 'op-vm-icon-btn')
    refreshBtn.type = 'button'
    refreshBtn.disabled = pending
    refreshBtn.setAttribute('title', '刷新余额与今日用量')
    refreshBtn.innerHTML = '<svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M13.5 8a5.5 5.5 0 1 1-1.4-3.7"/><path d="M13.5 2.5v2.8h-2.8"/></svg>'
    refreshBtn.addEventListener('click', (ev) => {
      ev.stopPropagation()
      refresh(true)
    })
    head.appendChild(refreshBtn)
    inner.appendChild(head)

    inner.appendChild(el('div', 'op-bal-big-total', totalStr))

    const s = snapshot?.sources || {}
    const rowsWrap = el('div', 'op-bal-rows')
    const channelSpecs = [
      ['deepseek', 'DeepSeek', s.deepseek, (it) => (Number(it.granted) > 0 ? `赠 ${formatCny(it.granted)}` : '')],
      ['aliyun', '阿里云', s.aliyun, (it) => (it.coupons?.activeCount ? `含${it.coupons.activeCount}券` : '')],
      ['kimi', 'Kimi', s.kimi, (it) => (Number(it.voucher) > 0 ? `券 ${formatCny(it.voucher)}` : '')],
    ]
    let visibleCount = 0
    for (const [key, label, item, detailFn] of channelSpecs) {
      if (item?.status === 'disabled') continue
      rowsWrap.appendChild(renderBalanceRow(key, label, item, detailFn, activeSrc.key === key))
      visibleCount += 1
    }
    if (visibleCount === 0) {
      rowsWrap.appendChild(el('div', 'op-bal-row', '未启用任何余额渠道（可在控制中心开启）'))
    }
    inner.appendChild(rowsWrap)

    const u = snapshot?.usage?.today || { input: 0, cacheRead: 0, output: 0, total: 0, turns: 0 }
    const avgDenom = (u.input || 0) + (u.cacheRead || 0)
    const cachePct = avgDenom > 0 ? `${((u.cacheRead / avgDenom) * 100).toFixed(1)}%` : '—'

    const usageCard = el('div', 'op-cache-card')
    const usageHead = el('div', 'op-cache-label')
    usageHead.appendChild(el('span', '', '今日 Token 消耗'))
    usageHead.appendChild(el('span', '', `${u.turns || 0} 次回复 · 缓存 ${cachePct}`))
    usageCard.appendChild(usageHead)

    const usageVal = el('div')
    usageVal.appendChild(el('span', 'op-cache-val', `${formatCompactTokens(u.total)} tok`))
    usageVal.appendChild(el('span', 'op-cache-avg', `输入 ${formatCompactTokens(u.input)} · 缓存 ${formatCompactTokens(u.cacheRead)} · 输出 ${formatCompactTokens(u.output)}`))
    usageCard.appendChild(usageVal)
    inner.appendChild(usageCard)

    const foot = el('div', 'op-vm-foot')
    const ts = snapshot?.generatedAt ? new Date(snapshot.generatedAt).toLocaleTimeString() : '等待同步'
    foot.appendChild(el('span', '', `同步于 ${ts}`))
    foot.appendChild(el('span', '', pinned ? '已固定 · Esc 淡出' : '悬停预览 · 点击固定'))
    inner.appendChild(foot)

    popover.appendChild(inner)
  }

  function setPopoverOpen(open) {
    isOpen = !!open
    popover.setAttribute('data-open', isOpen ? '1' : '0')
    popover.setAttribute('aria-hidden', isOpen ? 'false' : 'true')
    capsule.setAttribute('aria-expanded', isOpen ? 'true' : 'false')
  }

  function showPopover() {
    safeClearTimer()
    if (!isOpen) {
      setPopoverOpen(true)
      render()
    }
  }

  function hidePopover() {
    safeClearTimer()
    pinned = false
    if (isOpen) setPopoverOpen(false)
  }

  async function refresh(force = false) {
    if (disposed || !fetchImpl) return snapshot
    if (pending) {
      if (force) refreshQueued = true
      return snapshot
    }
    if (doc.hidden && !force) return snapshot
    pending = true
    render()
    try {
      const sessionId = readActiveSessionId(doc)
      const qs = []
      if (force) qs.push('refresh=1')
      if (sessionId) qs.push(`sessionId=${encodeURIComponent(sessionId)}`)
      const url = qs.length ? `${TELEMETRY_URL}?${qs.join('&')}` : TELEMETRY_URL
      const res = await fetchImpl(url, { cache: 'no-store' })
      if (res?.ok) {
        const json = await res.json()
        if (json?.ok && !refreshQueued) {
          snapshot = json
          for (const fn of subscribers) {
            try { fn(snapshot) } catch { /* 隔离订阅异常 */ }
          }
        }
      }
    } catch { /* 保留上次快照 */ }
    finally {
      pending = false
      if (refreshQueued) {
        refreshQueued = false
        void refresh(true)
      } else if (!disposed) render()
    }
    return snapshot
  }

  function syncCapsuleAnchor() {
    syncSidebarDock()
    if (!win?.innerHeight) return
    const isDocked = capsule.getAttribute('data-op-docked') === 'sidebar'
    if (isDocked && typeof capsule.getBoundingClientRect === 'function') {
      const r = capsule.getBoundingClientRect()
      if (r && r.height > 0) {
        const leftPx = Math.max(10, Math.round(r.left))
        const bottomPx = Math.max(16, Math.round(win.innerHeight - r.top + 8))
        popover.style.left = `${leftPx}px`
        popover.style.bottom = `${bottomPx}px`
      }
      capsule.style.bottom = ''
      return
    }
    const footerNodes = doc.querySelectorAll?.('button[data-collapsed], [data-slot="sidebar.settings"], [data-slot="sidebar.footer.action"]') || []
    let minTop = null
    for (const node of footerNodes) {
      if (typeof node.getBoundingClientRect !== 'function') continue
      const r = node.getBoundingClientRect()
      if (!r || r.height < 16 || r.width < 16) continue
      if (r.left < 320 && r.bottom >= win.innerHeight - 180) {
        if (minTop === null || r.top < minTop) minTop = r.top
      }
    }
    const bottomPx = minTop !== null
      ? Math.max(66, Math.min(200, Math.round(win.innerHeight - minTop + 10)))
      : 66
    capsule.style.bottom = `${bottomPx}px`
    popover.style.left = '12px'
    popover.style.bottom = `${bottomPx + 40}px`
  }

  const onEnter = () => {
    syncCapsuleAnchor()
    showPopover()
  }
  const onLeave = () => {
    safeClearTimer()
    if (!pinned && typeof setTimeout === 'function') {
      hoverTimer = setTimeout(hidePopover, 200)
    }
  }
  const onClick = () => {
    syncCapsuleAnchor()
    if (pinned) {
      hidePopover()
    } else {
      pinned = true
      showPopover()
      refresh(true)
    }
  }
  const onDocDown = (ev) => {
    if (!isOpen) return
    if (!popover.contains(ev.target) && !capsule.contains(ev.target)) hidePopover()
  }
  const onKeyDown = (ev) => {
    if (ev.key === 'Escape' && isOpen) hidePopover()
  }
  const onVisChange = () => {
    if (!doc.hidden) {
      syncCapsuleAnchor()
      refresh(false)
    }
  }
  const onResize = () => syncCapsuleAnchor()

  capsule.addEventListener('pointerenter', onEnter)
  capsule.addEventListener('pointerleave', onLeave)
  capsule.addEventListener('click', onClick)
  popover.addEventListener('pointerenter', () => safeClearTimer())
  popover.addEventListener('pointerleave', onLeave)
  doc.addEventListener?.('pointerdown', onDocDown, true)
  doc.addEventListener?.('keydown', onKeyDown)
  doc.addEventListener?.('visibilitychange', onVisChange)
  win?.addEventListener?.('resize', onResize, { passive: true })

  const unsubPrefs = prefsCtrl.subscribe(() => {
    syncSidebarDock()
    render()
  })
  const MO = win?.MutationObserver ?? (typeof MutationObserver !== 'undefined' ? MutationObserver : null)
  let dockObserver = null
  if (MO && doc.body) {
    dockObserver = new MO(() => {
      if (disposed) return
      if (!capsule.isConnected) {
        syncCapsuleAnchor()
        render()
        return
      }
      syncSidebarDock()
      const cur = resolveActiveBalanceSource(doc, snapshot)
      if (`${cur.key}:${cur.providerId || ''}` !== lastSourceKey) render()
    })
    try {
      dockObserver.observe(doc.body, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ['data-provider-id', 'data-model-id'],
      })
    } catch { dockObserver = null }
  }
  syncCapsuleAnchor()
  render()
  refresh(false)

  if (win?.setInterval) {
    pollTimer = win.setInterval(() => {
      if (!doc.hidden) {
        syncCapsuleAnchor()
        refresh(false)
      }
    }, 25_000)
  }

  function open() {
    pinned = true
    showPopover()
    refresh(true)
  }

  function getSnapshot() {
    return snapshot
  }

  function subscribe(fn) {
    subscribers.add(fn)
    return () => subscribers.delete(fn)
  }

  function dispose() {
    if (disposed) return
    disposed = true
    safeClearTimer()
    if (pollTimer && win?.clearInterval) win.clearInterval(pollTimer)
    dockObserver?.disconnect?.()
    unsubPrefs()
    doc.removeEventListener?.('pointerdown', onDocDown, true)
    doc.removeEventListener?.('keydown', onKeyDown)
    doc.removeEventListener?.('visibilitychange', onVisChange)
    win?.removeEventListener?.('resize', onResize)
    capsule.remove()
    popover.remove()
    subscribers.clear()
  }

  return { open, refresh, getSnapshot, subscribe, dispose }
}
