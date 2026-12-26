/**
 * Prism Rim 鼠标追光棱镜描边控制器（原版 CSS 环状遮罩方案）。
 * 通过与目标容器完全一致的 border-radius / corner-shape + 1px content-box exclude mask
 * 精准覆盖在目标容器的真实边框正上方，彻底消除 Canvas 取整与 Windows DPI 缩放导致的双线/圆角错位。
 * 窗口失焦、页面隐藏、性能模式或指针静止后立即 0fps 休眠。
 */

const RIM_PALETTES = {
  follow: ['#ffffff', '#60a5fa', '#a78bfa', '#38bdf8'],
  cobalt: ['#f0f9ff', '#7ce2ff', '#4285f4', '#1b49b2'],
  iris: ['#f5f3ff', '#ddd6fe', '#a58af8', '#6d28d9'],
  amber: ['#fffbeb', '#fde68a', '#f2b84b', '#d97706'],
  mono: ['#f8fafc', '#e2e8f0', '#94a3b8', '#475569'],
  warm: ['#fff6ee', '#f6bd60', '#f0a37e', '#d97757'],
}

const RIM_TARGET_SELECTOR = '[data-composer-card], [data-queue-dock] > div, [data-testid="todo-panel"], [data-approval-key], [data-question-key], #op-home-studio-panel, [data-trigger-menu]'

/** 根据当前偏好解析描边光谱色板。 */
export function resolveRimPalette(prefs) {
  const accent = prefs?.accentTone || 'follow'
  if (accent !== 'follow' && RIM_PALETTES[accent]) return RIM_PALETTES[accent]
  if (prefs?.palette === 'warm' || prefs?.palette === 'alabaster') return RIM_PALETTES.warm
  return RIM_PALETTES.follow
}

/** 计算单个目标容器上描边环的精确内缩与圆角，避免任何 overflow:hidden 裁切或双线错位。 */
function syncRingGeometry(win, host, ring) {
  const cs = win?.getComputedStyle?.(host)
  if (!cs) return
  const bwT = Number.parseFloat(cs.borderTopWidth) || 0
  const bwR = Number.parseFloat(cs.borderRightWidth) || 0
  const bwB = Number.parseFloat(cs.borderBottomWidth) || 0
  const bwL = Number.parseFloat(cs.borderLeftWidth) || 0
  const ov = `${cs.overflowX || cs.overflow || 'visible'} ${cs.overflowY || cs.overflow || 'visible'}`
  const isClipped = /\b(?:hidden|clip|auto|scroll)\b/.test(ov)

  if (!isClipped && (bwT > 0 || bwR > 0 || bwB > 0 || bwL > 0)) {
    // 精准覆盖在目标容器真实 border 之上（0.00px 误差重合，自动继承四角圆角与 corner-shape）
    ring.style.top = `${-bwT}px`
    ring.style.right = `${-bwR}px`
    ring.style.bottom = `${-bwB}px`
    ring.style.left = `${-bwL}px`
    ring.style.borderRadius = 'inherit'
    ring.style.padding = `${Math.max(1, bwT)}px ${Math.max(1, bwR)}px ${Math.max(1, bwB)}px ${Math.max(1, bwL)}px`
  } else {
    // 兜底：若第三方容器强制裁剪了边框外区域，则紧贴内缘并同步扣除边框厚度校正四角圆角
    ring.style.top = '0px'
    ring.style.right = '0px'
    ring.style.bottom = '0px'
    ring.style.left = '0px'
    const rTL = Math.max(0, (Number.parseFloat(cs.borderTopLeftRadius) || 0) - Math.max(bwT, bwL))
    const rTR = Math.max(0, (Number.parseFloat(cs.borderTopRightRadius) || 0) - Math.max(bwT, bwR))
    const rBR = Math.max(0, (Number.parseFloat(cs.borderBottomRightRadius) || 0) - Math.max(bwB, bwR))
    const rBL = Math.max(0, (Number.parseFloat(cs.borderBottomLeftRadius) || 0) - Math.max(bwB, bwL))
    ring.style.borderRadius = `${rTL}px ${rTR}px ${rBR}px ${rBL}px`
    ring.style.padding = '1px'
  }
}

/**
 * 挂载 Prism Rim 指针追光描边引擎。
 * @param {Document} doc 文档对象。
 * @param {object} prefsCtrl 偏好控制器。
 */
export function mountPrismRim(doc, prefsCtrl) {
  const win = doc.defaultView || (typeof window !== 'undefined' ? window : null)
  const tracked = new Map() // hostEl -> ringEl
  let ptrX = -9999
  let ptrY = -9999
  let rafId = 0
  let sleeping = false
  let disposed = false

  function isEnabled() {
    const p = prefsCtrl.get()
    if (sleeping || !p.prismRim || p.performanceMode === 'performance') return false
    if (Number(p.ambientIntensity) <= 0) return false
    if (win?.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches) return false
    return true
  }

  function clearAll() {
    for (const [host, ring] of tracked) {
      if (!host.isConnected) {
        ring.remove()
        tracked.delete(host)
        continue
      }
      ring.style.setProperty('--op-rim-o', '0')
    }
  }

  function syncTargets() {
    const nodes = [...(doc.querySelectorAll?.(RIM_TARGET_SELECTOR) || [])]
    const live = new Set(nodes)
    for (const [host, ring] of tracked) {
      if (!live.has(host)) {
        ring.remove()
        tracked.delete(host)
      }
    }
    for (const host of nodes) {
      if (tracked.has(host)) continue
      const ring = doc.createElement('span')
      ring.className = 'op-prism-rim-ring'
      ring.setAttribute('aria-hidden', 'true')
      host.appendChild(ring)
      syncRingGeometry(win, host, ring)
      tracked.set(host, ring)
    }
  }

  function renderFrame() {
    rafId = 0
    if (disposed || !isEnabled()) {
      clearAll()
      return
    }
    syncTargets()
    const prefs = prefsCtrl.get()
    const colors = resolveRimPalette(prefs)
    const ambient = Math.max(0, Math.min(1, Number(prefs.ambientIntensity ?? 100) / 100))

    for (const [host, ring] of tracked) {
      const rect = host.getBoundingClientRect?.()
      if (!rect || rect.width < 40 || rect.height < 24) continue

      const localX = ptrX - rect.left
      const localY = ptrY - rect.top
      const dx = localX < 0 ? -localX : localX > rect.width ? localX - rect.width : 0
      const dy = localY < 0 ? -localY : localY > rect.height ? localY - rect.height : 0
      const dist = Math.hypot(dx, dy)
      const strength = dist > 230 ? 0 : (1 - dist / 230) * 0.92 * ambient

      if (strength <= 0.01) {
        ring.style.setProperty('--op-rim-o', '0')
        continue
      }

      const reach = Math.round(Math.max(140, Math.min(270, Math.max(rect.width, rect.height) * 0.44)))
      ring.style.setProperty('--op-rim-x', `${localX.toFixed(1)}px`)
      ring.style.setProperty('--op-rim-y', `${localY.toFixed(1)}px`)
      ring.style.setProperty('--op-rim-r', `${reach}px`)
      ring.style.setProperty('--op-rim-c0', colors[0])
      ring.style.setProperty('--op-rim-c1', colors[1])
      ring.style.setProperty('--op-rim-c2', colors[2])
      ring.style.setProperty('--op-rim-c3', colors[3])
      ring.style.setProperty('--op-rim-o', strength.toFixed(3))
    }
  }

  function schedule() {
    if (disposed || rafId || !isEnabled()) return
    if (typeof win?.requestAnimationFrame === 'function') {
      rafId = win.requestAnimationFrame(renderFrame)
    } else {
      renderFrame()
    }
  }

  const onMove = (ev) => {
    ptrX = ev.clientX
    ptrY = ev.clientY
    schedule()
  }
  const onLeave = () => {
    ptrX = -9999
    ptrY = -9999
    clearAll()
  }
  const onSleep = () => {
    sleeping = true
    if (rafId && win?.cancelAnimationFrame) win.cancelAnimationFrame(rafId)
    rafId = 0
    clearAll()
  }
  const onWake = () => {
    sleeping = !!doc.hidden
  }

  const onResize = () => {
    for (const [host, ring] of tracked) {
      if (host.isConnected) syncRingGeometry(win, host, ring)
    }
  }

  win?.addEventListener?.('pointermove', onMove, { passive: true })
  win?.addEventListener?.('resize', onResize, { passive: true })
  doc.addEventListener?.('pointerleave', onLeave)
  win?.addEventListener?.('blur', onSleep)
  win?.addEventListener?.('focus', onWake)
  doc.addEventListener?.('visibilitychange', () => {
    if (doc.hidden) onSleep()
    else onWake()
  })

  const unsubPrefs = prefsCtrl.subscribe(() => {
    if (!isEnabled()) clearAll()
    else schedule()
  })

  function dispose() {
    if (disposed) return
    disposed = true
    if (rafId && win?.cancelAnimationFrame) win.cancelAnimationFrame(rafId)
    unsubPrefs()
    win?.removeEventListener?.('pointermove', onMove)
    win?.removeEventListener?.('resize', onResize)
    doc.removeEventListener?.('pointerleave', onLeave)
    win?.removeEventListener?.('blur', onSleep)
    win?.removeEventListener?.('focus', onWake)
    for (const ring of tracked.values()) ring.remove()
    tracked.clear()
  }

  return { dispose, refresh: schedule }
}
