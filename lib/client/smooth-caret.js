/**
 * Smooth Caret 丝滑光标叠加控制器。
 * 仅在聚焦于 [data-composer-input] 且折叠选区时显示微光缓动光标，失焦即刻隐藏。
 */

export function mountSmoothCaret(doc, prefsCtrl) {
  const win = doc.defaultView || (typeof window !== 'undefined' ? window : null)
  const caret = doc.createElement('div')
  caret.id = 'op-smooth-caret'
  caret.setAttribute('aria-hidden', 'true')
  doc.body.appendChild(caret)

  let disposed = false

  function hide() {
    caret.setAttribute('data-visible', '0')
  }

  function updatePosition() {
    if (disposed || !prefsCtrl.get().smoothCaret || doc.hidden) {
      hide()
      return
    }
    const active = doc.activeElement
    if (!active || !active.closest?.('[data-composer-input]')) {
      hide()
      return
    }
    const sel = win?.getSelection?.()
    if (!sel || sel.rangeCount === 0 || !sel.isCollapsed) {
      hide()
      return
    }
    try {
      const range = sel.getRangeAt(0).cloneRange()
      const rects = range.getClientRects?.()
      const rect = rects && rects.length > 0 ? rects[rects.length - 1] : range.getBoundingClientRect?.()
      if (!rect || (rect.left === 0 && rect.top === 0)) {
        hide()
        return
      }
      const h = Math.max(14, Math.min(26, rect.height || 18))
      caret.style.height = `${h}px`
      caret.style.transform = `translate3d(${Math.round(rect.left)}px, ${Math.round(rect.top)}px, 0)`
      caret.setAttribute('data-visible', '1')
    } catch {
      hide()
    }
  }

  doc.addEventListener?.('selectionchange', updatePosition)
  doc.addEventListener?.('keyup', updatePosition, true)
  doc.addEventListener?.('input', updatePosition, true)
  doc.addEventListener?.('focusout', hide, true)
  win?.addEventListener?.('blur', hide)
  const unsubPrefs = prefsCtrl.subscribe(() => {
    if (!prefsCtrl.get().smoothCaret) hide()
  })

  function dispose() {
    if (disposed) return
    disposed = true
    unsubPrefs()
    doc.removeEventListener?.('selectionchange', updatePosition)
    doc.removeEventListener?.('keyup', updatePosition, true)
    doc.removeEventListener?.('input', updatePosition, true)
    doc.removeEventListener?.('focusout', hide, true)
    win?.removeEventListener?.('blur', hide)
    caret.remove()
  }

  return { dispose }
}
