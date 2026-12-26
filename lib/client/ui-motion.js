/**
 * 全站宿主原生弹层「退场淡出」引擎（Ghost Fade-Out）。
 *
 * 宿主 React 弹层（如 `/` 指令菜单、`+` 添加菜单、侧栏筛选/排序下拉菜单、右键菜单、
 * 对话框与 Tooltip）在关闭时会直接 unmount DOM 节点，纯 CSS 无法播放退场动画。
 * 本模块在不干扰 React 节点树的前提下：
 * 1. 追踪活跃原生弹层的最新屏幕包围盒；
 * 2. 在弹层被卸载瞬间克隆一份不可交互的纯视觉残影到独立覆盖层原位；
 * 3. 播放 165ms 柔和淡出 + 轻滑缩放动画后立即销毁，实现全站一致的双向淡入淡出体验。
 */

const UIM_POPUP_SELECTOR = '[data-trigger-menu], [data-queue-dock], [data-testid="todo-panel"], [role="menu"], [role="dialog"], [role="alertdialog"], [role="tooltip"]'
const UIM_EXIT_MS = 190
const UIM_MAX_GHOSTS = 4

/** 判断节点是否为需要托管退场淡出的宿主原生弹层（排除本插件自带双向动效的弹层）。 */
export function isHostAnimatedPopup(node) {
  if (!node || typeof node.matches !== 'function') return false
  const id = String(node.id || '')
  if (id.startsWith('op-')) return false
  if (node.className && String(node.className).includes('op-motion-ghost')) return false
  try {
    if (!node.matches(UIM_POPUP_SELECTOR)) return false
  } catch {
    return false
  }
  // 排除被本插件原生弹层内部包裹的子节点
  if (node.closest?.('[id^="op-"], #op-motion-ghost-layer')) return false
  return true
}

/** 从被新增/移除的 DOM 子树中提取顶层匹配的宿主弹层节点。 */
export function collectTopPopups(root) {
  if (!root || typeof root.querySelectorAll !== 'function') return []
  if (isHostAnimatedPopup(root)) return [root]
  const found = [...(root.querySelectorAll(UIM_POPUP_SELECTOR) || [])].filter(isHostAnimatedPopup)
  if (found.length <= 1) return found
  // 仅保留最外层，避免 dialog 内嵌 menu 时重复克隆
  return found.filter((el) => !found.some((other) => other !== el && other.contains?.(el)))
}

/**
 * 挂载全站弹层退场淡出引擎。
 * @param {Document} doc 文档对象。
 * @param {object} prefsCtrl 偏好控制器。
 */
export function mountUiMotion(doc, prefsCtrl) {
  const win = doc.defaultView || (typeof window !== 'undefined' ? window : null)
  const ghostLayer = doc.createElement('div')
  ghostLayer.id = 'op-motion-ghost-layer'
  ghostLayer.setAttribute('aria-hidden', 'true')
  doc.body.appendChild(ghostLayer)

  const activePopups = new Set()
  const rectMap = new WeakMap()
  const activeGhosts = new Set()
  const timers = new Set()
  let disposed = false

  function isEnabled() {
    if (disposed || doc.hidden) return false
    const p = prefsCtrl?.get?.() || {}
    if (p.performanceMode === 'performance') return false
    if (win?.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches) return false
    return true
  }

  function clearGhosts() {
    for (const g of activeGhosts) {
      try { g.remove() } catch { /* 忽略 */ }
    }
    activeGhosts.clear()
  }

  function snapshotRect(el) {
    if (!el || typeof el.getBoundingClientRect !== 'function') return
    try {
      const r = el.getBoundingClientRect()
      if (r && r.width >= 24 && r.height >= 20) {
        const dir = (el.hasAttribute?.('data-trigger-menu') || el.hasAttribute?.('data-queue-dock') || el.getAttribute?.('data-testid') === 'todo-panel')
          ? 'up'
          : 'down'
        rectMap.set(el, {
          left: r.left,
          top: r.top,
          width: r.width,
          height: r.height,
          dir,
        })
      }
    } catch { /* 忽略测绘异常 */ }
  }

  function snapshotAllActive() {
    for (const el of [...activePopups]) {
      if (!el.isConnected) {
        activePopups.delete(el)
        continue
      }
      snapshotRect(el)
    }
  }

  function registerPopup(el) {
    activePopups.add(el)
    if (typeof win?.requestAnimationFrame === 'function') {
      win.requestAnimationFrame(() => {
        if (!disposed && el.isConnected) snapshotRect(el)
      })
    } else {
      snapshotRect(el)
    }
  }

  function stripInteractiveAttrs(node) {
    if (!node || typeof node.removeAttribute !== 'function') return
    node.removeAttribute('id')
    node.removeAttribute('autofocus')
    node.removeAttribute('tabindex')
    for (const child of node.children || []) stripInteractiveAttrs(child)
  }

  function spawnExitGhost(el) {
    if (!isEnabled()) return
    const rect = rectMap.get(el)
    rectMap.delete(el)
    if (!rect || rect.width < 24 || rect.height < 20) return
    // 超过视口大面积铺满的全屏模态背板不做小浮层残影，避免遮挡新页面
    const vw = win?.innerWidth || 1280
    const vh = win?.innerHeight || 800
    if (rect.width > vw * 0.9 && rect.height > vh * 0.9) return

    if (typeof el.cloneNode !== 'function') return
    const clone = el.cloneNode(true)
    stripInteractiveAttrs(clone)
    clone.setAttribute('aria-hidden', 'true')
    clone.setAttribute('data-dir', rect.dir)
    clone.className = `${clone.className ? `${clone.className} ` : ''}op-motion-ghost`

    // 清除原内联定位与 transform，用卸载前精确屏幕坐标固定残影位置
    clone.style.position = 'fixed'
    clone.style.left = `${Math.round(rect.left)}px`
    clone.style.top = `${Math.round(rect.top)}px`
    clone.style.right = 'auto'
    clone.style.bottom = 'auto'
    clone.style.width = `${Math.round(rect.width)}px`
    clone.style.height = `${Math.round(rect.height)}px`
    clone.style.transform = 'none'

    // 控制残影数量上限，避免快速连点叠影
    while (activeGhosts.size >= UIM_MAX_GHOSTS) {
      const oldest = activeGhosts.values().next().value
      if (!oldest) break
      oldest.remove()
      activeGhosts.delete(oldest)
    }

    ghostLayer.appendChild(clone)
    activeGhosts.add(clone)

    const triggerExit = () => {
      if (disposed || !clone.isConnected) return
      clone.setAttribute('data-exit', '1')
    }
    if (typeof win?.requestAnimationFrame === 'function') {
      win.requestAnimationFrame(() => win.requestAnimationFrame(triggerExit))
    } else {
      triggerExit()
    }

    const setT = typeof win?.setTimeout === 'function' ? win.setTimeout.bind(win) : (typeof setTimeout === 'function' ? setTimeout : null)
    if (setT) {
      const tid = setT(() => {
        timers.delete(tid)
        activeGhosts.delete(clone)
        try { clone.remove() } catch { /* 忽略 */ }
      }, UIM_EXIT_MS)
      timers.add(tid)
    }
  }

  // 在用户点击或按 Esc 关闭菜单前的捕获阶段刷新一次坐标，确保滚动/缩放后残影位置 100% 精准
  const onCaptureAction = () => {
    if (activePopups.size > 0) snapshotAllActive()
  }
  doc.addEventListener?.('pointerdown', onCaptureAction, true)
  doc.addEventListener?.('keydown', onCaptureAction, true)

  const MO = win?.MutationObserver ?? (typeof MutationObserver !== 'undefined' ? MutationObserver : null)
  let observer = null
  if (MO && doc.body) {
    observer = new MO((mutations) => {
      if (disposed) return
      let sawAddedPopup = false
      for (const m of mutations) {
        if (m.target === ghostLayer) continue
        for (const node of m.addedNodes || []) {
          if (node === ghostLayer) continue
          const added = collectTopPopups(node)
          if (added.length > 0) {
            sawAddedPopup = true
            for (const el of added) registerPopup(el)
          }
        }
        for (const node of m.removedNodes || []) {
          if (node === ghostLayer) continue
          const removed = collectTopPopups(node)
          for (const el of removed) {
            activePopups.delete(el)
            // 如果同一批次刚打开了新弹窗（如子菜单切换），不留旧残影叠影
            if (!sawAddedPopup) spawnExitGhost(el)
          }
        }
      }
      if (sawAddedPopup && activeGhosts.size > 0) clearGhosts()
    })
    try {
      observer.observe(doc.body, { childList: true, subtree: true })
    } catch { observer = null }
  }

  // 扫描挂载时已存在的活跃弹层
  for (const existing of collectTopPopups(doc.body)) registerPopup(existing)

  function dispose() {
    if (disposed) return
    disposed = true
    observer?.disconnect?.()
    doc.removeEventListener?.('pointerdown', onCaptureAction, true)
    doc.removeEventListener?.('keydown', onCaptureAction, true)
    const clrT = typeof win?.clearTimeout === 'function' ? win.clearTimeout.bind(win) : (typeof clearTimeout === 'function' ? clearTimeout : null)
    if (clrT) {
      for (const tid of timers) clrT(tid)
    }
    timers.clear()
    activePopups.clear()
    clearGhosts()
    ghostLayer.remove()
  }

  return {
    dispose,
    getGhostCount: () => activeGhosts.size,
  }
}
