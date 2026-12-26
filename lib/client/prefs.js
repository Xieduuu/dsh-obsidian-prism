/**
 * 客户端偏好状态与 DOM 属性同步模块。
 * 支持 localStorage 零闪烁首帧恢复、与 Host /dsh-obsidian-prism/prefs 双向同步，
 * 以及实时监听 body[data-ds-dark-theme] 变化以自动求值明暗主题。
 */

const STORAGE_KEY = 'dsh-obsidian-prism:prefs:v1'
const PREFS_URL = '/dsh-obsidian-prism/prefs'

function toHostThemePreference(override) {
  return override === 'dark' || override === 'light' ? override : 'system'
}

function fromHostThemePreference(pref) {
  if (pref === 'dark' || pref === 'light') return pref
  return pref === 'system' ? 'auto' : null
}

export const CLIENT_DEFAULT_PREFS = Object.freeze({
  palette: 'obsidian',
  themeOverride: 'auto',
  accentTone: 'follow',
  cornerStyle: 'soft',
  ambientIntensity: 100,
  darkAura: 'subtle',
  prismRim: true,
  convAura: true,
  homeStudio: true,
  homeRipple: true,
  smoothCaret: true,
  streamFade: true,
  codexFlow: true,
  mascot: 'deepy',
  telemetryPill: true,
  prismModelPicker: true,
  proseFont: 'default',
  codeFont: 'default',
  performanceMode: 'balanced',
  sourceDeepSeek: true,
  sourceAliyun: true,
  sourceKimi: true,
})

/** 计算实际生效的明暗主题（dark / light）。 */
export function resolveEffectiveTheme(prefs, body) {
  if (prefs.themeOverride === 'dark') return 'dark'
  if (prefs.themeOverride === 'light') return 'light'
  return body?.hasAttribute?.('data-ds-dark-theme') ? 'dark' : 'light'
}

/** 将偏好应用到 body 的 data-op-* 属性上，供 CSS 令牌层与光学模块消费。 */
export function applyPrefsToBody(body, prefs) {
  if (!body) return
  const effective = resolveEffectiveTheme(prefs, body)
  const attrs = {
    'data-op-effective-theme': effective,
    'data-op-palette': String(prefs.palette || 'obsidian'),
    'data-op-accent': String(prefs.accentTone || 'follow'),
    'data-op-corner': String(prefs.cornerStyle || 'soft'),
    'data-op-ambient': String(prefs.ambientIntensity ?? 100),
    'data-op-dark-aura': String(prefs.darkAura || 'subtle'),
    'data-op-perf': String(prefs.performanceMode || 'balanced'),
    'data-op-codex-flow': prefs.codexFlow ? '1' : '0',
    'data-op-stream-fade': prefs.streamFade ? '1' : '0',
    'data-op-telemetry-pill': prefs.telemetryPill ? '1' : '0',
    'data-op-prose-font': String(prefs.proseFont || 'default'),
    'data-op-code-font': String(prefs.codeFont || 'default'),
  }
  for (const [k, v] of Object.entries(attrs)) {
    if (body.getAttribute(k) !== v) body.setAttribute(k, v)
  }
}

/** 清理 body 上由插件写入的全部 data-op-* 属性。 */
export function clearPrefsFromBody(body) {
  if (!body) return
  const keys = [
    'data-op-effective-theme',
    'data-op-palette',
    'data-op-accent',
    'data-op-corner',
    'data-op-ambient',
    'data-op-dark-aura',
    'data-op-perf',
    'data-op-codex-flow',
    'data-op-stream-fade',
    'data-op-telemetry-pill',
    'data-op-prose-font',
    'data-op-code-font',
  ]
  for (const k of keys) body.removeAttribute(k)
}

/** 创建客户端偏好控制器，带事件订阅与后端持久化。 */
export function createPrefsController(doc, options = {}) {
  const fetchImpl = options.fetchImpl || (typeof fetch === 'function' ? fetch : null)
  const storage = options.storage ?? (typeof localStorage !== 'undefined' ? localStorage : null)
  const listeners = new Set()
  const { ctx } = options
  let hostTheme = null
  let injection = null
  let unbindTheme = null
  let pendingThemes = 0
  let revision = 0
  let disposed = false
  let state = { ...CLIENT_DEFAULT_PREFS }

  // 1. 首帧先从 localStorage 同步读取，避免闪烁
  try {
    const cached = storage?.getItem?.(STORAGE_KEY)
    if (cached) state = { ...state, ...JSON.parse(cached) }
  } catch { /* 忽略损坏缓存 */ }

  function persistLocal(next) {
    try { storage?.setItem?.(STORAGE_KEY, JSON.stringify(next)) } catch { /* 忽略配额错误 */ }
  }

  function emit() {
    applyPrefsToBody(doc.body, state)
    const snap = { ...state }
    for (const fn of listeners) {
      try { fn(snap) } catch { /* 隔离订阅者异常 */ }
    }
  }

  function get() {
    return { ...state }
  }

  function subscribe(fn) {
    listeners.add(fn)
    return () => listeners.delete(fn)
  }

  async function hydrateFromHost() {
    if (!fetchImpl) return get()
    const startRevision = revision
    try {
      const res = await fetchImpl(PREFS_URL, { cache: 'no-store' })
      if (!res?.ok) return get()
      const json = await res.json()
      if (!disposed && json?.ok && json.prefs && typeof json.prefs === 'object') {
        const themeOverride = revision !== startRevision || pendingThemes
          ? state.themeOverride : readLiveTheme() ?? json.prefs.themeOverride ?? 'auto'
        state = { ...CLIENT_DEFAULT_PREFS, ...json.prefs, themeOverride }
        persistLocal(state)
        emit()
      }
    } catch { /* 网络暂不可用时保留本地值 */ }
    return get()
  }

  async function putPrefs(patch) {
    if (!fetchImpl) return
    try {
      const res = await fetchImpl(PREFS_URL, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(patch),
      })
      if (res?.ok) {
        const json = await res.json()
        if (json?.ok) return json.prefs
      }
    } catch { /* 保持乐观更新 */ }
  }

  async function update(patch) {
    if (disposed || !patch || typeof patch !== 'object') return get()
    const changesTheme = ['auto', 'dark', 'light'].includes(patch.themeOverride)
    if (!changesTheme && 'themeOverride' in patch) {
      patch = { ...patch }
      delete patch.themeOverride
    }
    const currentRevision = ++revision
    if (changesTheme) pendingThemes++
    try {
      state = { ...state, ...patch }
      persistLocal(state)
      emit()
      if (changesTheme) {
        try {
          hostTheme?.setTheme?.(toHostThemePreference(patch.themeOverride))
        } catch { /* 由 Host 设置接口兜底 */ }
      }
      const prefs = await putPrefs(patch)
      if (!disposed && prefs && revision === currentRevision) {
        state = { ...CLIENT_DEFAULT_PREFS, ...prefs, themeOverride: state.themeOverride }
        persistLocal(state)
        emit()
      }
    } finally {
      if (changesTheme) pendingThemes--
    }
    return get()
  }

  function readLiveTheme() {
    try {
      const override = fromHostThemePreference(hostTheme?.getTheme?.()?.preference)
      if (override) return override
    } catch { /* 主题服务尚未就绪 */ }
    return fromHostThemePreference(doc.documentElement?.getAttribute?.('data-ds-theme-source'))
  }

  function refreshSystemTheme() {
    if (state.themeOverride !== 'auto') return
    if (doc.body?.getAttribute?.('data-op-effective-theme') !== resolveEffectiveTheme(state, doc.body)) emit()
  }

  function acceptTheme(next, save) {
    if (disposed || !next) return
    if (next === state.themeOverride) {
      refreshSystemTheme()
      return
    }
    revision++
    state.themeOverride = next
    persistLocal(state)
    emit()
    // 反向同步只保存插件副本，不再触发宿主设置或消费旧响应。
    if (save) void putPrefs({ themeOverride: next, syncHost: false })
  }

  function bindTheme(scope) {
    if (disposed) return
    unbindTheme?.()
    hostTheme = scope?.get?.('theme') ?? scope?.theme
    if (!pendingThemes) acceptTheme(readLiveTheme(), false)
    const events = typeof scope?.on === 'function' ? scope : ctx
    const off = events?.on?.('theme/change', snapshot => {
      acceptTheme(fromHostThemePreference(snapshot?.preference), true)
    })
    const cleanup = () => {
      if (unbindTheme !== cleanup) return
      unbindTheme = null
      hostTheme = null
      if (typeof off === 'function') off()
    }
    unbindTheme = cleanup
    scope?.effect?.(() => cleanup)
  }

  try {
    if (typeof ctx?.inject === 'function') injection = ctx.inject(['theme'], bindTheme)
    else if (ctx) bindTheme(ctx)
  } catch { /* 旧版宿主可通过 DOM 同步 */ }
  if (!hostTheme) acceptTheme(readLiveTheme(), false)

  // 监听宿主 body[data-ds-dark-theme] 变化
  let observer = null
  const MO = doc?.defaultView?.MutationObserver ?? (typeof MutationObserver !== 'undefined' ? MutationObserver : null)
  if (MO && (doc?.body || doc?.documentElement)) {
    observer = new MO(records => {
      if (disposed) return
      const sourceChanged = !records || records.some(record => record.attributeName === 'data-ds-theme-source')
      if (!pendingThemes && doc.documentElement && sourceChanged) {
        acceptTheme(fromHostThemePreference(doc.documentElement.getAttribute?.('data-ds-theme-source')), true)
      }
      refreshSystemTheme()
    })
    try {
      if (doc.body) observer.observe(doc.body, { attributes: true, attributeFilter: ['data-ds-dark-theme'] })
      if (doc.documentElement) observer.observe(doc.documentElement, { attributes: true, attributeFilter: ['data-ds-theme-source'] })
    } catch { /* 保留已成功注册的监听 */ }
  }

  emit()

  function dispose() {
    if (disposed) return
    disposed = true
    observer?.disconnect?.()
    observer = null
    unbindTheme?.()
    if (typeof injection === 'function') injection()
    else injection?.dispose?.()
    listeners.clear()
    clearPrefsFromBody(doc?.body)
  }

  return { get, update, subscribe, hydrateFromHost, dispose }
}
