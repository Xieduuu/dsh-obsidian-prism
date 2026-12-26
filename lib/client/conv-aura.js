/**
 * Conv Aura 对话状态语义极光、首页深海点阵呼吸与跃海鲸鱼巡航控制器。
 * - 根据 dsh 宿主真实 DOM 状态（hero / running / awaiting / error / idle）平滑切换暗色极光；
 * - 在新对话首页自动高频唤醒官方原生 PixelWhale（点阵/代码字符跃海鲸鱼交替登场）；
 * - 失焦、后台、性能省电或无障碍减少动效下严格 0fps 休眠。
 */

const HERO_WHALE_INITIAL_DELAY_MS = 450
const HERO_WHALE_INTERVAL_MS = 7200

/** 从宿主 DOM 检测当前会话语义状态（正式对话严格优先，避免隐藏 hero 节点误触发首页背景）。 */
export function detectHostPhase(doc) {
  if (doc.querySelector?.('[data-approval-key], [data-question-key]')) return 'awaiting'
  if (doc.querySelector?.('[data-streaming], [data-variant="think"][data-state="running"]')) return 'running'
  if (doc.querySelector?.('[data-chat-flow-kind="turn-error"]')) return 'error'
  if (doc.querySelector?.('[data-phase="active"], [data-chat-flow-kind="user"], [data-chat-flow-kind="assistant-step"]')) {
    return 'idle'
  }
  if (doc.querySelector?.('[data-phase="hero"]')) return 'hero'
  return 'idle'
}

/**
 * 触发一次宿主新对话首页原生 PixelWhale 跃海动画。
 * 向位于 PixelWhale.layer 内部的空白滚动容器派发主按钮冒泡 click，零侵入且不抢夺输入框焦点。
 */
export function triggerHeroWhale(doc) {
  const win = doc?.defaultView || (typeof window !== 'undefined' ? window : null)
  const whaleCanvas = doc?.querySelector?.('[data-phase="hero"] canvas[data-home-whale]')
  if (!whaleCanvas) return false

  // 若用户正在拖选文字则不干扰
  try {
    const sel = win?.getSelection?.()
    if (sel && !sel.isCollapsed) return false
  } catch { /* 忽略 */ }

  const target = doc.querySelector?.('[data-phase="hero"] [data-conversation-scroll]') || whaleCanvas.parentElement
  if (!target || typeof target.dispatchEvent !== 'function') return false

  const MouseEventCtor = win?.MouseEvent ?? (typeof MouseEvent !== 'undefined' ? MouseEvent : null)
  const ev = MouseEventCtor
    ? new MouseEventCtor('click', { bubbles: true, cancelable: true, button: 0 })
    : { type: 'click', bubbles: true, button: 0 }
  try {
    target.dispatchEvent(ev)
    return true
  } catch {
    return false
  }
}

/**
 * 挂载对话语义极光与首页跃海鲸鱼控制器。
 * @param {Document} doc 文档对象。
 * @param {object} prefsCtrl 偏好控制器。
 */
export function mountConvAura(doc, prefsCtrl) {
  const win = doc.defaultView || (typeof window !== 'undefined' ? window : null)
  const listeners = new Set()
  let phase = 'idle'
  let sleeping = false
  let timer = null
  let whaleInitTimer = null
  let whaleLoopTimer = null
  let disposed = false

  const layer = doc.createElement('div')
  layer.id = 'op-conv-aura-layer'
  layer.setAttribute('aria-hidden', 'true')

  const wide = doc.createElement('div')
  wide.className = 'op-aura-wide'
  const core = doc.createElement('div')
  core.className = 'op-aura-core'
  layer.appendChild(wide)
  layer.appendChild(core)
  doc.body.appendChild(layer)

  function ensureLayerHost() {
    const activeStage = doc.querySelector?.('[data-phase="active"]')
    const target = activeStage || doc.body
    if (!target) return
    if (layer.parentNode !== target) {
      if (target.firstChild && typeof target.insertBefore === 'function') {
        target.insertBefore(layer, target.firstChild)
      } else if (typeof target.appendChild === 'function') {
        target.appendChild(layer)
      }
    }
    layer.setAttribute('data-docked', activeStage ? 'stage' : 'body')
  }

  function stopWhaleCruise() {
    if (whaleInitTimer && typeof clearTimeout === 'function') clearTimeout(whaleInitTimer)
    if (whaleLoopTimer && win?.clearInterval) win.clearInterval(whaleLoopTimer)
    whaleInitTimer = null
    whaleLoopTimer = null
  }

  function canRunHeroEffects() {
    if (disposed || sleeping || doc.hidden) return false
    const p = prefsCtrl.get()
    if (p.homeRipple === false) return false
    if (p.performanceMode === 'performance') return false
    if (Number(p.ambientIntensity) <= 0) return false
    if (win?.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches) return false
    return phase === 'hero'
  }

  function syncWhaleCruise() {
    if (!canRunHeroEffects()) {
      stopWhaleCruise()
      return
    }
    if (whaleLoopTimer || whaleInitTimer) return

    if (typeof setTimeout === 'function') {
      whaleInitTimer = setTimeout(() => {
        whaleInitTimer = null
        if (!canRunHeroEffects()) return
        triggerHeroWhale(doc)
        if (win?.setInterval && !whaleLoopTimer) {
          whaleLoopTimer = win.setInterval(() => {
            if (!canRunHeroEffects()) {
              stopWhaleCruise()
              return
            }
            triggerHeroWhale(doc)
          }, HERO_WHALE_INTERVAL_MS)
        }
      }, HERO_WHALE_INITIAL_DELAY_MS)
    }
  }

  function sync() {
    if (disposed) return
    const p = prefsCtrl.get()
    const nextPhase = detectHostPhase(doc)
    const phaseChanged = nextPhase !== phase
    phase = nextPhase

    ensureLayerHost()

    const allow = p.convAura !== false
      && p.darkAura !== 'off'
      && p.performanceMode !== 'performance'
      && Number(p.ambientIntensity) > 0
      && phase !== 'hero'

    layer.setAttribute('data-active', allow ? '1' : '0')
    layer.setAttribute('data-phase', phase)
    layer.setAttribute('data-ripple', p.homeRipple ? '1' : '0')
    doc.body.setAttribute('data-op-conv-aura', allow ? '1' : '0')
    doc.body.setAttribute('data-op-conv-phase', phase)

    const isSleep = sleeping || doc.hidden
    layer.setAttribute('data-aura-sleep', isSleep ? '1' : '0')
    if (isSleep) doc.body.setAttribute('data-op-win-blur', '1')
    else doc.body.removeAttribute('data-op-win-blur')

    // 仅在真正的新对话首页（phase === 'hero'）启用首页微光背景与跃海鲸鱼；
    // 进入正式对话后由 [data-phase="active"] 底部柔光极光接管，保持正文阅读区纯净
    const heroFxOn = phase === 'hero' && p.homeRipple !== false && Number(p.ambientIntensity) > 0
    doc.body.setAttribute('data-op-hero-fx', heroFxOn ? '1' : '0')

    syncWhaleCruise()

    if (phaseChanged) {
      for (const fn of listeners) {
        try { fn(phase) } catch { /* 隔离监听者异常 */ }
      }
    }
  }

  const onBlur = () => {
    sleeping = true
    sync()
  }
  const onFocus = () => {
    sleeping = false
    sync()
  }
  const onVis = () => {
    sleeping = !!doc.hidden
    sync()
  }

  win?.addEventListener?.('blur', onBlur)
  win?.addEventListener?.('focus', onFocus)
  doc.addEventListener?.('visibilitychange', onVis)
  const unsubPrefs = prefsCtrl.subscribe(() => sync())

  sync()
  if (win?.setInterval) {
    timer = win.setInterval(() => {
      if (!doc.hidden && !sleeping) sync()
    }, 650)
  }

  function getPhase() {
    return phase
  }

  function subscribe(fn) {
    listeners.add(fn)
    return () => listeners.delete(fn)
  }

  function dispose() {
    if (disposed) return
    disposed = true
    stopWhaleCruise()
    if (timer && win?.clearInterval) win.clearInterval(timer)
    unsubPrefs()
    win?.removeEventListener?.('blur', onBlur)
    win?.removeEventListener?.('focus', onFocus)
    doc.removeEventListener?.('visibilitychange', onVis)
    doc.body.removeAttribute('data-op-win-blur')
    doc.body.removeAttribute('data-op-hero-fx')
    doc.body.removeAttribute('data-op-conv-aura')
    doc.body.removeAttribute('data-op-conv-phase')
    layer.remove()
    listeners.clear()
  }

  return { getPhase, subscribe, sync, dispose }
}
