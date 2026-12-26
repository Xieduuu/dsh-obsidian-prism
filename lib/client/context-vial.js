/**
 * 输入框正下方三枚统计交互按钮（活动节奏 / 会话用量 / 上下文占比）统一绑定的
 * 「实体玻璃试管（Physical Water Vial）」悬停淡入淡出浮层。
 *
 * 视觉与物理引擎移植自原版 Obsidian Prism `vial-core.js`：
 * - 24 节点一维浅水波浪方程 + 阻尼摆倾角 + 上升气泡粒子池 + 顶部坠落液滴 + 湿润管壁反光
 * - 高清 DPR 2D Canvas 渲染：玻璃圆筒外壳、3D 透视椭圆弯月面、动态闪烁星尘、左侧弧面反光与右侧点亮刻度标尺
 * - 指针轻戳/划过试管实时激起波纹与晃动，悬停右侧「系统/消息/工具」图例同步在试管液柱中点亮分层环
 * - 三个按钮统一触发并居中停靠在整排统计条正上方，按钮间无缝滑动不断开；失焦/关闭严格 0fps 休眠
 */

const WAVE_NODES = 24
const FIXED_DT = 1 / 120
const MAX_FRAME_DT = 0.05
const CSS_W = 104
const CSS_H = 208
const TUBE_X = 34
const TUBE_OUT_R = 23
const TUBE_IN_R = 20.5
const RC_OUT = 21
const RC_IN = 18.8
const TOP_OUT = 10
const FLOOR_OUT = 198
const TOP_IN = 12.5
const FLOOR_IN = 195.5
const LIP_Y = TOP_IN + 6
const HEM_Y = FLOOR_IN - 20
const TOP_CH = LIP_Y + 6
const BOT_CH = HEM_Y + 12

const clamp = (v, lo, hi) => (v < lo ? lo : v > hi ? hi : v)

/** 查找输入框下方的宿主原生上下文百分比按钮（如 ◯ 4% / 15%）。 */
export function findHostContextButton(doc) {
  const btns = [...(doc.querySelectorAll?.('button[aria-haspopup="dialog"]') || [])]
  for (const btn of btns) {
    const txt = (btn.textContent || '').trim()
    if (/^\d{1,3}%$/.test(txt)) return btn
  }
  return null
}

/**
 * 查找输入框正下方全部三个交互按钮：
 * 1. `[data-composer-stat="activity"]`（如 `1 轮 26 步 · 182 tok/s`）
 * 2. `[data-composer-stat="usage"]`（如 `823K tok · 缓存命中 97%`）
 * 3. `◯ XX%` 上下文按钮
 */
export function findHostComposerStatButtons(doc) {
  const seen = new Set()
  const list = []
  const push = (el) => {
    if (!el || seen.has(el)) return
    seen.add(el)
    list.push(el)
  }

  for (const stat of ['activity', 'usage']) {
    const anchor = doc.querySelector?.(`[data-composer-stat="${stat}"]`)
    if (!anchor) continue
    const innerBtn = anchor.querySelector?.('button')
    push(innerBtn || anchor)
  }

  const ctxBtn = findHostContextButton(doc)
  if (ctxBtn) push(ctxBtn)
  return list
}

/** 从输入框下方原生状态栏提取实时百分比、缓存命中率、会话用量与活跃速度。 */
export function readComposerContextSnapshot(doc, telemetrySnap) {
  const btn = findHostContextButton(doc)
  const statButtons = findHostComposerStatButtons(doc)
  const pctMatch = (btn?.textContent || '').trim().match(/^(\d{1,3})%$/)
  const domPercent = pctMatch ? clamp(Number(pctMatch[1]), 0, 100) : null

  const activityText = (doc.querySelector?.('[data-composer-stat="activity"]')?.textContent || '').trim()
  const usageText = (doc.querySelector?.('[data-composer-stat="usage"]')?.textContent || '').trim()

  const cacheMatch = usageText.match(/(\d+(?:\.\d+)?%)/)
  const tokMatch = usageText.match(/([0-9.]+\s*[KMBkmb]?\s*tok)/i)

  const modelEl = doc.querySelector?.('[data-composer-card] [data-provider-id][data-model-id]')
    || doc.querySelector?.('[data-provider-id][data-model-id]')
  const modelName = (modelEl?.textContent || '').trim() || telemetrySnap?.context?.model || '当前模型'

  const apiCtx = telemetrySnap?.context || {}
  const contextWindow = Number(apiCtx.contextWindow) > 0 ? Number(apiCtx.contextWindow) : 1_000_000
  const percent = domPercent !== null ? domPercent : clamp(Number(apiCtx.percent) || 0, 0, 100)
  const usedTokens = domPercent !== null
    ? Math.round((domPercent / 100) * contextWindow)
    : (Number(apiCtx.usedTokens) > 0 ? Number(apiCtx.usedTokens) : 0)
  const streaming = Boolean(doc.querySelector?.('[data-streaming], [data-state="ongoing"]'))

  return {
    triggerBtn: btn,
    statButtons,
    percent,
    usedTokens,
    contextWindow,
    modelName,
    streaming,
    cacheHitText: cacheMatch ? cacheMatch[1] : (apiCtx.lastCacheHitRate != null ? `${apiCtx.lastCacheHitRate}%` : '—'),
    sessionTokText: tokMatch ? tokMatch[1] : '',
    activityText,
    usageText,
  }
}

function fmtK(tokens) {
  const v = Number(tokens)
  if (!Number.isFinite(v) || v <= 0) return '0'
  if (v >= 1_000_000) return `${(v / 1_000_000).toFixed(v % 1_000_000 === 0 ? 0 : 2)}M`
  if (v >= 1_000) return `${(v / 1_000).toFixed(v >= 100_000 ? 0 : 1)}k`
  return String(Math.round(v))
}

function fmtTickTokens(v) {
  if (v >= 1_000_000) {
    const m = v / 1_000_000
    return `${Number.isInteger(m) ? m : m.toFixed(1).replace(/\.0$/, '')}M`
  }
  if (v >= 1_000) {
    const k = Math.round(v / 100) / 10
    return `${Number.isInteger(k) ? k : k.toFixed(1)}k`
  }
  return String(Math.round(v))
}

/**
 * 原版 Obsidian Prism 实体试管 1D 浅水波 + 阻尼摆倾角 + 上升气泡物理引擎。
 */
export function createWaterVialPhysics(opts = {}) {
  const initFill = clamp(Number(opts.fill ?? 0.12), 0.03, 0.98)
  const waveH = new Float32Array(WAVE_NODES)
  const waveV = new Float32Array(WAVE_NODES)
  const nextV = new Float32Array(WAVE_NODES)

  let fill = initFill
  let targetFill = initFill
  let tiltAngle = 0
  let tiltVel = 0
  let wetLeft = 0
  let wetRight = 0
  let streaming = Boolean(opts.streaming)
  let critical = Boolean(opts.critical)
  let time = 0
  let accum = 0
  let dropCooldown = 1.4
  let bubbleCooldown = 0.28

  const bubbles = []
  const drops = []

  // 固定种子的内部星尘微粒（对应原版 6px 物理网格密度：满管约 38 颗，按真实像素高度铺陈，
  // 2% 低液位时自然落入 2–3 颗，54% 液位时约 20 颗，不拥挤也不空荡）
  const stardust = Array.from({ length: 38 }, (_, i) => ({
    u: (((i * 37 + 13) % 100) / 100) * 1.66 - 0.83,
    v: ((i * 53 + 7) % 100) / 100,
    r: 0.55 + ((i * 19) % 9) * 0.07,
    phase: i * 1.37,
    speed: 0.036 + ((i * 11) % 7) * 0.008,
  }))

  const getBaseSurfaceY = () => BOT_CH - fill * (BOT_CH - TOP_CH)

  const sampleWave = (uIn) => {
    const f = clamp((uIn + 1) * 0.5, 0, 1) * (WAVE_NODES - 1)
    const i0 = Math.floor(f)
    const i1 = Math.min(WAVE_NODES - 1, i0 + 1)
    const t = f - i0
    return waveH[i0] * (1 - t) + waveH[i1] * t
  }

  const injectWaveImpulse = (uIn, amp, width = 2.6) => {
    const center = clamp((uIn + 1) * 0.5, 0, 1) * (WAVE_NODES - 1)
    for (let i = 0; i < WAVE_NODES; i += 1) {
      const d = (i - center) / width
      waveV[i] += amp * Math.exp(-d * d)
    }
  }

  const spawnBubble = (xOverride) => {
    const surfY = getBaseSurfaceY()
    const colH = FLOOR_IN - surfY
    if (colH < 10) return
    const maxBubbles = Math.min(8, Math.max(2, Math.round(colH / 20)))
    if (bubbles.length >= maxBubbles) return
    const half = TUBE_IN_R - 4.5
    const baseX = xOverride !== undefined ? clamp(xOverride, -half, half) : (Math.random() * 2 - 1) * half
    bubbles.push({
      baseX,
      x: baseX,
      y: FLOOR_IN - 4 - Math.random() * Math.max(3, colH * 0.22),
      r: 0.85 + Math.random() * 0.55,
      vy: 16 + Math.random() * 16 + (critical ? 9 : 0) + (streaming ? 7 : 0),
      wobbleAmp: 0.7 + Math.random() * 1.1,
      wobbleFreq: 2.2 + Math.random() * 2.0,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.46 + Math.random() * 0.34,
    })
  }

  const spawnDrop = () => {
    if (drops.length >= 3) return
    const surfY = getBaseSurfaceY()
    if (surfY - TOP_IN < 26) return
    drops.push({
      x: (Math.random() - 0.5) * 6,
      y: TOP_IN + 5,
      vy: 28,
      r: 1.5 + Math.random() * 0.55,
    })
  }

  const injectSlosh = (strength = 1.0) => {
    const s = clamp(Number(strength) || 0, -2.5, 2.5)
    tiltVel += s * 1.55
    for (let i = 0; i < WAVE_NODES; i += 1) {
      const u = (i / (WAVE_NODES - 1)) * 2 - 1
      waveV[i] += s * u * 26
    }
    const burst = Math.min(2, Math.ceil(Math.abs(s)))
    for (let k = 0; k < burst; k += 1) spawnBubble()
  }

  const injectFingerPoke = (nx, ny, vx, vy) => {
    const u = clamp(nx, -1, 1)
    const impulse = clamp(-vy * 2.4 + Math.abs(vx) * 0.85, -36, 36)
    injectWaveImpulse(u, impulse, 2.8)
    tiltVel += clamp(vx * 0.045, -1.2, 1.2)
    if (Math.abs(vx) + Math.abs(vy) > 6 && Math.random() < 0.35) {
      spawnBubble(u * (TUBE_IN_R - 5))
    }
  }

  const stepFixed = (dt) => {
    time += dt
    const prevFill = fill
    fill += (targetFill - fill) * Math.min(1, dt * 6.2)
    if (Math.abs(fill - prevFill) > 0.0004) {
      // 液位上升/下降时自动激发轻微中心波动
      injectWaveImpulse(0, (prevFill - fill) * 240, 4.5)
    }

    // 阻尼摆倾角（流式运行时叠加双谐波轻摇，平时静谧微呼吸）
    const drive = streaming
      ? Math.sin(time * 2.3) * 0.24 + Math.sin(time * 3.7 + 0.9) * 0.14
      : critical
        ? Math.sin(time * 3.2) * 0.16
        : Math.sin(time * 1.25) * 0.032
    const omegaT = 7.2
    const zetaT = 0.40
    const accT = -omegaT * omegaT * tiltAngle - 2 * zetaT * omegaT * tiltVel + drive
    tiltVel += accT * dt
    tiltAngle = clamp(tiltAngle + tiltVel * dt, -0.28, 0.28)

    // 1D 浅水波方程（原版参数：c2=380, damp=2.65, restore=26）
    const c2 = 380
    const damp = 2.65
    const restore = 26
    const dx = 1 / (WAVE_NODES - 1)
    const invDx2 = 1 / (dx * dx)

    for (let i = 0; i < WAVE_NODES; i += 1) {
      const hL = i > 0 ? waveH[i - 1] : waveH[i]
      const hR = i < WAVE_NODES - 1 ? waveH[i + 1] : waveH[i]
      const lap = (hL + hR - 2 * waveH[i]) * invDx2 * 0.0038
      const u = (i / (WAVE_NODES - 1)) * 2 - 1
      const sloshForce = -accT * u * 11.5
      const microBreath = Math.sin(time * (streaming ? 3.8 : 1.7) + u * 3.4) * (streaming ? 4.2 : critical ? 3.4 : 0.85)
      nextV[i] = waveV[i] + (c2 * lap - restore * waveH[i] - damp * waveV[i] + sloshForce + microBreath) * dt
    }

    let meanH = 0
    for (let i = 0; i < WAVE_NODES; i += 1) {
      waveV[i] = clamp(nextV[i], -60, 60)
      waveH[i] = clamp(waveH[i] + waveV[i] * dt, -8.5, 8.5)
      meanH += waveH[i]
    }
    meanH /= WAVE_NODES
    for (let i = 0; i < WAVE_NODES; i += 1) waveH[i] -= meanH * 0.35

    // 挂壁湿润留痕
    const slope = Math.tan(tiltAngle) * TUBE_IN_R
    if (slope < -1.2 || waveH[0] < -1.1) wetLeft = Math.min(1, wetLeft + dt * 2.2)
    else wetLeft = Math.max(0, wetLeft - dt * 0.45)
    if (slope > 1.2 || waveH[WAVE_NODES - 1] < -1.1) wetRight = Math.min(1, wetRight + dt * 2.2)
    else wetRight = Math.max(0, wetRight - dt * 0.45)

    // 气泡上升与液面破裂微涟漪（原版黄金节拍，按液位自然丰盈）
    const surfY = getBaseSurfaceY()
    bubbleCooldown -= dt * (streaming ? 2.1 : critical ? 1.85 : 1.0)
    if (bubbleCooldown <= 0) {
      spawnBubble()
      bubbleCooldown = 0.55 + Math.random() * 0.65
    }

    for (let i = bubbles.length - 1; i >= 0; i -= 1) {
      const b = bubbles[i]
      b.y -= b.vy * dt
      b.x = clamp(b.baseX + Math.sin(time * b.wobbleFreq + b.phase) * b.wobbleAmp, -(TUBE_IN_R - 3.5), TUBE_IN_R - 3.5)
      const localSurf = surfY + Math.tan(tiltAngle) * b.x + sampleWave(b.x / TUBE_IN_R)
      if (b.y <= localSurf + 1.2) {
        injectWaveImpulse(b.x / TUBE_IN_R, -4.6 * b.r, 1.8)
        bubbles.splice(i, 1)
      }
    }

    // 流式或活跃态偶尔从管顶滴落液滴
    dropCooldown -= dt * (streaming ? 1.5 : 0.25)
    if (dropCooldown <= 0) {
      spawnDrop()
      dropCooldown = 4.2 + Math.random() * 4.0
    }
    for (let i = drops.length - 1; i >= 0; i -= 1) {
      const d = drops[i]
      d.vy += 320 * dt
      d.y += d.vy * dt
      const localSurf = surfY + Math.tan(tiltAngle) * d.x + sampleWave(d.x / TUBE_IN_R)
      if (d.y >= localSurf) {
        injectWaveImpulse(d.x / TUBE_IN_R, 14.5, 2.2)
        drops.splice(i, 1)
      }
    }
  }

  const step = (dtSec) => {
    const dt = clamp(Number(dtSec || 0.016), 0.001, MAX_FRAME_DT)
    accum += dt
    let guard = 0
    while (accum >= FIXED_DT && guard < 8) {
      stepFixed(FIXED_DT)
      accum -= FIXED_DT
      guard += 1
    }
  }

  // 初始预置 2 颗轻盈气泡，打开就有原版灵动感
  spawnBubble()
  if (initFill >= 0.12) spawnBubble()

  return {
    waveH,
    bubbles,
    drops,
    stardust,
    step,
    sampleWave,
    getBaseSurfaceY,
    injectSlosh,
    injectFingerPoke,
    setTargetFill(next) { targetFill = clamp(Number(next) || 0, 0.035, 0.97) },
    snapFillNow(next) {
      const v = clamp(Number(next) || 0, 0.035, 0.97)
      fill = v
      targetFill = v
    },
    setStreaming(v) { streaming = Boolean(v) },
    setCritical(v) { critical = Boolean(v) },
    getState() {
      return {
        fill,
        targetFill,
        tiltAngle,
        wetLeft,
        wetRight,
        time,
        bubbleCount: bubbles.length,
        dropCount: drops.length,
      }
    },
  }
}

function traceCapsule(ctx, cx, rSide, topY, botY, rCorner) {
  const rc = clamp(rCorner, 0, rSide)
  const lX = cx - rSide
  const rX = cx + rSide
  ctx.beginPath()
  ctx.moveTo(lX + rc, topY)
  ctx.lineTo(rX - rc, topY)
  ctx.arcTo(rX, topY, rX, topY + rc, rc)
  ctx.lineTo(rX, botY - rc)
  ctx.arcTo(rX, botY, rX - rc, botY, rc)
  ctx.lineTo(lX + rc, botY)
  ctx.arcTo(lX, botY, lX, botY - rc, rc)
  ctx.lineTo(lX, topY + rc)
  ctx.arcTo(lX, topY, lX + rc, topY, rc)
  ctx.closePath()
}

function getTonePalette(tone, isDark, critical) {
  if (critical) {
    return isDark
      ? {
          grad: ['#4c1d06', '#b45309', '#f59e0b', '#fde047'],
          meniscusFill: 'rgba(251, 191, 36, 0.42)',
          meniscusBack: 'rgba(253, 224, 71, 0.48)',
          meniscusFront: 'rgba(255, 243, 196, 0.96)',
          stardust: 'rgba(254, 240, 138, 0.86)',
          tickActive: ['#d97706', '#f59e0b', '#fbbf24'],
          rim: 'rgba(251, 191, 36, 0.62)',
          glow: 'rgba(245, 158, 11, 0.34)',
        }
      : {
          grad: ['#9a3412', '#ea580c', '#f59e0b', '#fbbf24'],
          meniscusFill: 'rgba(234, 88, 12, 0.46)',
          meniscusBack: 'rgba(180, 83, 9, 0.54)',
          meniscusFront: 'rgba(234, 88, 12, 0.96)',
          stardust: 'rgba(255, 251, 235, 0.88)',
          tickActive: ['#c2410c', '#ea580c', '#f59e0b'],
          rim: 'rgba(180, 83, 9, 0.64)',
          glow: 'rgba(234, 88, 12, 0.26)',
        }
  }

  if (tone === 'iris') {
    return isDark
      ? {
          grad: ['#1e1044', '#4c1d95', '#7c3aed', '#c4b5fd'],
          meniscusFill: 'rgba(167, 139, 250, 0.40)',
          meniscusBack: 'rgba(221, 214, 254, 0.48)',
          meniscusFront: 'rgba(237, 233, 254, 0.95)',
          stardust: 'rgba(221, 214, 254, 0.85)',
          tickActive: ['#6d28d9', '#8b5cf6', '#c4b5fd'],
          rim: 'rgba(196, 181, 253, 0.60)',
          glow: 'rgba(139, 92, 246, 0.32)',
        }
      : {
          grad: ['#4c1d95', '#6d28d9', '#8b5cf6', '#a78bfa'],
          meniscusFill: 'rgba(124, 58, 237, 0.46)',
          meniscusBack: 'rgba(91, 33, 182, 0.56)',
          meniscusFront: 'rgba(109, 40, 217, 0.95)',
          stardust: 'rgba(255, 255, 255, 0.88)',
          tickActive: ['#5b21b6', '#7c3aed', '#9333ea'],
          rim: 'rgba(91, 33, 182, 0.62)',
          glow: 'rgba(124, 58, 237, 0.24)',
        }
  }

  if (tone === 'amber') {
    return isDark
      ? {
          grad: ['#3b1b06', '#92400e', '#d97706', '#fbbf24'],
          meniscusFill: 'rgba(245, 158, 11, 0.38)',
          meniscusBack: 'rgba(253, 224, 71, 0.44)',
          meniscusFront: 'rgba(254, 243, 199, 0.94)',
          stardust: 'rgba(253, 230, 138, 0.84)',
          tickActive: ['#b45309', '#d97706', '#fbbf24'],
          rim: 'rgba(251, 191, 36, 0.56)',
          glow: 'rgba(217, 119, 6, 0.28)',
        }
      : {
          grad: ['#78350f', '#b45309', '#d97706', '#f59e0b'],
          meniscusFill: 'rgba(217, 119, 6, 0.46)',
          meniscusBack: 'rgba(146, 64, 14, 0.54)',
          meniscusFront: 'rgba(180, 83, 9, 0.95)',
          stardust: 'rgba(255, 251, 235, 0.88)',
          tickActive: ['#92400e', '#b45309', '#d97706'],
          rim: 'rgba(146, 64, 14, 0.62)',
          glow: 'rgba(217, 119, 6, 0.24)',
        }
  }

  if (tone === 'mono') {
    return isDark
      ? {
          grad: ['#18181b', '#3f3f46', '#71717a', '#d4d4d8'],
          meniscusFill: 'rgba(212, 212, 216, 0.34)',
          meniscusBack: 'rgba(228, 228, 231, 0.42)',
          meniscusFront: 'rgba(244, 244, 245, 0.94)',
          stardust: 'rgba(244, 244, 245, 0.78)',
          tickActive: ['#71717a', '#a1a1aa', '#e4e4e7'],
          rim: 'rgba(212, 212, 216, 0.56)',
          glow: 'rgba(161, 161, 170, 0.24)',
        }
      : {
          grad: ['#27272a', '#52525b', '#71717a', '#a1a1aa'],
          meniscusFill: 'rgba(113, 113, 122, 0.44)',
          meniscusBack: 'rgba(63, 63, 70, 0.52)',
          meniscusFront: 'rgba(39, 39, 42, 0.92)',
          stardust: 'rgba(255, 255, 255, 0.85)',
          tickActive: ['#3f3f46', '#52525b', '#71717a'],
          rim: 'rgba(82, 82, 91, 0.62)',
          glow: 'rgba(82, 82, 91, 0.22)',
        }
  }

  // 默认原版黑曜棱镜钴蓝→天青（Cobalt）
  return isDark
    ? {
        grad: ['#0f173a', '#1b49b2', '#3186ff', '#5cc6fc'],
        meniscusFill: 'rgba(92, 198, 252, 0.40)',
        meniscusBack: 'rgba(176, 224, 255, 0.48)',
        meniscusFront: 'rgba(220, 244, 255, 0.96)',
        stardust: 'rgba(196, 236, 255, 0.86)',
        tickActive: ['#2a6ee8', '#3186ff', '#5cc6fc'],
        rim: 'rgba(172, 204, 248, 0.64)',
        glow: 'rgba(56, 189, 248, 0.34)',
      }
    : {
        grad: ['#1d4ed8', '#2563eb', '#0284c7', '#38bdf8'],
        meniscusFill: 'rgba(2, 132, 199, 0.46)',
        meniscusBack: 'rgba(29, 78, 216, 0.56)',
        meniscusFront: 'rgba(3, 105, 161, 0.96)',
        stardust: 'rgba(255, 255, 255, 0.88)',
        tickActive: ['#1d4ed8', '#2563eb', '#0284c7'],
        rim: 'rgba(30, 64, 175, 0.64)',
        glow: 'rgba(37, 99, 235, 0.24)',
      }
}

/**
 * 将物理流体与玻璃试管、动态刻度标尺渲染到 2D Canvas。
 */
export function drawPhysicalVial2D(ctx, phys, opts) {
  const { isDark, accentTone, critical, maxTokens, hoveredSlice } = opts
  const st = phys.getState()
  const pal = getTonePalette(accentTone, isDark, critical)
  const surfBaseY = phys.getBaseSurfaceY()
  const slopeTan = Math.tan(st.tiltAngle)

  ctx.clearRect(0, 0, CSS_W, CSS_H)
  ctx.save()

  // 1. 玻璃外管空气腔体与微弱折射底色
  traceCapsule(ctx, TUBE_X, TUBE_OUT_R, TOP_OUT, FLOOR_OUT, RC_OUT)
  const airGrad = ctx.createLinearGradient(TUBE_X - TUBE_OUT_R, 0, TUBE_X + TUBE_OUT_R, 0)
  if (isDark) {
    airGrad.addColorStop(0, 'rgba(148, 180, 230, 0.14)')
    airGrad.addColorStop(0.22, 'rgba(255, 255, 255, 0.05)')
    airGrad.addColorStop(0.55, 'rgba(10, 15, 28, 0.28)')
    airGrad.addColorStop(1, 'rgba(148, 180, 230, 0.12)')
  } else {
    airGrad.addColorStop(0, 'rgba(30, 64, 175, 0.18)')
    airGrad.addColorStop(0.2, 'rgba(255, 255, 255, 0.42)')
    airGrad.addColorStop(0.5, 'rgba(226, 238, 252, 0.28)')
    airGrad.addColorStop(1, 'rgba(30, 64, 175, 0.16)')
  }
  ctx.fillStyle = airGrad
  ctx.fill()

  // 管顶柔和穹顶反光
  const domeGrad = ctx.createRadialGradient(TUBE_X - 5, TOP_OUT + 5, 1, TUBE_X - 4, TOP_OUT + 6, 15)
  domeGrad.addColorStop(0, isDark ? 'rgba(220, 238, 255, 0.34)' : 'rgba(255, 255, 255, 0.72)')
  domeGrad.addColorStop(1, 'rgba(255, 255, 255, 0)')
  ctx.fillStyle = domeGrad
  ctx.fill()

  // 2. 内腔裁剪区：波浪液柱 + 圆柱立体光影 + 动态星尘 + 气泡 + 3D 椭圆弯月面
  ctx.save()
  traceCapsule(ctx, TUBE_X, TUBE_IN_R, TOP_IN, FLOOR_IN, RC_IN)
  ctx.clip()

  const surfaceAtX = (dx) => {
    const u = clamp(dx / TUBE_IN_R, -1, 1)
    // 边缘毛细弯月面轻微上翘（原版 -1.55 * |u|^3）
    return surfBaseY + slopeTan * dx + phys.sampleWave(u) - 1.45 * Math.pow(Math.abs(u), 3)
  }

  // 构建 24 节点波形液柱路径
  const buildWaveSurfacePath = (offsetY = 0) => {
    ctx.beginPath()
    const steps = WAVE_NODES - 1
    for (let i = 0; i <= steps; i += 1) {
      const u = (i / steps) * 2 - 1
      const dx = u * TUBE_IN_R
      const py = surfaceAtX(dx) + offsetY
      if (i === 0) ctx.moveTo(TUBE_X + dx, py)
      else ctx.lineTo(TUBE_X + dx, py)
    }
  }

  // 填充动态波形液柱
  if (surfBaseY < FLOOR_IN - 1) {
    buildWaveSurfacePath(0)
    ctx.lineTo(TUBE_X + TUBE_IN_R, FLOOR_IN + 4)
    ctx.lineTo(TUBE_X - TUBE_IN_R, FLOOR_IN + 4)
    ctx.closePath()

    const liqGrad = ctx.createLinearGradient(TUBE_X, FLOOR_IN, TUBE_X, Math.min(FLOOR_IN - 10, surfBaseY - 4))
    liqGrad.addColorStop(0, pal.grad[0])
    liqGrad.addColorStop(0.36, pal.grad[1])
    liqGrad.addColorStop(0.74, pal.grad[2])
    liqGrad.addColorStop(1, pal.grad[3])
    ctx.fillStyle = liqGrad
    ctx.fill()

    // 圆柱体横向光学折射叠加（中间透亮、两侧深邃）
    const cylGrad = ctx.createLinearGradient(TUBE_X - TUBE_IN_R, 0, TUBE_X + TUBE_IN_R, 0)
    cylGrad.addColorStop(0, isDark ? 'rgba(6, 12, 34, 0.56)' : 'rgba(15, 23, 42, 0.24)')
    cylGrad.addColorStop(0.24, 'rgba(255, 255, 255, 0.14)')
    cylGrad.addColorStop(0.5, isDark ? 'rgba(180, 230, 255, 0.16)' : 'rgba(255, 255, 255, 0.26)')
    cylGrad.addColorStop(0.84, isDark ? 'rgba(8, 16, 42, 0.34)' : 'rgba(15, 23, 42, 0.16)')
    cylGrad.addColorStop(1, isDark ? 'rgba(6, 12, 34, 0.62)' : 'rgba(15, 23, 42, 0.28)')
    ctx.fillStyle = cylGrad
    ctx.fill()

    // 底部焦散荧光光斑
    const botGlow = ctx.createRadialGradient(TUBE_X, FLOOR_IN - 4, 1, TUBE_X, FLOOR_IN - 4, 16)
    botGlow.addColorStop(0, pal.glow)
    botGlow.addColorStop(1, 'rgba(0,0,0,0)')
    ctx.fillStyle = botGlow
    ctx.fillRect(TUBE_X - TUBE_IN_R, FLOOR_IN - 22, TUBE_IN_R * 2, 24)

    // 内部漂浮闪烁星尘微粒（1:1 原版圆柱景深与 6px 网格密度：按真实像素高度分布，低液位清澈、高液位璀璨）
    const fullSpan = Math.max(40, FLOOR_IN - TOP_CH - 5)
    for (const s of phys.stardust) {
      const dx = s.u * (TUBE_IN_R - 3.0)
      const nz = Math.sqrt(Math.max(0.08, 1 - s.u * s.u))
      const localTop = surfaceAtX(dx) + 3.5
      const fracY = (s.v + st.time * s.speed) % 1
      const normY = fracY < 0 ? fracY + 1 : fracY
      const py = FLOOR_IN - 4 - normY * fullSpan
      if (py <= localTop || py >= FLOOR_IN - 3) continue
      const dep = py - localTop
      const twinkle = 0.65 + 0.35 * Math.sin(st.time * 2.1 + s.phase)
      const depthFade = 0.32 + 0.68 * Math.exp(-dep / 54)
      ctx.globalAlpha = clamp(twinkle * depthFade * nz * 0.76, 0, 0.85)
      ctx.fillStyle = pal.stardust
      ctx.beginPath()
      ctx.arc(TUBE_X + dx, py, s.r, 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.globalAlpha = 1

    // 实时上升气泡（1:1 原版着色：柔和外光晕 0.40 + 晶莹亮白核心 0.88）
    for (const b of phys.bubbles) {
      const localTop = surfaceAtX(b.x) + 2.5
      if (b.y <= localTop) continue
      const haloR = b.r * 1.75
      const halo = ctx.createRadialGradient(TUBE_X + b.x, b.y, 0.15, TUBE_X + b.x, b.y, haloR)
      halo.addColorStop(0, `rgba(210, 240, 255, ${(b.alpha * 0.45).toFixed(2)})`)
      halo.addColorStop(0.58, pal.meniscusFill)
      halo.addColorStop(1, 'rgba(255, 255, 255, 0)')
      ctx.fillStyle = halo
      ctx.beginPath()
      ctx.arc(TUBE_X + b.x, b.y, haloR, 0, Math.PI * 2)
      ctx.fill()

      ctx.fillStyle = `rgba(242, 251, 255, ${(b.alpha * 0.88).toFixed(2)})`
      ctx.beginPath()
      ctx.arc(TUBE_X + b.x, b.y, Math.max(0.5, b.r * 0.56), 0, Math.PI * 2)
      ctx.fill()
    }

    // 3D 透视椭圆液面弯月面（贴合实时波浪前后缘）
    const perspY = 3.8
    // 1) 液面椭圆内部半透填充
    ctx.beginPath()
    for (let i = 0; i < WAVE_NODES; i += 1) {
      const u = (i / (WAVE_NODES - 1)) * 2 - 1
      const dx = u * TUBE_IN_R
      const py = surfaceAtX(dx) - perspY * Math.sqrt(Math.max(0, 1 - u * u))
      if (i === 0) ctx.moveTo(TUBE_X + dx, py)
      else ctx.lineTo(TUBE_X + dx, py)
    }
    for (let i = WAVE_NODES - 1; i >= 0; i -= 1) {
      const u = (i / (WAVE_NODES - 1)) * 2 - 1
      const dx = u * TUBE_IN_R
      const py = surfaceAtX(dx) + perspY * Math.sqrt(Math.max(0, 1 - u * u))
      ctx.lineTo(TUBE_X + dx, py)
    }
    ctx.closePath()
    ctx.fillStyle = pal.meniscusFill
    ctx.fill()

    // 2) 后缘柔和轮廓线
    ctx.beginPath()
    for (let i = 0; i < WAVE_NODES; i += 1) {
      const u = (i / (WAVE_NODES - 1)) * 2 - 1
      const dx = u * TUBE_IN_R
      const py = surfaceAtX(dx) - perspY * Math.sqrt(Math.max(0, 1 - u * u))
      if (i === 0) ctx.moveTo(TUBE_X + dx, py)
      else ctx.lineTo(TUBE_X + dx, py)
    }
    ctx.strokeStyle = pal.meniscusBack
    ctx.lineWidth = 0.85
    ctx.stroke()

    // 3) 前缘高光刃线 + 柔和外发光
    ctx.save()
    ctx.beginPath()
    for (let i = 0; i < WAVE_NODES; i += 1) {
      const u = (i / (WAVE_NODES - 1)) * 2 - 1
      const dx = u * TUBE_IN_R
      const py = surfaceAtX(dx) + perspY * Math.sqrt(Math.max(0, 1 - u * u))
      if (i === 0) ctx.moveTo(TUBE_X + dx, py)
      else ctx.lineTo(TUBE_X + dx, py)
    }
    ctx.strokeStyle = pal.meniscusFront
    ctx.lineWidth = 1.35
    ctx.shadowColor = pal.meniscusFront
    ctx.shadowBlur = 5
    ctx.stroke()
    ctx.restore()

    // 悬停右侧「系统/消息/工具」时，在液柱中浮现 3D 高亮分层环
    if (hoveredSlice >= 0 && hoveredSlice <= 2) {
      const ratios = [0.16, 0.60, 0.24]
      const midFrac = hoveredSlice === 0 ? 0.08 : hoveredSlice === 1 ? 0.46 : 0.88
      const ringY = FLOOR_IN - Math.max(12, FLOOR_IN - surfBaseY) * midFrac
      ctx.save()
      ctx.strokeStyle = isDark ? 'rgba(220, 244, 255, 0.90)' : 'rgba(255, 255, 255, 0.95)'
      ctx.lineWidth = 1.25
      ctx.beginPath()
      ctx.ellipse(TUBE_X, ringY, TUBE_IN_R - 1.4, 3.0, 0, 0, Math.PI)
      ctx.stroke()
      ctx.restore()
      void ratios
    }
  }

  // 管壁湿润余光（晃动后在液面上方留下的液膜微光）
  if (st.wetLeft > 0.02) {
    const h = st.wetLeft * 36
    const wg = ctx.createLinearGradient(0, surfBaseY, 0, surfBaseY - h)
    wg.addColorStop(0, pal.meniscusFill)
    wg.addColorStop(1, 'rgba(255,255,255,0)')
    ctx.fillStyle = wg
    ctx.fillRect(TUBE_X - TUBE_IN_R, surfBaseY - h, 2.2, h)
  }
  if (st.wetRight > 0.02) {
    const h = st.wetRight * 36
    const wg = ctx.createLinearGradient(0, surfBaseY, 0, surfBaseY - h)
    wg.addColorStop(0, pal.meniscusFill)
    wg.addColorStop(1, 'rgba(255,255,255,0)')
    ctx.fillStyle = wg
    ctx.fillRect(TUBE_X + TUBE_IN_R - 2.2, surfBaseY - h, 2.2, h)
  }

  // 顶部坠落水滴
  for (const d of phys.drops) {
    ctx.fillStyle = pal.meniscusFront
    ctx.beginPath()
    ctx.ellipse(TUBE_X + d.x, d.y, d.r * 0.72, d.r * 1.18, 0, 0, Math.PI * 2)
    ctx.fill()
  }

  ctx.restore() // 结束内腔裁剪

  // 3. 玻璃左侧纵向弧面强高光条 & 右侧细微边缘反光
  const glareX = TUBE_X - TUBE_OUT_R * 0.68
  const glareGrad = ctx.createLinearGradient(0, TOP_OUT + 14, 0, FLOOR_OUT - 14)
  glareGrad.addColorStop(0, 'rgba(255, 255, 255, 0)')
  glareGrad.addColorStop(0.16, isDark ? 'rgba(220, 238, 255, 0.36)' : 'rgba(255, 255, 255, 0.74)')
  glareGrad.addColorStop(0.84, isDark ? 'rgba(200, 226, 255, 0.22)' : 'rgba(255, 255, 255, 0.56)')
  glareGrad.addColorStop(1, 'rgba(255, 255, 255, 0)')
  ctx.fillStyle = glareGrad
  ctx.fillRect(glareX, TOP_OUT + 14, 2.1, FLOOR_OUT - TOP_OUT - 28)

  const rightGlareX = TUBE_X + TUBE_OUT_R * 0.74
  ctx.fillStyle = isDark ? 'rgba(180, 210, 250, 0.14)' : 'rgba(255, 255, 255, 0.38)'
  ctx.fillRect(rightGlareX, TOP_OUT + 22, 1.0, FLOOR_OUT - TOP_OUT - 44)

  // 4. 玻璃外壳双层棱镜描边
  traceCapsule(ctx, TUBE_X, TUBE_OUT_R, TOP_OUT, FLOOR_OUT, RC_OUT)
  ctx.strokeStyle = pal.rim
  ctx.lineWidth = critical ? 1.35 : 1.1
  ctx.stroke()

  // 5. 右侧实时点亮刻度标尺（与原版 vial-core dSc 对齐）
  const tickX = TUBE_X + TUBE_OUT_R + 3.2
  const hCh = BOT_CH - TOP_CH
  ctx.font = '500 9.5px Inter, system-ui, "Segoe UI", sans-serif'
  ctx.textBaseline = 'middle'

  for (const sf of [0.125, 0.375, 0.625, 0.875]) {
    ctx.fillStyle = isDark ? 'rgba(168, 190, 224, 0.20)' : 'rgba(30, 41, 59, 0.24)'
    ctx.fillRect(tickX, Math.round(BOT_CH - sf * hCh) - 0.5, 2.2, 0.9)
  }

  const majorFracs = [0.25, 0.5, 0.75]
  for (let i = 0; i < 3; i += 1) {
    const frac = majorFracs[i]
    const ty = Math.round(BOT_CH - frac * hCh)
    const reached = st.fill >= frac - 0.012
    if (reached) {
      ctx.fillStyle = pal.glow
      ctx.fillRect(tickX - 0.6, ty - 1.4, 5.2, 2.8)
    }
    ctx.fillStyle = reached
      ? pal.tickActive[i]
      : (isDark ? 'rgba(172, 194, 228, 0.32)' : 'rgba(30, 41, 59, 0.38)')
    ctx.fillRect(tickX, ty - 0.5, 3.8, 1.1)

    ctx.fillStyle = reached
      ? (isDark ? 'rgba(232, 242, 255, 0.92)' : 'rgba(15, 23, 42, 0.92)')
      : (isDark ? 'rgba(148, 163, 184, 0.62)' : 'rgba(30, 41, 59, 0.58)')
    ctx.fillText(fmtTickTokens(maxTokens * frac), tickX + 5.5, ty + 0.4)
  }

  ctx.restore()
}

/**
 * 挂载输入框下方三按钮统一的实体玻璃试管浮层。
 * @param {Document} doc 文档对象。
 * @param {object} prefsCtrl 偏好控制器。
 * @param {object} telemetryCtrl 遥测控制器。
 */
export function mountContextVial(doc, prefsCtrl, telemetryCtrl) {
  const win = doc.defaultView || (typeof window !== 'undefined' ? window : null)

  let isOpen = false
  let pinned = false
  let hoverTimer = null
  let scanTimer = null
  let rafId = 0
  let lastFrameMs = 0
  let hoveredSlice = -1
  let lastActiveTrigger = null
  let boundButtons = []
  let disposed = false
  let lastPtr = null
  let latestSnap = readComposerContextSnapshot(doc, telemetryCtrl?.getSnapshot?.() || null)

  const phys = createWaterVialPhysics({
    fill: Math.max(0.04, (latestSnap.percent || 0) / 100),
    streaming: latestSnap.streaming,
    critical: (latestSnap.percent || 0) >= 75,
  })

  const el = (tag, cls, text) => {
    const node = doc.createElement(tag)
    if (cls) node.className = cls
    if (text !== undefined) node.textContent = text
    return node
  }

  // 一次性构建持久 DOM 骨架（避免数据刷新销毁 Canvas 导致物理动画中断）
  const popover = doc.createElement('section')
  popover.id = 'op-context-vial-popover'
  popover.setAttribute('data-open', '0')
  popover.setAttribute('aria-hidden', 'true')
  popover.setAttribute('role', 'dialog')
  popover.setAttribute('aria-label', '黑曜棱镜上下文窗口实体试管')

  const layout = el('div', 'op-vial-layout')

  // 左栏：实体玻璃试管舱（2D Canvas 物理流体）
  const chamber = el('div', 'op-vial-chamber')
  const capRow = el('div', 'op-vial-cap-row')
  capRow.appendChild(el('span', 'op-vial-cap-label', 'CTX'))
  const capPctEl = el('span', 'op-vial-cap-pct', '0%')
  capRow.appendChild(capPctEl)
  chamber.appendChild(capRow)

  const stage = el('div', 'op-vial-stage')
  const canvas = doc.createElement('canvas')
  canvas.className = 'op-vial-canvas'
  canvas.width = CSS_W
  canvas.height = CSS_H
  canvas.setAttribute('aria-label', '实体玻璃试管液位可视化')
  stage.appendChild(canvas)
  chamber.appendChild(stage)

  const pokeHint = el('div', 'op-vial-poke-hint', '轻戳可晃动液面')
  chamber.appendChild(pokeHint)
  layout.appendChild(chamber)

  // 右栏：上下文窗口 + 缓存命中 + 会话节奏
  const main = el('div', 'op-vial-main')
  const head = el('div', 'op-vm-head')
  head.appendChild(el('span', 'op-vm-title', '上下文窗口'))
  const badge = el('span', 'op-vm-badge')
  badge.appendChild(el('span', 'op-vm-badge-dot'))
  const badgeTextEl = el('span', '', '实体试管')
  badge.appendChild(badgeTextEl)
  head.appendChild(badge)
  main.appendChild(head)

  const hero = el('div', 'op-ctx-hero')
  const heroLeft = el('div')
  const pctBigEl = el('span', 'op-ctx-pct-big', '0%')
  const pctSubEl = el('span', 'op-ctx-sub', '已用 · 100% 剩余')
  heroLeft.appendChild(pctBigEl)
  heroLeft.appendChild(pctSubEl)
  hero.appendChild(heroLeft)
  const ratioEl = el('span', 'op-ctx-ratio', '~0 / 1M')
  hero.appendChild(ratioEl)
  main.appendChild(hero)

  const modelLine = el('div', 'op-ctx-model')
  modelLine.appendChild(el('span', 'op-ctx-model-dot'))
  const modelNameEl = el('span', '', '当前模型')
  modelLine.appendChild(modelNameEl)
  main.appendChild(modelLine)

  const bar = el('div', 'op-ctx-bar')
  const segSys = el('div', 'op-ctx-seg-sys')
  const segMsg = el('div', 'op-ctx-seg-msg')
  const segTool = el('div', 'op-ctx-seg-tool')
  bar.appendChild(segSys)
  bar.appendChild(segMsg)
  bar.appendChild(segTool)
  main.appendChild(bar)

  const legend = el('div', 'op-ctx-legend')
  const legendItems = [
    [0, '#2563eb', '系统'],
    [1, '#3b82f6', '消息'],
    [2, '#67e8f9', '工具'],
  ]
  for (const [idx, color, label] of legendItems) {
    const sp = el('span', 'op-ctx-legend-item')
    const dot = el('i')
    dot.style.background = color
    sp.appendChild(dot)
    sp.appendChild(el('span', '', label))
    sp.addEventListener('pointerenter', () => { hoveredSlice = idx; drawOnce() })
    sp.addEventListener('pointerleave', () => { hoveredSlice = -1; drawOnce() })
    legend.appendChild(sp)
  }
  main.appendChild(legend)

  // 缓存命中卡片
  const cacheCard = el('div', 'op-cache-card')
  const cacheLabel = el('div', 'op-cache-label')
  cacheLabel.appendChild(el('span', '', '缓存命中 · 本会话'))
  const sessionTokEl = el('span', '', '')
  cacheLabel.appendChild(sessionTokEl)
  cacheCard.appendChild(cacheLabel)

  const cacheBody = el('div')
  const cacheValEl = el('span', 'op-cache-val', '—')
  const cacheAvgEl = el('span', 'op-cache-avg', '')
  cacheBody.appendChild(cacheValEl)
  cacheBody.appendChild(cacheAvgEl)
  cacheCard.appendChild(cacheBody)
  main.appendChild(cacheCard)

  // 会话节奏 / 输出速度卡片
  const actCard = el('div', 'op-cache-card')
  const actLabel = el('div', 'op-cache-label')
  actLabel.appendChild(el('span', '', '会话节奏与速度'))
  const actStateTag = el('span', 'op-ctx-stream-tag', '')
  actLabel.appendChild(actStateTag)
  actCard.appendChild(actLabel)
  const actValEl = el('div', 'op-ctx-activity-val', '—')
  actCard.appendChild(actValEl)
  main.appendChild(actCard)

  const foot = el('div', 'op-vm-foot')
  const footLeftEl = el('span', '', '悬停预览 · 点击固定')
  const footRightEl = el('span', '', '三项统计统一视图')
  foot.appendChild(footLeftEl)
  foot.appendChild(footRightEl)
  main.appendChild(foot)

  layout.appendChild(main)
  popover.appendChild(layout)
  doc.body.appendChild(popover)

  const ctx2d = typeof canvas.getContext === 'function' ? (() => {
    try { return canvas.getContext('2d') } catch { return null }
  })() : null

  function safeClearTimer() {
    if (hoverTimer && typeof clearTimeout === 'function') clearTimeout(hoverTimer)
    hoverTimer = null
  }

  function isMotionReduced() {
    if (prefsCtrl.get().reducedMotion) return true
    try { return Boolean(win?.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches) } catch { return false }
  }

  function resolveRenderStyle() {
    const prefs = prefsCtrl.get()
    const effTheme = doc.body?.getAttribute?.('data-op-effective-theme')
    const isDark = effTheme ? effTheme !== 'light' : true
    const tone = prefs.accentTone === 'follow'
      ? (prefs.palette === 'warm' ? 'amber' : 'cobalt')
      : (prefs.accentTone || 'cobalt')
    return {
      isDark,
      accentTone: tone,
      critical: (latestSnap.percent || 0) >= 75,
      maxTokens: latestSnap.contextWindow || 1_000_000,
      hoveredSlice,
    }
  }

  function drawOnce() {
    if (!ctx2d || disposed) return
    const dpr = Math.min(2, Number(win?.devicePixelRatio) || 1)
    const targetW = Math.round(CSS_W * dpr)
    const targetH = Math.round(CSS_H * dpr)
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW
      canvas.height = targetH
    }
    ctx2d.setTransform?.(dpr, 0, 0, dpr, 0, 0)
    drawPhysicalVial2D(ctx2d, phys, resolveRenderStyle())
  }

  function stopLoop() {
    if (rafId && win?.cancelAnimationFrame) win.cancelAnimationFrame(rafId)
    rafId = 0
    lastFrameMs = 0
  }

  function tick(now) {
    rafId = 0
    if (disposed || !isOpen) return
    if (doc.hidden || doc.body?.getAttribute?.('data-op-win-blur') === '1') {
      lastFrameMs = 0
      return
    }
    const dt = lastFrameMs ? (now - lastFrameMs) / 1000 : 0.016
    lastFrameMs = now
    if (!isMotionReduced()) {
      phys.step(dt)
    }
    drawOnce()
    if (!isMotionReduced() && win?.requestAnimationFrame) {
      rafId = win.requestAnimationFrame(tick)
    }
  }

  function startLoop() {
    if (disposed || !isOpen || !ctx2d) return
    drawOnce()
    if (isMotionReduced()) return
    if (!rafId && win?.requestAnimationFrame) {
      lastFrameMs = 0
      rafId = win.requestAnimationFrame(tick)
    }
  }

  // 试管画布交互：划过激起涟漪，点击轻戳晃动
  canvas.addEventListener('pointermove', (ev) => {
    const r = canvas.getBoundingClientRect?.()
    if (!r || !r.width) return
    const rx = ev.clientX - r.left
    const ry = ev.clientY - r.top
    if (lastPtr) {
      const nx = (rx - TUBE_X) / TUBE_IN_R
      const ny = (ry - TOP_CH) / (BOT_CH - TOP_CH)
      phys.injectFingerPoke(nx, ny, clamp(ev.clientX - lastPtr.cx, -24, 24), clamp(ev.clientY - lastPtr.cy, -24, 24))
    }
    lastPtr = { cx: ev.clientX, cy: ev.clientY }
  })
  canvas.addEventListener('pointerdown', (ev) => {
    const r = canvas.getBoundingClientRect?.()
    const rx = r ? ev.clientX - r.left : TUBE_X
    const nx = (rx - TUBE_X) / TUBE_IN_R
    phys.injectSlosh(nx >= 0 ? 1.35 : -1.35)
    phys.injectFingerPoke(nx, 0.35, (Math.random() - 0.5) * 10, -8)
  })
  canvas.addEventListener('pointerleave', () => { lastPtr = null })

  /** 将浮层稳稳居中停靠在三个统计按钮共同的包围盒正上方，避免滑过不同按钮时左右跳动。 */
  function positionAboveBar(fallbackBtn) {
    const vw = win?.innerWidth || 1280
    const vh = win?.innerHeight || 800
    const popW = 468
    const rects = boundButtons
      .map((b) => b.getBoundingClientRect?.())
      .filter((r) => r && r.width > 0 && r.height > 0)

    if (!rects.length && fallbackBtn) {
      const r = fallbackBtn.getBoundingClientRect?.()
      if (r && r.width > 0) rects.push(r)
    }
    if (!rects.length) {
      popover.style.left = `${Math.max(12, Math.round((vw - popW) / 2))}px`
      popover.style.bottom = '46px'
      return
    }
    const minL = Math.min(...rects.map((r) => r.left))
    const maxR = Math.max(...rects.map((r) => r.right))
    const minT = Math.min(...rects.map((r) => r.top))
    const centerX = (minL + maxR) / 2
    const left = Math.max(12, Math.min(vw - popW - 12, Math.round(centerX - popW / 2)))
    const bottom = Math.max(18, Math.round(vh - minT + 12))
    popover.style.left = `${left}px`
    popover.style.bottom = `${bottom}px`
  }

  function updateContent(triggerEl) {
    if (disposed) return
    latestSnap = readComposerContextSnapshot(doc, telemetryCtrl?.getSnapshot?.() || null)
    positionAboveBar(triggerEl || latestSnap.triggerBtn)

    const pct = latestSnap.percent
    const fillVal = pct <= 0 ? 0.045 : clamp(pct / 100, 0.06, 0.97)
    phys.setStreaming(latestSnap.streaming)
    phys.setCritical(pct >= 75)
    if (isMotionReduced()) phys.snapFillNow(fillVal)
    else phys.setTargetFill(fillVal)

    capPctEl.textContent = `${pct}%`
    pctBigEl.textContent = `${pct}%`
    pctSubEl.textContent = `已用 · ${Math.max(0, 100 - pct)}% 剩余`
    ratioEl.textContent = `~${fmtK(latestSnap.usedTokens)} / ${fmtK(latestSnap.contextWindow)}`
    modelNameEl.textContent = latestSnap.modelName
    badgeTextEl.textContent = pct >= 75 ? '高水位警戒' : '实体试管'
    badge.setAttribute('data-critical', pct >= 75 ? '1' : '0')

    if (pct > 0) {
      const sysW = Math.max(2, pct * 0.16)
      const toolW = Math.max(2, pct * 0.24)
      const msgW = Math.max(2, pct - sysW - toolW)
      segSys.style.width = `${sysW}%`
      segMsg.style.width = `${msgW}%`
      segTool.style.width = `${toolW}%`
    } else {
      segSys.style.width = '0%'
      segMsg.style.width = '0%'
      segTool.style.width = '0%'
    }

    sessionTokEl.textContent = latestSnap.sessionTokText || ''
    cacheValEl.textContent = latestSnap.cacheHitText
    cacheAvgEl.textContent = latestSnap.usageText || '读取宿主实时统计'

    if (latestSnap.activityText) {
      actCard.hidden = false
      actValEl.textContent = latestSnap.activityText
      actStateTag.textContent = latestSnap.streaming ? '● 输出中' : ''
    } else {
      actCard.hidden = true
    }

    footLeftEl.textContent = pinned ? '已固定 · 点击外部或 Esc 淡出' : '悬停预览 · 点击固定'
    drawOnce()
  }

  function markActiveTrigger(btn) {
    for (const b of boundButtons) {
      b.removeAttribute?.('data-op-ctx-active')
    }
    if (btn && isOpen) btn.setAttribute?.('data-op-ctx-active', '1')
  }

  function setOpen(next) {
    isOpen = !!next
    popover.setAttribute('data-open', isOpen ? '1' : '0')
    popover.setAttribute('aria-hidden', isOpen ? 'false' : 'true')
    if (isOpen) {
      startLoop()
    } else {
      stopLoop()
      markActiveTrigger(null)
    }
  }

  function show(triggerEl) {
    safeClearTimer()
    const wasOpen = isOpen
    const prevTrigger = lastActiveTrigger
    lastActiveTrigger = triggerEl || lastActiveTrigger
    updateContent(triggerEl)
    if (!wasOpen) {
      // 打开浮层瞬间注入优雅的入场轻晃
      if (!isMotionReduced()) phys.injectSlosh(0.85)
      setOpen(true)
    } else if (triggerEl && prevTrigger && triggerEl !== prevTrigger && !isMotionReduced()) {
      // 鼠标在三个统计按钮之间横向切换时注入一缕细微顺向轻晃
      const prevIdx = boundButtons.indexOf(prevTrigger)
      const nextIdx = boundButtons.indexOf(triggerEl)
      const dir = nextIdx >= prevIdx ? 1 : -1
      phys.injectSlosh(dir * 0.34)
    }
    markActiveTrigger(triggerEl || lastActiveTrigger)
  }

  function hide() {
    safeClearTimer()
    pinned = false
    if (isOpen) setOpen(false)
  }

  const onBtnLeave = () => {
    safeClearTimer()
    if (!pinned && typeof setTimeout === 'function') {
      hoverTimer = setTimeout(hide, 210)
    }
  }

  // 为每个绑定的统计按钮保存独立处理器，卸载时完整移除
  const handlerMap = new Map()

  function unbindAll() {
    for (const [btn, h] of handlerMap.entries()) {
      btn.removeEventListener('pointerenter', h.onEnter)
      btn.removeEventListener('pointerleave', h.onLeave)
      btn.removeEventListener('click', h.onClickCapture, true)
      btn.removeAttribute?.('data-op-ctx-enhanced')
      btn.removeAttribute?.('data-op-ctx-active')
    }
    handlerMap.clear()
    boundButtons = []
  }

  function syncBind() {
    if (disposed) return
    if (prefsCtrl.get().telemetryPill === false) {
      unbindAll()
      hide()
      return
    }
    const found = findHostComposerStatButtons(doc)
    const same = found.length === boundButtons.length && found.every((b, idx) => b === boundButtons[idx])
    if (same) {
      if (isOpen && found.length) updateContent(lastActiveTrigger)
      return
    }

    unbindAll()
    if (!found.length) {
      hide()
      return
    }
    boundButtons = found
    for (const btn of found) {
      const h = {
        onEnter: () => show(btn),
        onLeave: onBtnLeave,
        onClickCapture: (ev) => {
          if (disposed || prefsCtrl.get().telemetryPill === false) return
          ev.preventDefault?.()
          ev.stopImmediatePropagation?.()
          if (pinned && lastActiveTrigger === btn) {
            hide()
          } else {
            pinned = true
            show(btn)
          }
        },
      }
      handlerMap.set(btn, h)
      btn.setAttribute?.('data-op-ctx-enhanced', '1')
      btn.addEventListener('pointerenter', h.onEnter)
      btn.addEventListener('pointerleave', h.onLeave)
      btn.addEventListener('click', h.onClickCapture, true)
    }
  }

  const onDocDown = (ev) => {
    if (!isOpen) return
    const insideTrigger = boundButtons.some((b) => b.contains?.(ev.target))
    if (!popover.contains(ev.target) && !insideTrigger) {
      hide()
    }
  }
  const onKeyDown = (ev) => {
    if (ev.key === 'Escape' && isOpen) hide()
  }
  const onWinFocus = () => {
    if (isOpen) startLoop()
  }
  const onWinBlur = () => stopLoop()

  popover.addEventListener('pointerenter', () => safeClearTimer())
  popover.addEventListener('pointerleave', onBtnLeave)
  doc.addEventListener?.('pointerdown', onDocDown, true)
  doc.addEventListener?.('keydown', onKeyDown)
  win?.addEventListener?.('focus', onWinFocus)
  win?.addEventListener?.('blur', onWinBlur)

  const unsubPrefs = prefsCtrl.subscribe(() => {
    syncBind()
    if (isOpen) drawOnce()
  })
  syncBind()

  if (win?.setInterval) {
    scanTimer = win.setInterval(() => {
      if (!doc.hidden) syncBind()
    }, 1000)
  }

  function dispose() {
    if (disposed) return
    disposed = true
    safeClearTimer()
    stopLoop()
    if (scanTimer && win?.clearInterval) win.clearInterval(scanTimer)
    unbindAll()
    unsubPrefs()
    doc.removeEventListener?.('pointerdown', onDocDown, true)
    doc.removeEventListener?.('keydown', onKeyDown)
    win?.removeEventListener?.('focus', onWinFocus)
    win?.removeEventListener?.('blur', onWinBlur)
    popover.remove()
  }

  return { show, hide, dispose, getPhysics: () => phys }
}
