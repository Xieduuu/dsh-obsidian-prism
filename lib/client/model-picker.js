/**
 * 黑曜棱镜模型选择器（极简三来源分组 + 官方正版矢量 Logo）与原版 22 粒子加速星场物理滑块。
 * - 分组标题不加图标，保持极简清爽
 * - 模型前采用官方正版 DeepSeek 鲸鱼 / Qwen / Kimi 几何徽标
 * - 滑块移植原版 effortSlider.js 算法：三锚点 RGB 连续颜色插值 + 22 颗黄金比例星尘（等级越高粒子越多、速度越快）+ rAF 匀变速物理追赶
 */

const MODELS_META_URL = '/dsh-obsidian-prism/models-meta'

const EFFORT_EN_LABELS = {
  off: 'Off',
  minimal: 'Minimal',
  low: 'Low',
  medium: 'Medium',
  high: 'High',
  xhigh: 'XHigh',
  max: 'Max',
}

const EFFORT_ZH_SHORT = {
  off: '关',
  minimal: '微',
  low: '低',
  medium: '中',
  high: '高',
  xhigh: '超高',
  max: '极高',
}

/** DeepSeek 官方原版 FishLogo 矢量路径（摘自宿主 @deepseek-ai/dsh-web-frontend）。 */
const OFFICIAL_DEEPSEEK_FISH_PATH = 'M22.9168 1.43018C22.6713 1.31018 22.5658 1.53918 22.4223 1.65519C22.3733 1.69269 22.3318 1.74169 22.2903 1.78669C21.9317 2.1697 21.5127 2.42121 20.9657 2.39121C20.1657 2.34621 19.4827 2.59771 18.8787 3.20973C18.7502 2.45521 18.3236 2.0047 17.6746 1.71569C17.3351 1.56568 16.9916 1.41518 16.7536 1.08867C16.5876 0.856163 16.5421 0.597155 16.4591 0.341647C16.4061 0.187643 16.3536 0.0301382 16.1761 0.00363739C15.9836 -0.0263635 15.9081 0.135141 15.8326 0.270145C15.5306 0.822162 15.4136 1.43018 15.4251 2.0462C15.4516 3.43174 16.0366 4.53527 17.1991 5.3203C17.3311 5.4103 17.3651 5.5003 17.3236 5.63181C17.2441 5.90231 17.1501 6.16482 17.0671 6.43533C17.0141 6.60784 16.9351 6.64584 16.7501 6.57033C16.1121 6.30383 15.5611 5.90931 15.074 5.4328C14.2475 4.63328 13.5 3.75075 12.568 3.05973C12.349 2.89822 12.13 2.74822 11.9034 2.60522C10.9524 1.68169 12.028 0.923165 12.277 0.833162C12.5375 0.739159 12.3675 0.41615 11.5259 0.42015C10.6844 0.42365 9.91439 0.705658 8.93286 1.08117C8.78935 1.13767 8.63835 1.17867 8.48384 1.21267C7.59332 1.04367 6.66829 1.00617 5.70226 1.11517C3.88321 1.31768 2.43016 2.1777 1.36213 3.64575C0.0790928 5.4103 -0.222916 7.41536 0.146595 9.50642C0.535106 11.7105 1.66014 13.535 3.38869 14.9616C5.18125 16.4406 7.24581 17.1657 9.60138 17.0266C11.0319 16.9441 12.6245 16.7526 14.421 15.2321C14.874 15.4576 15.3496 15.5476 16.1381 15.6151C16.7456 15.6716 17.3306 15.5851 17.7836 15.4911C18.4931 15.3411 18.4441 14.6841 18.1876 14.5636C16.1081 13.595 16.5646 13.9891 16.1496 13.67C17.2061 12.42 18.8202 10.1979 19.3182 7.17235C19.3672 6.83834 19.4297 6.36783 19.4222 6.09732C19.4182 5.93231 19.4562 5.86831 19.6447 5.84931C20.1657 5.78931 20.6712 5.64681 21.1357 5.3913C22.4833 4.65528 23.0268 3.44624 23.1548 1.9972C23.1738 1.77569 23.1508 1.54668 22.9168 1.43018ZM11.1749 14.4736C9.15936 12.889 8.18184 12.3675 7.77832 12.39C7.40081 12.4125 7.46881 12.8445 7.55182 13.126C7.63882 13.404 7.75182 13.5955 7.91033 13.8396C8.01983 14.0011 8.09533 14.2411 7.80083 14.4216C7.15181 14.8231 6.02327 14.2866 5.97027 14.2601C4.65673 13.4865 3.5587 12.4655 2.78467 11.069C2.03715 9.72493 1.60314 8.28289 1.53164 6.74384C1.51264 6.37233 1.62214 6.24082 1.99215 6.17332C2.47916 6.08332 2.98118 6.06432 3.46769 6.13582C5.52476 6.43633 7.27581 7.35586 8.74385 8.8129C9.58188 9.64243 10.2159 10.634 10.8689 11.6025C11.5634 12.631 12.3105 13.611 13.262 14.4146C13.598 14.6961 13.866 14.9101 14.1225 15.0681C13.349 15.1546 12.058 15.1731 11.1749 14.4746L11.1749 14.4736ZM12.141 8.25988C12.141 8.09488 12.273 7.96338 12.439 7.96338C12.4765 7.96338 12.5105 7.97088 12.541 7.98188C12.5825 7.99688 12.6205 8.01938 12.6505 8.05338C12.7035 8.10588 12.7335 8.18088 12.7335 8.25988C12.7335 8.42489 12.6015 8.55639 12.4355 8.55639C12.2695 8.55639 12.141 8.42489 12.141 8.25988ZM15.1415 9.79893C14.949 9.87793 14.7565 9.94544 14.5715 9.95294C14.2845 9.96794 13.9715 9.85143 13.8015 9.70893C13.5375 9.48742 13.3485 9.36342 13.2695 8.97691C13.2355 8.8119 13.2545 8.55639 13.2845 8.40989C13.3525 8.09438 13.277 7.89187 13.0545 7.70787C12.8735 7.55786 12.643 7.51636 12.39 7.51636C12.2955 7.51636 12.209 7.47486 12.1445 7.44136C12.039 7.38886 11.9519 7.25735 12.035 7.09585C12.0615 7.04335 12.19 6.91584 12.22 6.89334C12.5635 6.69784 12.9595 6.76184 13.326 6.90834C13.6655 7.04735 13.9225 7.30236 14.292 7.66287C14.6695 8.09838 14.7375 8.21838 14.9525 8.54539C15.1225 8.8009 15.277 9.06341 15.3831 9.36392C15.4471 9.55142 15.3641 9.70493 15.1415 9.79893Z'

/** Qwen 通义千问官方正版矢量路径（lobe-icons 标准版）。 */
const OFFICIAL_QWEN_PATH = 'M12.604 1.34c.393.69.784 1.382 1.174 2.075a.18.18 0 00.157.091h5.552c.174 0 .322.11.446.327l1.454 2.57c.19.337.24.478.024.837-.26.43-.513.864-.76 1.3l-.367.658c-.106.196-.223.28-.04.512l2.652 4.637c.172.301.111.494-.043.77-.437.785-.882 1.564-1.335 2.34-.159.272-.352.375-.68.37-.777-.016-1.552-.01-2.327.016a.099.099 0 00-.081.05 575.097 575.097 0 01-2.705 4.74c-.169.293-.38.363-.725.364-.997.003-2.002.004-3.017.002a.537.537 0 01-.465-.271l-1.335-2.323a.09.09 0 00-.083-.049H4.982c-.285.03-.553-.001-.805-.092l-1.603-2.77a.543.543 0 01-.002-.54l1.207-2.12a.198.198 0 000-.197 550.951 550.951 0 01-1.875-3.272l-.79-1.395c-.16-.31-.173-.496.095-.965.465-.813.927-1.625 1.387-2.436.132-.234.304-.334.584-.335a338.3 338.3 0 012.589-.001.124.124 0 00.107-.063l2.806-4.895a.488.488 0 01.422-.246c.524-.001 1.053 0 1.583-.006L11.704 1c.341-.003.724.032.9.34zm-3.432.403a.06.06 0 00-.052.03L6.254 6.788a.157.157 0 01-.135.078H3.253c-.056 0-.07.025-.041.074l5.81 10.156c.025.042.013.062-.034.063l-2.795.015a.218.218 0 00-.2.116l-1.32 2.31c-.044.078-.021.118.068.118l5.716.008c.046 0 .08.02.104.061l1.403 2.454c.046.081.092.082.139 0l5.006-8.76.783-1.382a.055.055 0 01.096 0l1.424 2.53a.122.122 0 00.107.062l2.763-.02a.04.04 0 00.035-.02.041.041 0 000-.04l-2.9-5.086a.108.108 0 010-.113l.293-.507 1.12-1.977c.024-.041.012-.062-.035-.062H9.2c-.059 0-.073-.026-.043-.077l1.434-2.505a.107.107 0 000-.114L9.225 1.774a.06.06 0 00-.053-.031zm6.29 8.02c.046 0 .058.02.034.06l-.832 1.465-2.613 4.585a.056.056 0 01-.05.029.058.058 0 01-.05-.029L8.498 9.841c-.02-.034-.01-.052.028-.054l.216-.012 6.722-.012z'

/** 原版 effortSlider.js 的 22 颗黄金比例星尘粒子元数据。 */
const STAR_PARTICLES = (() => {
  const count = 22
  const phi = 0.6180339887498949
  const hash = (idx, seed) => ((((idx + 1) * seed * 2654435761) % 4294967296) >>> 8) % 1000 / 1000
  const items = []
  const order = []
  for (let i = 0; i < count; i += 1) {
    items.push({
      id: i,
      y: 0,
      phase: ((i + 1) * phi) % 1,
      brightness: Number((0.5 + 0.5 * hash(i, 61)).toFixed(3)),
      jitter: 1 - 0.08 + 0.16 * hash(i, 29),
      phaseOffset: hash(i, 53) * 0.03,
    })
    order.push(i)
  }
  order.sort((a, b) => items[a].phase - items[b].phase)
  const slots = [10, 21, 1, 8, 19, 6, 17, 4, 15, 2, 13, 20, 0, 11, 18, 9, 16, 7, 14, 5, 12, 3]
  for (let r = 0; r < count; r += 1) {
    items[order[r]].y = Number((8 + (slots[r] / (count - 1)) * 84).toFixed(2))
  }
  return Object.freeze(items)
})()

const clamp01 = (v) => (!Number.isFinite(v) || v <= 0 ? 0 : v >= 1 ? 1 : v)

function parseHexRgb(hex) {
  const n = parseInt(String(hex || '').replace(/^#/, ''), 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}

/** 连续线性插值两个 Hex 颜色（移植自原版 Ih 函数）。 */
export function lerpHex(hexA, hexB, t) {
  const k = clamp01(t)
  const a = parseHexRgb(hexA)
  const b = parseHexRgb(hexB)
  const ch = (i) => Math.round(a[i] + (b[i] - a[i]) * k)
  return '#' + ((1 << 24) | (ch(0) << 16) | (ch(1) << 8) | ch(2)).toString(16).slice(1)
}

/**
 * 计算原版星场滑块在进度 p (0..1) 下的连续梯度色、能量、可见星尘数与飞行速度。
 * 思考程度越高：颜色从 #4d93f8 -> #9333ea -> #4c1d95 自然拉幕演变，星尘数量越多，飞行与扫光速度越快。
 */
export function computeStarfieldParams(p, energyStart = 0) {
  const pos = clamp01(p)
  const start = clamp01(energyStart)
  const mid = (start + 1) / 2
  const energy = pos <= start || start >= 1 ? 0 : clamp01((pos - start) / (1 - start))

  // 末端色实时连续插值（与原版 bf 函数一致）
  let endColor
  if (pos <= start + 1e-6) {
    endColor = '#4d93f8'
  } else if (pos <= mid + 1e-6) {
    endColor = lerpHex('#4d93f8', '#9333ea', (pos - start) / Math.max(1e-6, mid - start))
  } else {
    endColor = lerpHex('#9333ea', '#4c1d95', (pos - mid) / Math.max(1e-6, 1 - mid))
  }

  // 多段连续渐变背景（与原版 Yl 函数一致，零跳变）
  let fillBg
  if (pos <= 0.001 && start > 0) {
    fillBg = 'linear-gradient(90deg, #334155 0%, #475569 100%)'
  } else if (pos <= start + 1e-6) {
    fillBg = '#4d93f8'
  } else {
    const sb = start > 0 ? Math.round((start / pos) * 100) : 0
    const prefix = `linear-gradient(90deg, #4d93f8 0%,${sb > 0 ? ` #4d93f8 ${sb}%,` : ''}`
    fillBg = pos <= mid + 1e-6
      ? `${prefix} ${endColor} 100%)`
      : `${prefix} #9333ea ${Math.round((mid / pos) * 100)}%, ${endColor} 100%)`
  }

  // 速度倍率与周期：越高思考程度速度越快（0.35x -> 2.0x）
  const speed = Math.min(2.0, Math.max(0.35, 2.0 * energy))
  const baseDurationSec = (1.5 * 2.0) / speed   // Low ~7.5s -> Med ~3.0s -> High ~2.0s -> Max ~1.5s
  const sweepDurationSec = 4.2 - 2.6 * energy   // Low ~3.8s -> Max ~1.6s
  const visibleStars = Math.round(energy * STAR_PARTICLES.length)
  const starsOpacity = energy <= 0 ? 0 : Number((0.6 + 0.4 * energy).toFixed(3))
  const labelColor = energy <= 0 ? '#94a3b8' : lerpHex('#4d93f8', '#a78bfa', energy)

  return {
    energy,
    fillBg,
    endColor,
    speed,
    baseDurationSec,
    sweepDurationSec,
    visibleStars,
    starsOpacity,
    labelColor,
  }
}

/** 将上下文窗口整数格式化为紧凑标签（如 1M / 128K）。 */
export function formatContextWindow(tokens) {
  const n = Number(tokens)
  if (!Number.isFinite(n) || n <= 0) return ''
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(n % 1_000_000 === 0 ? 0 : 1)}M`
  if (n >= 1_000) return `${Math.round(n / 1_000)}K`
  return String(n)
}

/** 根据 Provider ID 及后端 baseURL 映射匹配对应的实时余额显示。 */
export function matchProviderBalance(providerId, telemetrySnap) {
  if (!telemetrySnap?.sources) return ''
  const id = String(providerId || '').toLowerCase()
  const mapped = telemetrySnap?.providerSources?.[id] || ''
  const { deepseek, aliyun, kimi } = telemetrySnap.sources
  if ((mapped === 'aliyun' || id.includes('qwen') || id.includes('aliyun') || id.includes('dashscope')) && aliyun?.total) return `¥${aliyun.total}`
  if ((mapped === 'kimi' || id.includes('moonshot') || id.includes('kimi')) && kimi?.total) return `¥${kimi.total}`
  if ((mapped === 'deepseek' || id.includes('deepseek')) && deepseek?.total) return `¥${deepseek.total}`
  return ''
}

/** 将 Provider ID（优先结合后端 baseURL 来源映射）归类到规范的分组元数据。 */
export function classifyProviderGroup(providerId, telemetrySnap = null) {
  const id = String(providerId || '').toLowerCase()
  const mapped = telemetrySnap?.providerSources?.[id] || ''
  if (mapped === 'aliyun' || id.includes('qwen') || id.includes('aliyun') || id.includes('dashscope')) {
    return { key: 'aliyun', label: '阿里云 · 千问', order: 2 }
  }
  if (mapped === 'kimi' || id.includes('moonshot') || id.includes('kimi')) {
    return { key: 'kimi', label: 'Kimi (Moonshot)', order: 3 }
  }
  if (mapped === 'deepseek' || id.includes('deepseek')) {
    return { key: 'deepseek', label: 'DeepSeek 官方', order: 1 }
  }
  return { key: id || 'other', label: providerId || '其他模型源', order: 9 }
}

/** 将平铺模型列表按来源分组并排序。 */
export function groupModelsBySource(models, telemetrySnap) {
  const map = new Map()
  for (const m of models) {
    const meta = classifyProviderGroup(m.providerId, telemetrySnap)
    if (!map.has(meta.key)) {
      map.set(meta.key, {
        ...meta,
        balance: matchProviderBalance(m.providerId, telemetrySnap),
        models: [],
      })
    }
    const g = map.get(meta.key)
    if (!g.balance) g.balance = matchProviderBalance(m.providerId, telemetrySnap)
    g.models.push(m)
  }
  return [...map.values()].sort((a, b) => a.order - b.order)
}

/** 将宿主思考深度文本归一化为标准档位键。 */
export function normalizeEffortKey(text) {
  const s = String(text || '').trim().toLowerCase()
  if (!s) return ''
  if (s === 'off' || s === 'none' || s.includes('关闭') || s === '关') return 'off'
  if (s.includes('minimal') || s.includes('极低')) return 'minimal'
  if (s === 'low' || s === '低') return 'low'
  if (s === 'medium' || s === 'med' || s === '中') return 'medium'
  if (s.includes('xhigh') || s.includes('extra') || s.includes('超高')) return 'xhigh'
  if (s === 'max' || s.includes('最大') || s.includes('极高')) return 'max'
  if (s === 'high' || s === '高') return 'high'
  return s
}

/** 根据模型品牌返回官方正版矢量 Logo SVG。 */
export function resolveVendorLogoSvg(modelIdOrName, providerId = '') {
  const m = String(modelIdOrName || '').toLowerCase()
  const p = String(providerId || '').toLowerCase()

  // 1. DeepSeek 官方正版鲸鱼 FishLogo
  if (m.includes('deepseek') || (!m && p.includes('deepseek'))) {
    return `<svg width="17" height="13" viewBox="0 0 23.16 17.04" fill="none" aria-hidden="true">
      <path d="${OFFICIAL_DEEPSEEK_FISH_PATH}" fill="#4D6BFE"/>
    </svg>`
  }

  // 2. Kimi 官方极简几何 K 标（锐利几何笔画 + 标志性青蓝圆点）
  if (m.includes('kimi') || m.includes('moonshot') || (!m && (p.includes('kimi') || p.includes('moonshot')))) {
    return `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 4.2h3.1v15.6H5V4.2Zm4.6 7.5 6.4-7.5h3.8l-6.6 7.4 7 8.2h-3.9l-6.7-8.1Z" fill="#E2E8F0"/>
      <circle cx="18.2" cy="5.4" r="2.1" fill="#38BDF8"/>
    </svg>`
  }

  // 3. 通义千问 Qwen 官方正版矢量标
  if (m.includes('qwen') || m.includes('qwq')) {
    return `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="${OFFICIAL_QWEN_PATH}" fill="#7C5CFF" fill-rule="nonzero"/>
    </svg>`
  }

  // 4. Claude 官方星爆标
  if (m.includes('claude')) {
    return `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 2.5v19M2.5 12h19M5.2 5.2l13.6 13.6M18.8 5.2L5.2 18.8M8.3 3.3l7.4 17.4M20.7 8.3L3.3 15.7" stroke="#D97757" stroke-width="1.8" stroke-linecap="round"/>
    </svg>`
  }

  // 5. Gemini 弧星标
  if (m.includes('gemini')) {
    return `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 2c.7 5.5 4.5 9.3 10 10-5.5.7-9.3 4.5-10 10-.7-5.5-4.5-9.3-10-10 5.5-.7 9.3-4.5 10-10Z" fill="#60A5FA"/>
    </svg>`
  }

  // 6. OpenAI / GPT
  if (m.includes('gpt') || m.includes('codex') || /\bo[134]\b/.test(m)) {
    return `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="8.2" stroke="#10B981" stroke-width="1.8"/>
      <path d="M12 5.5l5.6 3.2v6.5L12 18.5l-5.6-3.3V8.7L12 5.5Z" stroke="#34D399" stroke-width="1.5"/>
    </svg>`
  }

  return `<svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M8 1.5L9.7 6.3L14.5 8L9.7 9.7L8 14.5L6.3 9.7L1.5 8L6.3 6.3L8 1.5Z" fill="#60A5FA"/>
  </svg>`
}

function findHostModelTrigger(doc) {
  return doc.querySelector?.('[data-composer-card] button[aria-haspopup="menu"]:has([data-provider-id][data-model-id])')
    || doc.querySelector?.('[data-composer-card] button[aria-haspopup="menu"]')
}

function readCurrentHostSelection(doc) {
  const trigger = findHostModelTrigger(doc)
  const labelNode = trigger?.querySelector?.('[data-provider-id][data-model-id]')
    || doc.querySelector?.('[data-provider-id][data-model-id]')
  const providerId = labelNode?.getAttribute?.('data-provider-id') || ''
  const modelId = labelNode?.getAttribute?.('data-model-id') || ''
  const modelName = (labelNode?.textContent || '').trim() || modelId
  let effortKey = ''
  const title = trigger?.getAttribute?.('title') || ''
  const m = title.split('·')
  if (m.length >= 2) effortKey = normalizeEffortKey(m[m.length - 1])
  if (!effortKey && trigger) {
    const raw = (trigger.textContent || '').replace(modelName, '').trim()
    effortKey = normalizeEffortKey(raw)
  }
  return { trigger, providerId, modelId, modelName, effortKey }
}

function waitFor(finder, timeoutMs = 450) {
  return new Promise((resolve) => {
    const first = finder()
    if (first) return resolve(first)
    const start = Date.now()
    const timer = setInterval(() => {
      const hit = finder()
      if (hit || Date.now() - start >= timeoutMs) {
        clearInterval(timer)
        resolve(hit || null)
      }
    }, 20)
  })
}

/**
 * 挂载三来源分组模型下拉面板与原版 22 粒子物理加速星场滑块。
 * @param {Document} doc 文档对象。
 * @param {object} prefsCtrl 偏好控制器。
 * @param {object} telemetryCtrl 遥测控制器。
 * @param {{fetchImpl?: Function, onOpenDock?: Function}} [options]
 */
export function mountModelPicker(doc, prefsCtrl, telemetryCtrl, options = {}) {
  const fetchImpl = options.fetchImpl ?? (typeof fetch === 'function' ? fetch : null)
  const win = doc.defaultView || (typeof window !== 'undefined' ? window : null)

  let metaModels = []
  let hostModels = []
  let hostEfforts = []
  let activeEffortKey = ''
  let isOpen = false
  let isSyncing = false
  let isProxying = false
  let sliderRafId = 0
  let disposed = false

  const popover = doc.createElement('section')
  popover.id = 'op-model-popover'
  popover.setAttribute('data-open', '0')
  popover.setAttribute('aria-hidden', 'true')
  popover.setAttribute('role', 'dialog')
  popover.setAttribute('aria-label', '黑曜棱镜模型与推理等级')
  doc.body.appendChild(popover)

  function stopSliderAnim() {
    if (sliderRafId && typeof win?.cancelAnimationFrame === 'function') {
      win.cancelAnimationFrame(sliderRafId)
    }
    sliderRafId = 0
  }

  function el(tag, cls, text) {
    const node = doc.createElement(tag)
    if (cls) node.className = cls
    if (text !== undefined) node.textContent = text
    return node
  }

  function positionPopover(trigger) {
    const rect = trigger?.getBoundingClientRect?.()
    const vw = win?.innerWidth || 1280
    const vh = win?.innerHeight || 800
    const popW = 368
    if (!rect || rect.width === 0) {
      popover.style.left = `${Math.max(12, Math.round((vw - popW) / 2))}px`
      popover.style.bottom = '86px'
      popover.style.top = 'auto'
      return
    }
    const left = Math.max(12, Math.min(vw - popW - 12, Math.round(rect.right - popW)))
    const bottom = Math.max(16, Math.round(vh - rect.top + 10))
    popover.style.left = `${left}px`
    popover.style.bottom = `${bottom}px`
    popover.style.top = 'auto'
  }

  async function loadMetaFromHostApi() {
    if (!fetchImpl) return
    try {
      const res = await fetchImpl(MODELS_META_URL, { cache: 'no-store' })
      if (!res?.ok) return
      const json = await res.json()
      if (json?.ok && Array.isArray(json.providers)) {
        const flat = []
        for (const group of json.providers) {
          for (const m of group.models || []) {
            flat.push({
              providerId: group.id,
              modelId: m.id,
              name: m.name || m.id,
              contextWindow: m.contextWindow,
              input: m.input || ['text'],
              reasoningEfforts: Array.isArray(m.reasoningEfforts) ? m.reasoningEfforts : [],
            })
          }
        }
        metaModels = flat
        if (isOpen) render()
      }
    } catch { /* 静默 */ }
  }

  async function withSilentHostMenu(task) {
    const trigger = findHostModelTrigger(doc)
    if (!trigger || isProxying) return false
    isProxying = true
    doc.body.setAttribute('data-op-proxy-menu', '1')
    try {
      if (trigger.getAttribute?.('aria-expanded') === 'true') {
        trigger.click()
        await new Promise((r) => setTimeout(r, 30))
      }
      trigger.click()
      const menuId = trigger.getAttribute?.('aria-controls')
      const menu = await waitFor(() => (
        (menuId ? doc.getElementById?.(menuId) : null)
        || doc.querySelector?.('[id$="-menu"]')
      ), 400)
      if (!menu) return false
      await task({ menu, trigger })
      return true
    } finally {
      if (trigger.getAttribute?.('aria-expanded') === 'true') trigger.click()
      setTimeout(() => {
        doc.body.removeAttribute('data-op-proxy-menu')
        isProxying = false
      }, 30)
    }
  }

  async function syncFromHostMenu() {
    if (isSyncing) return
    isSyncing = true
    if (isOpen) render()
    try {
      await withSilentHostMenu(async ({ menu, trigger }) => {
        const rootItems = [...(menu.querySelectorAll?.('[role="menuitem"]') || [])]
        if (rootItems[0]) {
          rootItems[0].click()
          await waitFor(() => menu.querySelector?.('[role="menuitemradio"] [data-provider-id]'), 350)
          const radios = [...(menu.querySelectorAll?.('[role="menuitemradio"]') || [])]
          const found = []
          for (const r of radios) {
            const span = r.querySelector?.('[data-provider-id][data-model-id]')
            if (!span) continue
            found.push({
              providerId: span.getAttribute('data-provider-id') || '',
              modelId: span.getAttribute('data-model-id') || '',
              name: (span.textContent || '').trim(),
              selected: r.getAttribute('aria-checked') === 'true',
            })
          }
          if (found.length > 0) hostModels = found
        }
        trigger.click()
        await new Promise((r) => setTimeout(r, 25))
        trigger.click()
        const menuId = trigger.getAttribute?.('aria-controls')
        const menu2 = await waitFor(() => (
          (menuId ? doc.getElementById?.(menuId) : null) || doc.querySelector?.('[id$="-menu"]')
        ), 350)
        const root2 = [...(menu2?.querySelectorAll?.('[role="menuitem"]') || [])]
        if (root2.length >= 2) {
          root2[1].click()
          await waitFor(() => menu2.querySelector?.('[role="menuitemradio"]'), 350)
          const effRadios = [...(menu2.querySelectorAll?.('[role="menuitemradio"]') || [])]
          const effs = []
          for (const er of effRadios) {
            const label = (er.textContent || '').trim()
            const key = normalizeEffortKey(label)
            if (key) {
              effs.push({ key, label })
              if (er.getAttribute('aria-checked') === 'true') activeEffortKey = key
            }
          }
          if (effs.length > 0) hostEfforts = effs
        }
      })
    } catch { /* 静默回退 */ }
    finally {
      isSyncing = false
      if (isOpen) render()
    }
  }

  async function selectHostModel(providerId, modelId) {
    const ok = await withSilentHostMenu(async ({ menu }) => {
      const rootItems = [...(menu.querySelectorAll?.('[role="menuitem"]') || [])]
      if (rootItems[0] && !menu.querySelector?.('[role="menuitemradio"]')) {
        rootItems[0].click()
        await waitFor(() => menu.querySelector?.('[role="menuitemradio"] [data-provider-id]'), 400)
      }
      const radios = [...(menu.querySelectorAll?.('[role="menuitemradio"]') || [])]
      const target = radios.find((r) => {
        const sp = r.querySelector?.('[data-provider-id][data-model-id]')
        return sp && sp.getAttribute('data-provider-id') === providerId && sp.getAttribute('data-model-id') === modelId
      })
      if (target) target.click()
    })
    if (ok) {
      setTimeout(() => {
        hostEfforts = []
        activeEffortKey = ''
        if (isOpen) syncFromHostMenu()
      }, 120)
    }
  }

  async function selectHostEffort(effortKey, effortLabel) {
    activeEffortKey = effortKey
    await withSilentHostMenu(async ({ menu }) => {
      const rootItems = [...(menu.querySelectorAll?.('[role="menuitem"]') || [])]
      if (rootItems.length >= 2) {
        rootItems[1].click()
        await waitFor(() => menu.querySelector?.('[role="menuitemradio"]'), 400)
      }
      const radios = [...(menu.querySelectorAll?.('[role="menuitemradio"]') || [])]
      const target = radios.find((r) => {
        const txt = (r.textContent || '').trim()
        return normalizeEffortKey(txt) === effortKey || (effortLabel && txt.toLowerCase() === effortLabel.toLowerCase())
      })
      if (target) target.click()
    })
  }

  function buildUnifiedModels(current) {
    const metaMap = new Map(metaModels.map((m) => [`${m.providerId}::${m.modelId}`, m]))
    const list = []
    const seen = new Set()

    for (const hm of hostModels) {
      const k = `${hm.providerId}::${hm.modelId}`
      if (seen.has(k)) continue
      seen.add(k)
      const meta = metaMap.get(k)
      list.push({
        providerId: hm.providerId,
        modelId: hm.modelId,
        name: hm.name || meta?.name || hm.modelId,
        contextWindow: meta?.contextWindow ?? null,
        reasoningEfforts: meta?.reasoningEfforts || [],
      })
    }
    for (const mm of metaModels) {
      const k = `${mm.providerId}::${mm.modelId}`
      if (seen.has(k)) continue
      seen.add(k)
      list.push(mm)
    }
    if (list.length === 0 && current.modelId) {
      list.push({
        providerId: current.providerId || 'deepseek-official',
        modelId: current.modelId,
        name: current.modelName || current.modelId,
        contextWindow: null,
        reasoningEfforts: ['off', 'low', 'high', 'max'],
      })
    }
    return list
  }

  function buildEffortChoices(models, current) {
    if (hostEfforts.length > 0) return hostEfforts
    const curMeta = models.find((m) => m.modelId === current.modelId && (!current.providerId || m.providerId === current.providerId))
    const keys = curMeta?.reasoningEfforts?.length ? curMeta.reasoningEfforts : ['off', 'low', 'medium', 'high', 'max']
    return keys.map((k) => ({ key: k, label: EFFORT_EN_LABELS[k] || k }))
  }

  function render() {
    if (disposed || !isOpen) return
    stopSliderAnim()

    const current = readCurrentHostSelection(doc)
    const telSnap = telemetryCtrl?.getSnapshot?.() || null
    const models = buildUnifiedModels(current)
    const groups = groupModelsBySource(models, telSnap)
    const efforts = buildEffortChoices(models, current)
    const curEffort = activeEffortKey || current.effortKey || efforts[0]?.key || 'off'
    const hasOffFirst = efforts.length > 1 && efforts[0]?.key === 'off'
    const energyStart = hasOffFirst ? 1 / (efforts.length - 1) : 0
    const idxNow = Math.max(0, efforts.findIndex((e) => e.key === curEffort))
    const initStar = computeStarfieldParams(efforts.length > 1 ? idxNow / (efforts.length - 1) : 0, energyStart)

    popover.replaceChildren()

    // 1. 顶部栏
    const head = el('div', 'op-mp-head')
    head.appendChild(el('span', 'op-mp-title', '模型'))
    const refreshBtn = el('button', 'op-mp-refresh')
    refreshBtn.type = 'button'
    refreshBtn.setAttribute('title', '同步宿主模型与余额')
    if (isSyncing) refreshBtn.setAttribute('data-spin', '1')
    refreshBtn.innerHTML = '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M13.5 8a5.5 5.5 0 1 1-1.4-3.7"/><path d="M13.5 2.5v2.8h-2.8"/></svg>'
    refreshBtn.addEventListener('click', (ev) => {
      ev.stopPropagation()
      telemetryCtrl?.refresh?.(true)
      syncFromHostMenu()
    })
    head.appendChild(refreshBtn)
    popover.appendChild(head)

    // 2. 三来源分组模型列表（分组头纯文字 + 余额，无冗余图标）
    const listEl = el('div', 'op-mp-list')
    for (const group of groups) {
      const grpEl = el('div', 'op-mp-group')
      const gHead = el('div', 'op-mp-group-head')
      gHead.appendChild(el('span', '', group.label))
      if (group.balance) gHead.appendChild(el('span', 'op-mp-group-bal', group.balance))
      grpEl.appendChild(gHead)

      for (const m of group.models) {
        const isActive = m.modelId === current.modelId && (!current.providerId || m.providerId === current.providerId)
        const row = el('button', 'op-mp-row')
        row.type = 'button'
        if (isActive) row.setAttribute('data-active', '1')

        const left = el('span', 'op-mp-row-left')
        const glyph = el('span', 'op-mp-glyph')
        glyph.innerHTML = resolveVendorLogoSvg(`${m.modelId} ${m.name}`, m.providerId)
        left.appendChild(glyph)
        left.appendChild(el('span', 'op-mp-name', m.name))

        if (isActive && curEffort) {
          const badge = el('span', 'op-mp-effort-badge', EFFORT_ZH_SHORT[curEffort] || curEffort)
          badge.style.color = initStar.labelColor
          left.appendChild(badge)
        }
        const ctxStr = formatContextWindow(m.contextWindow)
        if (ctxStr) left.appendChild(el('span', 'op-mp-meta-pill', ctxStr))
        row.appendChild(left)

        const check = el('span', 'op-mp-check')
        if (isActive) {
          check.innerHTML = '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3.2 8.4L6.4 11.6L12.8 4.8"/></svg>'
        }
        row.appendChild(check)

        row.addEventListener('click', () => {
          if (!isActive) selectHostModel(m.providerId, m.modelId)
          close()
        })
        grpEl.appendChild(row)
      }
      listEl.appendChild(grpEl)
    }
    popover.appendChild(listEl)

    // 3. 原版 22 粒子物理加速星场「推理等级」滑块
    const effSec = el('div', 'op-mp-effort-sec')
    const effHead = el('div', 'op-mp-effort-head')
    effHead.appendChild(el('span', 'op-mp-effort-title', '推理等级'))
    const valEl = el('span', 'op-mp-effort-val', EFFORT_EN_LABELS[efforts[idxNow]?.key] || efforts[idxNow]?.label || 'Off')
    valEl.style.color = initStar.labelColor
    effHead.appendChild(valEl)
    effSec.appendChild(effHead)

    if (efforts.length >= 2) {
      const slider = el('div', 'op-star-slider')
      slider.setAttribute('role', 'slider')
      slider.setAttribute('aria-label', '推理等级')
      slider.setAttribute('aria-valuemin', '0')
      slider.setAttribute('aria-valuemax', String(efforts.length - 1))
      slider.setAttribute('aria-valuenow', String(idxNow))

      const fill = el('div', 'op-star-fill')
      fill.appendChild(el('div', 'op-star-sweep'))

      // 创建 22 颗独立黄金分割星尘粒子
      const starsWrap = el('div', 'op-star-particles')
      const starEls = []
      for (const meta of STAR_PARTICLES) {
        const sp = el('span', 'op-star-p')
        sp.style.top = `${meta.y}%`
        sp.style.display = 'none'
        const dot = el('span', 'op-star-p-dot')
        dot.style.setProperty('--op-b', String(meta.brightness))
        sp.appendChild(dot)
        starsWrap.appendChild(sp)
        starEls.push({ el: sp, meta })
      }

      const dotsWrap = el('div', 'op-star-dots')
      const dotEls = []
      const thumb = el('div', 'op-star-thumb')

      const fillExpr = (ratio) => `calc(14px + (100% - 28px) * ${clamp01(ratio).toFixed(4)})`

      for (let i = 0; i < efforts.length; i += 1) {
        const dot = el('span', 'op-star-dot')
        dot.style.left = fillExpr(i / (efforts.length - 1))
        dotsWrap.appendChild(dot)
        dotEls.push(dot)
      }

      slider.appendChild(fill)
      slider.appendChild(starsWrap)
      slider.appendChild(dotsWrap)
      slider.appendChild(thumb)

      const maxIdx = efforts.length - 1
      const phys = { x: idxNow / maxIdx, v: 0, target: idxNow / maxIdx }
      let currentIndex = idxNow
      let lastLevelKey = efforts[idxNow]?.key || 'off'
      let lastEnergyBucket = -1
      let lastTs = 0
      let burstTimer = null

      const paintFrame = (pos, snapIdx, triggerRise = false) => {
        const p = clamp01(pos)
        const fExpr = fillExpr(p)
        const sf = computeStarfieldParams(p, energyStart)
        const item = efforts[snapIdx] || efforts[0]
        const levelKey = item?.key || 'off'

        slider.style.setProperty('--op-fill', fExpr)
        slider.style.setProperty('--op-fill-bg', sf.fillBg)
        slider.style.setProperty('--op-energy', sf.energy.toFixed(3))
        slider.style.setProperty('--op-sweep-dur', `${sf.sweepDurationSec.toFixed(2)}s`)
        slider.style.setProperty('--op-stars-opacity', String(sf.starsOpacity))
        slider.setAttribute('aria-valuenow', String(snapIdx))

        // 更新 22 颗星尘显示数与飞行速度（思考等级越高，粒子越多、飞行越快）
        const eBucket = Math.round(sf.energy * 100)
        if (eBucket !== lastEnergyBucket) {
          lastEnergyBucket = eBucket
          for (let i = 0; i < starEls.length; i += 1) {
            const { el: sp, meta } = starEls[i]
            if (i < sf.visibleStars) {
              const dur = sf.baseDurationSec * meta.jitter
              const delay = -(((meta.phase + meta.phaseOffset) % 1) * dur)
              sp.style.display = ''
              sp.style.animationDuration = `${dur.toFixed(3)}s`
              sp.style.animationDelay = `${delay.toFixed(3)}s`
            } else {
              sp.style.display = 'none'
            }
          }
        }

        for (let i = 0; i < dotEls.length; i += 1) {
          const tickPos = i / maxIdx
          dotEls[i].setAttribute('data-reached', p + 0.001 >= tickPos ? '1' : '0')
        }

        valEl.style.color = sf.labelColor
        if (levelKey !== lastLevelKey) {
          lastLevelKey = levelKey
          valEl.textContent = EFFORT_EN_LABELS[levelKey] || item?.label || ''
          if (triggerRise) {
            valEl.removeAttribute('data-rise')
            void valEl.offsetWidth
            valEl.setAttribute('data-rise', '1')
          }
          const activeBadge = popover.querySelector?.('.op-mp-row[data-active="1"] .op-mp-effort-badge')
          if (activeBadge) {
            activeBadge.textContent = EFFORT_ZH_SHORT[levelKey] || levelKey
            activeBadge.style.color = sf.labelColor
          }
        }
      }

      const fireBurst = () => {
        if (burstTimer) clearTimeout(burstTimer)
        slider.removeAttribute('data-burst')
        void slider.offsetWidth
        slider.setAttribute('data-burst', '1')
        burstTimer = setTimeout(() => slider.removeAttribute('data-burst'), 360)
      }

      /** 移植自原版 Lm 的匀变速物理追赶循环（每帧同步更新位置、连续色带与星尘加速）。 */
      const stepPhysics = (ts) => {
        sliderRafId = 0
        if (disposed || !isOpen) return
        const dt = lastTs > 0 ? Math.min(0.05, Math.max(0.002, (ts - lastTs) / 1000)) : 1 / 60
        lastTs = ts

        const diff = phys.target - phys.x
        const dist = Math.abs(diff)
        const maxSpeed = 16
        const accel = 220
        const decel = 150

        if (dist <= 0.002 && Math.abs(phys.v) <= 0.04) {
          phys.x = phys.target
          phys.v = 0
          paintFrame(phys.x, currentIndex, true)
          return
        }

        const dir = diff >= 0 ? 1 : -1
        const braking = phys.v * dir >= 0 && (phys.v * phys.v) / (2 * decel) >= dist
        const a = braking ? -dir * decel : dir * accel
        const nv = Math.max(-maxSpeed, Math.min(maxSpeed, phys.v + a * dt))
        const nx = phys.x + nv * dt

        if ((phys.target - phys.x) * (phys.target - nx) <= 0) {
          phys.x = phys.target
          phys.v = 0
          paintFrame(phys.x, currentIndex, true)
          return
        }
        phys.x = clamp01(nx)
        phys.v = nv
        paintFrame(phys.x, Math.round(phys.x * maxIdx), true)

        if (typeof win?.requestAnimationFrame === 'function') {
          sliderRafId = win.requestAnimationFrame(stepPhysics)
        }
      }

      const animateToTarget = (targetIdx) => {
        currentIndex = targetIdx
        phys.target = targetIdx / maxIdx
        lastTs = 0
        stopSliderAnim()
        if (typeof win?.requestAnimationFrame === 'function') {
          sliderRafId = win.requestAnimationFrame(stepPhysics)
        } else {
          phys.x = phys.target
          paintFrame(phys.x, currentIndex, true)
        }
      }

      paintFrame(phys.x, idxNow, false)

      const ratioFromClientX = (clientX) => {
        const r = slider.getBoundingClientRect?.()
        if (!r || r.width <= 0) return phys.x
        return clamp01((clientX - r.left - 14) / Math.max(1, r.width - 28))
      }

      let movedDuringDrag = false
      let downX = 0

      slider.addEventListener('pointerdown', (ev) => {
        ev.preventDefault?.()
        stopSliderAnim()
        downX = ev.clientX
        movedDuringDrag = false
        slider.setAttribute('data-dragging', '1')
        slider.setPointerCapture?.(ev.pointerId)
        const ratio = ratioFromClientX(ev.clientX)
        const nearest = Math.round(ratio * maxIdx)
        // 如果直接远距离点轨道，稍后松手走丝滑匀变速追赶；若按下就开始拖，则实时跟手
        currentIndex = nearest
        if (Math.abs(ratio - phys.x) < 0.14) {
          phys.x = phys.target = ratio
          phys.v = 0
          paintFrame(ratio, nearest, true)
        }
      })

      slider.addEventListener('pointermove', (ev) => {
        if (slider.getAttribute('data-dragging') !== '1') return
        if (Math.abs(ev.clientX - downX) > 3) movedDuringDrag = true
        const ratio = ratioFromClientX(ev.clientX)
        const nearest = Math.round(ratio * maxIdx)
        currentIndex = nearest
        phys.x = phys.target = ratio
        phys.v = 0
        paintFrame(ratio, nearest, true)
      })

      const commitDrag = (ev) => {
        if (slider.getAttribute('data-dragging') !== '1') return
        slider.removeAttribute('data-dragging')
        slider.releasePointerCapture?.(ev.pointerId)
        if (!movedDuringDrag && Number.isFinite(ev.clientX)) {
          const ratio = ratioFromClientX(ev.clientX)
          currentIndex = Math.round(ratio * maxIdx)
        }
        animateToTarget(currentIndex)
        fireBurst()
        const chosen = efforts[currentIndex]
        if (chosen) selectHostEffort(chosen.key, chosen.label)
      }

      slider.addEventListener('pointerup', commitDrag)
      slider.addEventListener('pointercancel', commitDrag)

      effSec.appendChild(slider)
    } else {
      effSec.appendChild(el('div', 'op-mp-effort-empty', '当前模型为自适应推理，无需切换档位'))
    }
    popover.appendChild(effSec)

    // 4. 查看用量与余额
    const usageRow = el('button', 'op-mp-action-row')
    usageRow.type = 'button'
    const usageLeft = el('span', 'op-mp-action-left')
    usageLeft.innerHTML = '<svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"><path d="M2.5 11.5a5.5 5.5 0 1 1 11 0"/><path d="M8 8.5l2.6-2.6"/><circle cx="8" cy="11.5" r="1"/></svg><span>查看用量与余额</span>'
    usageRow.appendChild(usageLeft)
    usageRow.appendChild(el('span', '', '›'))
    usageRow.addEventListener('click', () => {
      close()
      telemetryCtrl?.open?.()
    })
    popover.appendChild(usageRow)

    // 5. 底部总览条
    const foot = el('div', 'op-mp-footer')
    const footInfo = el('div', 'op-mp-foot-info')
    const totalStr = telSnap?.summary?.totalCny ? `¥${telSnap.summary.totalCny}` : '¥—'
    const todayTok = telSnap?.usage?.today?.total || 0
    const tokLabel = todayTok >= 1_000_000
      ? `${(todayTok / 1_000_000).toFixed(2)}M`
      : todayTok >= 1_000 ? `${(todayTok / 1_000).toFixed(1)}K` : String(todayTok)
    footInfo.appendChild(el('div', 'op-mp-foot-title', `可用余额 ${totalStr}`))
    footInfo.appendChild(el('div', 'op-mp-foot-sub', `今日消耗 ${tokLabel} Token`))
    foot.appendChild(footInfo)

    const dockBtn = el('button', 'op-mp-foot-btn', '控制中心')
    dockBtn.type = 'button'
    dockBtn.addEventListener('click', () => {
      close()
      options.onOpenDock?.()
    })
    foot.appendChild(dockBtn)
    popover.appendChild(foot)
  }

  function setOpen(next) {
    isOpen = !!next
    popover.setAttribute('data-open', isOpen ? '1' : '0')
    popover.setAttribute('aria-hidden', isOpen ? 'false' : 'true')
    if (!isOpen) stopSliderAnim()
  }

  function open(anchorTrigger) {
    if (disposed || prefsCtrl.get().prismModelPicker === false) return
    const trigger = anchorTrigger || findHostModelTrigger(doc)
    positionPopover(trigger)
    setOpen(true)
    render()
    loadMetaFromHostApi()
    if (hostModels.length === 0 || hostEfforts.length === 0) {
      syncFromHostMenu()
    }
  }

  function close() {
    if (isOpen) setOpen(false)
  }

  function toggle(anchorTrigger) {
    if (!isOpen) open(anchorTrigger)
    else close()
  }

  const onDocClickCapture = (ev) => {
    if (disposed || isProxying || prefsCtrl.get().prismModelPicker === false) return
    const target = ev.target
    if (!target || typeof target.closest !== 'function') return
    const btn = target.closest('[data-composer-card] button[aria-haspopup="menu"]')
    if (!btn) return
    const isModelBtn = Boolean(btn.querySelector?.('[data-provider-id][data-model-id]'))
    if (!isModelBtn) return
    ev.preventDefault?.()
    ev.stopImmediatePropagation?.()
    toggle(btn)
  }

  const onDocPointerDown = (ev) => {
    if (!isOpen) return
    const trigger = findHostModelTrigger(doc)
    if (!popover.contains(ev.target) && !(trigger && trigger.contains?.(ev.target))) {
      close()
    }
  }

  const onKeyDown = (ev) => {
    if (ev.altKey && !ev.ctrlKey && !ev.metaKey && String(ev.key).toLowerCase() === 'm') {
      ev.preventDefault?.()
      toggle()
    } else if (ev.key === 'Escape' && isOpen) {
      close()
    }
  }

  doc.addEventListener?.('click', onDocClickCapture, true)
  doc.addEventListener?.('pointerdown', onDocPointerDown, true)
  doc.addEventListener?.('keydown', onKeyDown)

  const unsubTel = telemetryCtrl?.subscribe?.(() => {
    if (isOpen) render()
  })

  loadMetaFromHostApi()

  function dispose() {
    if (disposed) return
    disposed = true
    stopSliderAnim()
    unsubTel?.()
    doc.removeEventListener?.('click', onDocClickCapture, true)
    doc.removeEventListener?.('pointerdown', onDocPointerDown, true)
    doc.removeEventListener?.('keydown', onKeyDown)
    doc.body.removeAttribute('data-op-proxy-menu')
    popover.remove()
  }

  return { open, close, toggle, dispose }
}
