/**
 * dsh-obsidian-prism 客户端主入口（原生 ESM，便于 Node 单测直接导入）。
 * 统一装配：黑曜材质样式、偏好同步、三源光学遥测、棱镜模型矩阵、动态光学引擎、丝滑光标、像素伴侣与 Prism Dock。
 */
import { createPrefsController } from './prefs.js'
import { mountTelemetryUi } from './telemetry-ui.js'
import { mountHomeStudio } from './home-studio.js'
import { mountContextVial } from './context-vial.js'
import { mountModelPicker } from './model-picker.js'
import { mountPrismRim } from './prism-rim.js'
import { mountConvAura } from './conv-aura.js'
import { mountSmoothCaret } from './smooth-caret.js'
import { mountMascot } from './mascot.js'
import { mountUiMotion } from './ui-motion.js'
import { mountPrismDock } from './prism-dock.js'

/** 安全调用模块挂载，防止单个可选子模块异常影响宿主页面。 */
function safeMount(fn) {
  try {
    return fn()
  } catch (err) {
    try { console?.warn?.('[dsh-obsidian-prism] 模块挂载失败:', err) } catch { /* 忽略 */ }
    return null
  }
}

/**
 * 创建独立的客户端生命周期实例。
 * @param {{cssText?: string}} [bundleAssets] 构建脚本内联注入的样式文本；测试环境可手动传入。
 * @returns {{apply: Function, mount: Function, dispose: Function}}
 */
export function createClient(bundleAssets = {}) {
  const ROOT_ATTR = 'data-dsh-obsidian-prism'
  const STYLE_ID = 'dsh-obsidian-prism-core-css'
  let cleanup = null

  function dispose() {
    cleanup?.()
  }

  /**
   * 将黑曜棱镜全套能力挂载到目标文档。
   * @param {object} ctx Cordis 客户端上下文。
   * @param {Document} doc 浏览器文档对象（测试中可替换）。
   * @param {{fetchImpl?: Function, storage?: Storage, cssText?: string}} [runtimeOpts]
   * @returns {Function} 本次挂载的清理函数。
   */
  function mount(ctx, doc, runtimeOpts = {}) {
    if (cleanup) return cleanup
    const body = doc.body
    const previous = body.getAttribute(ROOT_ATTR)
    body.setAttribute(ROOT_ATTR, '1')

    const style = doc.createElement('style')
    style.id = STYLE_ID
    style.textContent = runtimeOpts.cssText ?? bundleAssets.cssText ?? ''
    doc.head.appendChild(style)

    const prefsCtrl = createPrefsController(doc, {
      ctx,
      fetchImpl: runtimeOpts.fetchImpl,
      storage: runtimeOpts.storage,
    })

    const hasRichDom = typeof body.appendChild === 'function'
    const telemetryCtrl = hasRichDom
      ? safeMount(() => mountTelemetryUi(doc, prefsCtrl, { fetchImpl: runtimeOpts.fetchImpl }))
      : null
    const convAuraCtrl = hasRichDom
      ? safeMount(() => mountConvAura(doc, prefsCtrl))
      : null
    let dockCtrl = null
    const homeStudioCtrl = hasRichDom
      ? safeMount(() => mountHomeStudio(doc, prefsCtrl, telemetryCtrl, {
          fetchImpl: runtimeOpts.fetchImpl,
          storage: runtimeOpts.storage,
          auraCtrl: convAuraCtrl,
          onOpenDock: (tab) => dockCtrl?.open(tab),
        }))
      : null
    const contextVialCtrl = hasRichDom
      ? safeMount(() => mountContextVial(doc, prefsCtrl, telemetryCtrl))
      : null
    const modelPickerCtrl = hasRichDom
      ? safeMount(() => mountModelPicker(doc, prefsCtrl, telemetryCtrl, {
          fetchImpl: runtimeOpts.fetchImpl,
          onOpenDock: () => dockCtrl?.open?.(),
        }))
      : null
    const prismRimCtrl = hasRichDom
      ? safeMount(() => mountPrismRim(doc, prefsCtrl))
      : null
    const smoothCaretCtrl = hasRichDom
      ? safeMount(() => mountSmoothCaret(doc, prefsCtrl))
      : null
    const mascotCtrl = hasRichDom
      ? safeMount(() => mountMascot(doc, prefsCtrl, convAuraCtrl))
      : null
    const uiMotionCtrl = hasRichDom
      ? safeMount(() => mountUiMotion(doc, prefsCtrl))
      : null
    dockCtrl = hasRichDom
      ? safeMount(() => mountPrismDock(doc, prefsCtrl, telemetryCtrl, modelPickerCtrl, runtimeOpts.fetchImpl))
      : null

    prefsCtrl.hydrateFromHost().catch(() => {})

    const win = doc.defaultView || (typeof window !== 'undefined' ? window : null)
    const runtimeApi = {
      version: '1.0.0',
      prefs: prefsCtrl,
      telemetry: telemetryCtrl,
      homeStudio: homeStudioCtrl,
      modelPicker: modelPickerCtrl,
      dock: dockCtrl,
      dispose,
    }
    if (win) win.__dshObsidianPrism = runtimeApi

    const release = () => {
      if (cleanup !== release) return
      cleanup = null
      for (const ctrl of [dockCtrl, uiMotionCtrl, mascotCtrl, smoothCaretCtrl, convAuraCtrl, prismRimCtrl, modelPickerCtrl, contextVialCtrl, homeStudioCtrl, telemetryCtrl, prefsCtrl]) {
        try { ctrl?.dispose?.() } catch { /* 忽略 */ }
      }
      style.remove()
      if (win && win.__dshObsidianPrism === runtimeApi) {
        try { delete win.__dshObsidianPrism } catch { win.__dshObsidianPrism = undefined }
      }
      if (body.getAttribute(ROOT_ATTR) === '1') {
        if (previous === null) body.removeAttribute(ROOT_ATTR)
        else body.setAttribute(ROOT_ATTR, previous)
      }
    }

    cleanup = release
    ctx?.effect?.(() => release)
    return release
  }

  function apply(ctx) {
    return mount(ctx, document)
  }

  return { apply, mount, dispose }
}

export const { apply, mount, dispose } = createClient()
