/**
 * 黑曜棱镜原版像素小鲸鱼桌宠（1:1 移植自 Obsidian Prism dual-mascot-rig.js 像素骨架与调色板）。
 *
 * 视觉与行为特征：
 * - PX = 3 零黑描边纯方块像素画，96×84 CSS 画布（DPR 整数像素对齐，零模糊）
 * - 1:1 复刻原版电光蓝鲸身、大白肚皮、浅蓝肚底、双黑竖眼、小胸鳍、经典像素翘尾与三帧蓝色喷泉水柱
 * - 底部 Prism Rim 棱镜反光（随当前插件强调色在鲸腹底沿柔和折射）
 * - 日常微动态：呼吸、单/双眨眼、鲸尾拍浪、胸鳍轻摆、四处张望、定时悠闲巡航与喷水
 * - 宿主状态联动：对话生成中（写代码）、完成庆祝（喷水+爱心）、待审批（冒汗等待）、出错（警灯闪烁）、60s 无操作自动团成面包卷打盹（Zzz+气泡）
 * - 丰富交互：单击压扁喷水、连点欢呼、悬停轻抚、按住拎起沿输入框顶沿任意拖放，且自动爬到排队消息/待办卡片右上沿避让
 * - 窗口失焦 / 性能模式 / 减少动效下自动 0fps 休眠定格
 */

export const WHALE_PX = 3
export const WHALE_CANVAS_W = 96
export const WHALE_CANVAS_H = 84
export const WHALE_OX = 8
export const WHALE_OY = 17
const TICK_MS = 100
const SLEEP_AFTER_MS = 60_000

function decodePal(spec, base) {
  const out = base ? { ...base } : {}
  for (const part of spec.split(';')) {
    if (!part) continue
    out[part[0]] = part[1] === 'r' ? part.slice(1) : '#' + part.slice(1)
  }
  return out
}

const SHARED_PROP_PALETTE = decodePal(
  'k9c958c;wfbf8f1;cecdfc6;ga8a194;B5b8fb9;bcfe3ee;rcc4f45;ye8b64a;hrgba(20, 20, 19, 0.20);' +
  'd9a8e80;D6f8ca6;pef9aa6;n8b5e3c;l6a6158;e78716a;A3d8bff;Ed6e8ff;C2753a8;' +
  'irgba(80, 150, 255, 0.78);Irgba(80, 150, 255, 0.32);Lff3b30;Hffd6d2;xb3312a;' +
  'jrgba(255, 80, 60, 0.78);Jrgba(255, 80, 60, 0.32)'
)

/** 黑曜棱镜原版小鲸鱼像素调色板。 */
export const WHALE_PALETTE = Object.freeze(decodePal(
  '#4e6fff;s3450cf;o141413;O4e6fff;q86a2ff;Qc7d6ff;Ue5f0ff;Ta8cbff;X38bdf8',
  SHARED_PROP_PALETTE
))

const RIM_RGB_BY_ACCENT = Object.freeze({
  default: ['164,208,255', '155,114,203'],
  cobalt: ['148,228,255', '66,133,244'],
  iris: ['221,214,254', '165,138,248'],
  amber: ['253,230,138', '242,184,75'],
  mono: ['236,242,248', '148,163,184'],
  warm: ['255,220,176', '240,163,126'],
})

function mirrorFrame(fr, partW = 16) {
  const w = Math.max(...fr.rows.map((r) => r.length))
  const rows = fr.rows.map((r) => r.padEnd(w, '.').split('').reverse().join(''))
  return fr.grounded
    ? { rows, ox: partW - (fr.ox + w), oy: fr.oy, grounded: true }
    : { rows, ox: partW - (fr.ox + w), oy: fr.oy }
}

function recolorFrame(fr, map) {
  return {
    ...fr,
    rows: fr.rows.map((r) => r.replace(/./g, (ch) => map[ch] || ch)),
  }
}

const WHALE_ATLAS_RAW =
  'shadow!w12=2,10,g:12h;w14=1,10,g:14h;w10=3,10,g:10h|' +
  'body!stand=2,1:.10#./12#*4/##8U##/#10U#/.#8U#./..8T..;' +
    'squash=1,3:..10s../.12#./14#*2/##10U##/.#10U#./..10T..;' +
    'loaf=2,4:.10s./12#*2/##8U##/#10U#/.10T.;' +
    'stretch=2,0:.s9#./12#*4/##8U##/#10U#/.#8U#./..8T..;' +
    'flat=2,7:.10s./12#/#10U#;' +
    'turnL=2,1:.9#s./11#s*4/#8U##s/10U#s/.8U#s./..8T..;' +
    'turnR=~turnL;' +
    'leanR=2,1:..10#/.12#*4/.##8U##/#10U#./.#8U#../..8T..;' +
    'leanL=1,1:.10#../12#.*4/##8U##./.#10U#/..#8U#./..8T..;' +
    'peek=2,2:.10#./12#*4/##8T##|' +
  'paws!none=0,6:.s/ss;flap=0,5:ss/.s;cheer=0,4:ss12.ss/.s12.s.;up=@cheer,0,2;upR=14,4:ss/.s;' +
    'write1=0,5:.s11.ss/ss11.ss;write2=0,6:.s12.ss/ss12.ss;tuck=1,7:s|' +
  'tail!up=13,1:..#..#/..4#/3.##./..3#./.3#../##s3.;' +
    'sway=13,2:3.#..#/..4#./..3#../.3#3./##s4.;' +
    'curl=13,3:..#.#./..3#./.3#../##s3.;' +
    'loaf=13,5:..#.#./.3#../##s3.;' +
    'puff=13,0:..#..#/..4#/..3#./.3#../3#3./##s3.|' +
  'eyes!open=4,3:o6.o*2;openL=@open,3,3;openR=@open,5,3;half=4,4:o6.o;shut=3,4:oo6.oo;' +
    'happy=3,3:.o6.o./o.o4.o.o;squint=4,3:o6.o/.o4.o./o6.o;wide=3,3:oo6.oo*2;' +
    'blink=3,4:ss6.ss;loafShut=3,5:oo6.oo;loafHalf=4,5:o6.o;flatEyes=4,8:oo4.oo|' +
  'mouth!small=6,5:.ss.;yawn=6,5:4s/.ss.|' +
  'props!whaleSpout0=5,-3:.B..B./..AA../..BA../..AA..;' +
    'whaleSpout1=4,-5:.B4.B./B.A..A.B/..AB.BA./3.AA3./3.BA3./3.AA3.;' +
    'whaleSpout2=3,-5:..B4.B../.A6.A./B3.BB3.B/4.AA4./.B..BA..B./4.AA4.;' +
    'quill1=15,3:..B/.B./k..;quill2=@quill1,16,4;' +
    'sheet=12,8:6c/ckk3c/6g;' +
    'sirenDim=5,-4:..LL../.4x.*2/6l;sirenL=5,-4:..Lx../.HLxx./.LLxx./6l;' +
    'sirenF=5,-4:..HH../.LHHL./.4L./6l;sirenR=~sirenL;' +
    'beamL=-1,-7:J5./.j4./..j3./6./J3j../6./.Jjj..;beamF=4,-7:J..JJ..J/.j.jj.j.|' +
  'syms!heart=5,-7:.r.r./5r/.3r./..r..;spark=5,-8:..y..*2/5y/..y..*2;' +
    'z1=10,-6:4k/..k./.k../4k;z2=12,-9:3k/.k./3k;bang=6,-8:.r.*3/3./.r.;' +
    'note=5,-8:..kk./..k.k/..k../3k../kk3.;sweat=13,-4:.B./BbB*2/.B.;tilde=5,-7:.k3./k.k.k/3.k.;' +
    'dozeZ0=@z2,12,-3;dozeZ1=@z1,13,-7;dozeZ2=14,-12:5k/3.k./..k../.k3./5k;' +
    'sleepBubble0=12,4:.b./bEb/.b.;sleepBubble1=12,3:.bb./bEwb/bEEb/.bb.'

function decodeAtlas(raw) {
  const out = {}
  for (const sec of raw.split('|')) {
    const bi = sec.indexOf('!')
    const secKey = sec.slice(0, bi)
    const grp = {}
    for (const item of sec.slice(bi + 1).split(';')) {
      const eq = item.indexOf('=')
      const name = item.slice(0, eq)
      const rhs = item.slice(eq + 1)
      const c0 = rhs[0]
      if (c0 === '@' || c0 === '~') {
        const [ref, ox, oy] = rhs.slice(1).split(',')
        const src = c0 === '~' ? mirrorFrame(grp[ref], 16) : grp[ref]
        grp[name] = ox !== undefined ? { ...src, ox: +ox, oy: +oy } : { ...src }
        continue
      }
      const co = rhs.indexOf(':')
      const [ox, oy, fl] = rhs.slice(0, co).split(',')
      const body = rhs.slice(co + 1)
      const rows = []
      if (body) {
        for (const seg of body.split('/')) {
          const st = seg.indexOf('*')
          const rRaw = st >= 0 ? seg.slice(0, st) : seg
          const n = st >= 0 ? +seg.slice(st + 1) : 1
          const row = rRaw.replace(/(\d+)(.)/g, (_, cnt, ch) => ch.repeat(+cnt))
          for (let i = 0; i < n; i += 1) rows.push(row)
        }
      }
      grp[name] = fl === 'g' ? { ox: +ox, oy: +oy, grounded: true, rows } : { ox: +ox, oy: +oy, rows }
    }
    out[secKey] = grp
  }
  out.props.beamR = mirrorFrame(out.props.beamL, 16)
  for (const k of ['sirenDim', 'sirenL', 'sirenF', 'sirenR', 'beamL', 'beamR', 'beamF']) {
    out.props[k + 'B'] = recolorFrame(out.props[k], { L: 'A', H: 'E', x: 'C', j: 'i', J: 'I' })
  }
  return out
}

export const WHALE_ATLAS = decodeAtlas(WHALE_ATLAS_RAW)

const SYM_SET = new WeakSet(Object.values(WHALE_ATLAS.syms))
const BLINKABLE = new Set(['idle', 'walk'])
const BLINK_SINGLE = ['half', 'closed', 'half']
const BLINK_DOUBLE = ['half', 'closed', 'half', 'closed', 'half']

function shiftFrame(fr, dx, dy) {
  if (!fr || (!dx && !dy)) return fr
  return { ...fr, ox: fr.ox + dx, oy: fr.oy + dy }
}

/** 根据宿主阶段解析黑曜小鲸鱼的基础姿势。 */
export function resolveWhaleBasePose(doc, auraPhase) {
  if (auraPhase === 'error') return 'siren'
  if (auraPhase === 'awaiting') return 'worry'
  if (auraPhase === 'running') {
    const thinkingNode = doc?.querySelector?.('[data-variant="think"][data-state="running"]')
    return thinkingNode ? 'think' : 'write'
  }
  return 'idle'
}

/**
 * 构建指定姿势与帧序号的小鲸鱼像素图层序列（1:1 遵循原版 WHALE_PARTS 图层叠序）。
 * @param {string} poseKey 姿势键。
 * @param {number} tickIdx 全局 100ms 步进序号。
 * @param {object} [opts] 附加选项（clipTick、blinkStage、breath、tailFlick、finFlap、eyeScan、dir、sym）。
 */
export function buildWhaleLayers(poseKey, tickIdx = 0, opts = {}) {
  const A = WHALE_ATLAS
  const lt = Number(opts.clipTick ?? tickIdx)
  const frameMod = tickIdx % 2
  const clipMod = lt % 2
  const phase4 = tickIdx % 4

  const s = {
    shadow: opts.noShadow ? null : 'w12',
    body: 'stand',
    eyes: opts.eyeScan === -1 ? 'openL' : opts.eyeScan === 1 ? 'openR' : 'open',
    paws: 'none',
    tail: opts.reduced ? 'up' : Math.floor(tickIdx / 3) % 2 ? 'sway' : 'up',
    mouth: null,
    prop1: null,
    prop2: null,
    sym: opts.sym || null,
    sink: 0,
  }

  switch (poseKey) {
    case 'idle': {
      if (opts.tailFlick) s.tail = 'puff'
      if (opts.finFlap) s.paws = 'flap'
      if (opts.breath) {
        s.body = 'squash'
        if (s.shadow) s.shadow = 'w14'
      }
      break
    }
    case 'walk': {
      const b = Math.floor(tickIdx / 2) % 4
      if (b % 2 === 0) s.sink = -1
      s.body = opts.dir === 'left' ? 'turnL' : 'turnR'
      s.paws = b < 2 ? 'flap' : 'none'
      s.tail = b < 2 ? 'puff' : 'sway'
      break
    }
    case 'whaleSpout': {
      s.body = clipMod ? 'squash' : 'stand'
      s.eyes = 'happy'
      s.paws = clipMod ? 'cheer' : 'up'
      s.tail = 'puff'
      s.prop1 = ['whaleSpout0', 'whaleSpout1', 'whaleSpout2'][lt % 3]
      break
    }
    case 'pet':
    case 'happy': {
      s.body = frameMod ? 'squash' : 'stand'
      s.eyes = 'happy'
      s.paws = 'cheer'
      s.tail = frameMod ? 'up' : 'puff'
      s.prop1 = frameMod ? 'whaleSpout1' : 'whaleSpout0'
      if (!s.sym) s.sym = poseKey === 'pet' ? 'heart' : 'spark'
      break
    }
    case 'think': {
      s.body = Math.floor(tickIdx / 6) % 2 ? 'turnL' : 'stand'
      s.eyes = Math.floor(tickIdx / 5) % 2 ? 'openL' : 'half'
      s.tail = Math.floor(tickIdx / 4) % 2 ? 'curl' : 'sway'
      s.paws = 'none'
      if (tickIdx % 16 < 6) s.sym = 'tilde'
      break
    }
    case 'write': {
      s.body = frameMod ? 'stand' : 'turnR'
      s.paws = frameMod ? 'write1' : 'write2'
      s.tail = frameMod ? 'sway' : 'curl'
      s.prop1 = 'sheet'
      s.prop2 = frameMod ? 'quill1' : 'quill2'
      break
    }
    case 'worry': {
      s.eyes = clipMod ? 'half' : 'squint'
      s.paws = 'tuck'
      s.tail = 'curl'
      s.sym = 'sweat'
      break
    }
    case 'siren': {
      const bSuffix = Math.floor(lt / 6) % 2 ? 'B' : ''
      const i = lt % 4
      const bn = ['beamL', 'beamF', 'beamR', null][i]
      s.body = clipMod ? 'squash' : 'stand'
      s.eyes = 'wide'
      s.paws = 'cheer'
      s.tail = 'puff'
      s.prop1 = ['sirenL', 'sirenF', 'sirenR', 'sirenDim'][i] + bSuffix
      s.prop2 = bn ? bn + bSuffix : null
      s.sym = clipMod ? 'bang' : 'sweat'
      break
    }
    case 'sleep':
    case 'loaf': {
      s.shadow = 'w14'
      s.body = 'loaf'
      s.paws = 'tuck'
      s.eyes = 'loafShut'
      s.tail = 'loaf'
      const zIdx = Math.floor(tickIdx / 5) % 4
      if (zIdx < 3) s.sym = `dozeZ${zIdx}`
      else s.sym = (Math.floor(tickIdx / 5) % 2) ? 'sleepBubble1' : 'sleepBubble0'
      break
    }
    case 'yawn': {
      s.eyes = lt >= 2 && lt < 9 ? 'shut' : 'half'
      s.mouth = lt >= 2 && lt < 9 ? 'yawn' : 'small'
      s.tail = lt >= 2 && lt < 9 ? 'puff' : 'curl'
      if (lt >= 4 && lt < 9) s.sym = 'tilde'
      break
    }
    case 'stretch': {
      s.body = 'stretch'
      s.eyes = 'shut'
      s.paws = 'up'
      s.tail = 'puff'
      s.sym = 'tilde'
      break
    }
    case 'squash': {
      s.shadow = 'w14'
      s.body = 'squash'
      s.eyes = 'half'
      s.paws = 'tuck'
      s.tail = 'curl'
      break
    }
    case 'dangle': {
      s.shadow = null
      s.body = phase4 % 2 ? 'leanL' : 'leanR'
      s.eyes = 'wide'
      s.paws = phase4 % 2 ? 'up' : 'cheer'
      s.tail = phase4 % 2 ? 'puff' : 'sway'
      s.sym = 'sweat'
      break
    }
    default:
      break
  }

  let eyes = A.eyes[s.eyes] || A.eyes.open
  if (opts.blinkStage && BLINKABLE.has(poseKey)) {
    const dx = s.eyes === 'openL' ? -1 : s.eyes === 'openR' ? 1 : 0
    eyes = shiftFrame(opts.blinkStage === 'half' ? A.eyes.half : A.eyes.blink, dx, 0)
  }

  const sh = (fr) => (s.sink ? shiftFrame(fr, 0, s.sink) : fr)
  return [
    s.shadow ? A.shadow[s.shadow] : null,
    sh(A.tail[s.tail]),
    sh(A.body[s.body]),
    sh(s.mouth ? A.mouth[s.mouth] : null),
    sh(eyes),
    sh(A.paws[s.paws]),
    s.prop1 ? A.props[s.prop1] : null,
    s.prop2 ? A.props[s.prop2] : null,
    s.sym ? A.syms[s.sym] : null,
  ].filter(Boolean)
}

/** 渲染小鲸鱼像素图层到 Canvas，带整数设备像素对齐与底部棱镜柔光折射。 */
export function drawWhaleCanvas(canvas, layers, opts = {}) {
  const ctx = canvas?.getContext?.('2d')
  if (!ctx) return false
  const dpr = Math.max(1, Number(opts.dpr) || 1)
  const targetW = Math.round(WHALE_CANVAS_W * dpr)
  const targetH = Math.round(WHALE_CANVAS_H * dpr)
  if (canvas.width !== targetW || canvas.height !== targetH) {
    canvas.width = targetW
    canvas.height = targetH
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  ctx.clearRect(0, 0, WHALE_CANVAS_W, WHALE_CANVAS_H)
  ctx.imageSmoothingEnabled = false

  const mirror = Boolean(opts.mirror)
  const tyPx = Math.round((Number(opts.tyPx) || 0) / WHALE_PX) * WHALE_PX
  const anchorX = (WHALE_OX + 8) * WHALE_PX

  const grounded = []
  const body = []
  const syms = []
  for (const l of layers) {
    if (!l || !l.rows?.length) continue
    if (l.grounded) grounded.push(l)
    else if (SYM_SET.has(l)) syms.push(l)
    else body.push(l)
  }

  const paintSet = (list) => {
    let lastFill = ''
    for (const part of list) {
      for (let ry = 0; ry < part.rows.length; ry += 1) {
        const row = part.rows[ry]
        const py = (WHALE_OY + part.oy + ry) * WHALE_PX
        for (let rx = 0; rx < row.length; rx += 1) {
          const ch = row[rx]
          if (ch === '.' || ch === ' ') continue
          const color = WHALE_PALETTE[ch]
          if (!color) continue
          let run = 1
          while (rx + run < row.length && row[rx + run] === ch) run += 1
          if (color !== lastFill) {
            ctx.fillStyle = color
            lastFill = color
          }
          ctx.fillRect((WHALE_OX + part.ox + rx) * WHALE_PX, py, WHALE_PX * run, WHALE_PX)
          rx += run - 1
        }
      }
    }
  }

  const flipCtx = () => {
    ctx.translate(anchorX, 0)
    ctx.scale(-1, 1)
    ctx.translate(-anchorX, 0)
  }

  if (grounded.length) {
    ctx.save()
    if (mirror) flipCtx()
    paintSet(grounded)
    ctx.restore()
  }

  ctx.save()
  ctx.translate(0, tyPx)
  if (mirror) {
    ctx.save()
    flipCtx()
    paintSet(body)
    ctx.restore()
    if (syms.length) {
      const unflippedSyms = syms.map((s) => {
        const w = Math.max(1, ...s.rows.map((r) => r.length))
        return { ...s, ox: 16 - (s.ox + w) }
      })
      paintSet(unflippedSyms)
    }
  } else {
    paintSet(body)
    paintSet(syms)
  }

  // 底沿 Prism Rim 柔和反光（1:1 复刻原版 rimPainter 鲸腹折射质感）
  const rimLevel = Number(opts.rimLevel ?? 0.55)
  if (rimLevel > 0 && typeof ctx.createRadialGradient === 'function') {
    const pal = RIM_RGB_BY_ACCENT[opts.accent] || RIM_RGB_BY_ACCENT.default
    const by = (WHALE_OY + 10) * WHALE_PX
    const gx = (WHALE_OX + 8) * WHALE_PX
    ctx.save()
    ctx.globalCompositeOperation = 'source-atop'
    const g1 = ctx.createRadialGradient(gx, by + 2, 0, gx, by + 2, 34)
    g1.addColorStop(0, `rgba(${pal[0]},${(0.28 * rimLevel).toFixed(3)})`)
    g1.addColorStop(0.5, `rgba(${pal[1]},${(0.12 * rimLevel).toFixed(3)})`)
    g1.addColorStop(1, `rgba(${pal[1]},0)`)
    ctx.fillStyle = g1
    ctx.fillRect(0, Math.max(0, by - 28), WHALE_CANVAS_W, 28)
    ctx.restore()
  }

  ctx.restore()
  return true
}

/**
 * 挂载黑曜棱镜原版方块像素小鲸鱼到输入框（或排队消息/待办卡片）顶沿。
 * @param {Document} doc 文档对象。
 * @param {object} prefsCtrl 偏好控制器。
 * @param {object} auraCtrl 对话极光状态控制器。
 */
export function mountMascot(doc, prefsCtrl, auraCtrl) {
  const win = doc.defaultView || (typeof window !== 'undefined' ? window : null)

  const host = doc.createElement('span')
  host.id = 'op-mascot-host'
  host.className = 'op-prism-whale'
  host.setAttribute('aria-hidden', 'true')

  const canvas = doc.createElement('canvas')
  canvas.className = 'op-whale-canvas'
  canvas.width = WHALE_CANVAS_W
  canvas.height = WHALE_CANVAS_H
  host.appendChild(canvas)

  const hit = doc.createElement('span')
  hit.className = 'op-whale-hit'
  hit.setAttribute('title', '黑曜小鲸鱼（轻点喷水 / 连点欢呼 / 拖动摆放）')
  host.appendChild(hit)

  let disposed = false
  let tickIdx = 0
  let tickTimer = null
  let mountObserver = null
  let lastAuraPhase = auraCtrl?.getPhase?.() || 'idle'
  let lastActivityAt = Date.now()
  let lastFrameSig = ''

  // 水平相对右缘偏移（px，默认距右沿 14px，支持漫步与拖动）
  let rightOffsetPx = 14
  let facingLeft = false
  let tyPx = 0

  // 自主动画与微动作状态
  let override = null // { pose, startTick, endTick, sym? }
  let walkState = null // { dir: -1|1, remainingTicks: number }
  let blinkSeq = null
  let blinkIdx = 0
  let nextBlinkTick = 26
  let nextIdleActionTick = 65
  let nextAmbientTick = 120
  let tailFlickUntil = 0
  let finFlapUntil = 0
  let eyeScan = 0
  let eyeScanUntil = 0
  let clickCount = 0
  let clickResetAt = 0
  let hoverRubCount = 0
  let lastRubX = 0
  let lastRubDir = 0
  let hoverActive = false
  let dragState = null // { pointerId, startX, startRight, moved }

  function isEnabled() {
    const p = prefsCtrl?.get?.()
    return p?.mascot !== 'off'
  }

  function isReducedMotion() {
    const p = prefsCtrl?.get?.()
    if (p?.performanceMode === 'performance') return true
    try {
      return Boolean(win?.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches)
    } catch {
      return false
    }
  }

  function isWindowSleeping() {
    if (doc.hidden) return true
    if (doc.body?.getAttribute?.('data-op-win-blur') === '1') return true
    return false
  }

  function getMaxRightOffset() {
    const parent = host.parentNode
    const w = typeof parent?.getBoundingClientRect === 'function' ? parent.getBoundingClientRect().width : 0
    if (w > 180) return Math.max(24, Math.round(w - WHALE_CANVAS_W - 12))
    return 240
  }

  function applyPosition() {
    const clamped = Math.max(4, Math.min(getMaxRightOffset(), Math.round(rightOffsetPx)))
    rightOffsetPx = clamped
    host.style.right = `${clamped}px`
  }

  function findMountTarget() {
    const queueDock = doc.querySelector?.('[data-queue-dock]')
    const queuePanel = queueDock?.firstElementChild || queueDock?.children?.[0] || null
    if (queuePanel) return queuePanel
    const todoPanel = doc.querySelector?.('[data-testid="todo-panel"]')
    if (todoPanel) return todoPanel
    return doc.querySelector?.('[data-composer-card]') || null
  }

  function ensureMounted() {
    if (!isEnabled()) {
      host.style.display = 'none'
      return false
    }
    const target = findMountTarget()
    if (!target) {
      host.style.display = 'none'
      return false
    }
    if (host.parentNode !== target) {
      target.appendChild(host)
    }
    host.style.display = ''
    applyPosition()
    return true
  }

  function startOverride(pose, durationTicks, sym = null) {
    override = { pose, startTick: tickIdx, endTick: tickIdx + durationTicks, sym }
    walkState = null
  }

  function noteActivity() {
    const wasSleeping = !override && Date.now() - lastActivityAt >= SLEEP_AFTER_MS && lastAuraPhase === 'idle'
    lastActivityAt = Date.now()
    if (wasSleeping) {
      startOverride('yawn', 11)
    }
  }

  function resolveCurrentPose() {
    if (dragState?.moved) {
      return { pose: 'dangle', clipTick: tickIdx, sym: 'sweat' }
    }
    if (override) {
      if (tickIdx >= override.endTick) {
        const finished = override.pose
        override = null
        if (finished === 'yawn') {
          startOverride('stretch', 8)
          return { pose: 'stretch', clipTick: 0, sym: null }
        }
      } else {
        return { pose: override.pose, clipTick: tickIdx - override.startTick, sym: override.sym }
      }
    }

    const basePose = resolveWhaleBasePose(doc, lastAuraPhase)
    if (basePose !== 'idle') {
      walkState = null
      return { pose: basePose, clipTick: tickIdx, sym: null }
    }

    if (Date.now() - lastActivityAt >= SLEEP_AFTER_MS) {
      walkState = null
      return { pose: 'sleep', clipTick: tickIdx, sym: null }
    }

    if (walkState) {
      return { pose: 'walk', clipTick: tickIdx, sym: null }
    }

    return { pose: 'idle', clipTick: tickIdx, sym: null }
  }

  function stepAutonomy() {
    if (dragState?.moved || isReducedMotion()) return

    // 眨眼状态机
    if (blinkSeq) {
      blinkIdx += 1
      if (blinkIdx >= blinkSeq.length) {
        blinkSeq = null
        blinkIdx = 0
        nextBlinkTick = tickIdx + 24 + Math.floor(Math.random() * 28)
      }
    } else if (tickIdx >= nextBlinkTick) {
      blinkSeq = Math.random() < 0.24 ? BLINK_DOUBLE : BLINK_SINGLE
      blinkIdx = 0
    }

    // 空闲时自主微动作（尾拍浪 / 摆鳍 / 东张西望）
    if (!override && lastAuraPhase === 'idle' && Date.now() - lastActivityAt < SLEEP_AFTER_MS) {
      if (walkState) {
        walkState.remainingTicks -= 1
        const step = walkState.dir * 2.4
        const maxR = Math.min(getMaxRightOffset(), 180)
        const nextR = rightOffsetPx - step
        if (nextR < 10 || nextR > maxR || walkState.remainingTicks <= 0) {
          walkState = null
          nextAmbientTick = tickIdx + 130 + Math.floor(Math.random() * 120)
        } else {
          rightOffsetPx = nextR
          facingLeft = walkState.dir < 0
          applyPosition()
        }
      } else {
        if (tickIdx >= nextIdleActionTick) {
          nextIdleActionTick = tickIdx + 55 + Math.floor(Math.random() * 45)
          const r = Math.random()
          if (r < 0.36) tailFlickUntil = tickIdx + 5
          else if (r < 0.68) finFlapUntil = tickIdx + 5
          else {
            eyeScan = r < 0.84 ? -1 : 1
            eyeScanUntil = tickIdx + 10
          }
        }
        if (tickIdx >= nextAmbientTick) {
          nextAmbientTick = tickIdx + 140 + Math.floor(Math.random() * 110)
          if (Math.random() < 0.45) {
            startOverride('whaleSpout', 15)
          } else {
            const preferLeft = rightOffsetPx < 70
            const dir = preferLeft ? -1 : (rightOffsetPx > 140 ? 1 : (Math.random() < 0.5 ? -1 : 1))
            walkState = { dir, remainingTicks: 14 + Math.floor(Math.random() * 16) }
            facingLeft = dir < 0
          }
        }
      }
    }

    if (eyeScan !== 0 && tickIdx >= eyeScanUntil) eyeScan = 0
  }

  function renderFrame(force = false) {
    if (disposed) return
    if (!ensureMounted()) return

    const reduced = isReducedMotion()
    const { pose, clipTick, sym } = resolveCurrentPose()
    const breath = pose === 'idle' && !reduced && (tickIdx % 26 >= 12 && tickIdx % 26 < 17)
    const blinkStage = blinkSeq && !reduced ? blinkSeq[blinkIdx] : null

    const layers = buildWhaleLayers(pose, tickIdx, {
      clipTick,
      sym,
      reduced,
      breath,
      blinkStage,
      tailFlick: tickIdx < tailFlickUntil,
      finFlap: tickIdx < finFlapUntil,
      eyeScan,
      dir: facingLeft ? 'left' : 'right',
    })

    const rawAccent = prefsCtrl?.get?.()?.accentTone || 'follow'
    const accent = rawAccent === 'follow'
      ? (prefsCtrl?.get?.()?.palette === 'warm' ? 'warm' : 'default')
      : rawAccent
    const rimLevel = hoverActive ? 0.92 : 0.48
    const dpr = Math.max(1, Number(win?.devicePixelRatio) || 1)
    const sig = `${pose}|${clipTick % 24}|${blinkStage || ''}|${breath ? 1 : 0}|${eyeScan}|${facingLeft ? 1 : 0}|${tyPx}|${accent}|${rimLevel}|${dpr}|${layers.length}|${tickIdx < tailFlickUntil ? 1 : 0}|${tickIdx < finFlapUntil ? 1 : 0}`

    host.setAttribute('data-animation', pose)
    host.setAttribute('data-ready', '1')

    if (!force && sig === lastFrameSig) return
    lastFrameSig = sig

    drawWhaleCanvas(canvas, layers, {
      dpr,
      mirror: facingLeft,
      tyPx,
      accent,
      rimLevel,
    })
  }

  function tick() {
    if (disposed) return
    if (!isEnabled()) {
      ensureMounted()
      return
    }
    if (!isWindowSleeping()) {
      tickIdx += 1
      stepAutonomy()
      renderFrame(false)
    }
  }

  function syncTimer() {
    if (tickTimer) {
      clearInterval(tickTimer)
      tickTimer = null
    }
    if (disposed || !isEnabled() || isWindowSleeping() || isReducedMotion()) {
      renderFrame(true)
      return
    }
    if (typeof setInterval === 'function') {
      tickTimer = setInterval(tick, TICK_MS)
      tickTimer?.unref?.()
    }
    renderFrame(true)
  }

  // ---- 交互事件（轻点喷水 / 连点欢呼 / 悬停轻抚 / 拎起拖放） ----
  const onPointerEnter = () => {
    hoverActive = true
    hoverRubCount = 0
    lastRubX = 0
    lastRubDir = 0
    renderFrame(true)
  }

  const onPointerLeave = () => {
    hoverActive = false
    hoverRubCount = 0
    renderFrame(true)
  }

  const onPointerDown = (ev) => {
    if (ev.button !== undefined && ev.button !== 0) return
    noteActivity()
    dragState = {
      pointerId: ev.pointerId,
      startX: Number(ev.clientX) || 0,
      startRight: rightOffsetPx,
      moved: false,
    }
    hit.setPointerCapture?.(ev.pointerId)
    startOverride('squash', 3)
    renderFrame(true)
  }

  const onPointerMove = (ev) => {
    const cx = Number(ev.clientX) || 0
    if (dragState && (dragState.pointerId === undefined || ev.pointerId === dragState.pointerId)) {
      const dx = cx - dragState.startX
      if (!dragState.moved && Math.abs(dx) >= 6) {
        dragState.moved = true
        tyPx = -9
      }
      if (dragState.moved) {
        rightOffsetPx = dragState.startRight - dx
        facingLeft = dx < 0
        applyPosition()
        renderFrame(true)
      }
      return
    }

    // 悬停来回轻抚触发开心喷水 + 飘心
    if (hoverActive && !override && lastAuraPhase === 'idle') {
      if (lastRubX) {
        const dx = cx - lastRubX
        if (Math.abs(dx) >= 5) {
          const dir = dx > 0 ? 1 : -1
          if (lastRubDir && dir !== lastRubDir) {
            hoverRubCount += 1
            if (hoverRubCount >= 3) {
              hoverRubCount = 0
              noteActivity()
              startOverride('pet', 14, 'heart')
              renderFrame(true)
            }
          }
          lastRubDir = dir
          lastRubX = cx
        }
      } else {
        lastRubX = cx
      }
    }
  }

  const endDrag = (ev) => {
    if (!dragState) return
    const wasMoved = dragState.moved
    hit.releasePointerCapture?.(ev?.pointerId)
    dragState = null
    tyPx = 0
    if (wasMoved) {
      startOverride('squash', 4)
      renderFrame(true)
      return
    }
    const now = Date.now()
    if (now > clickResetAt) clickCount = 0
    clickCount += 1
    clickResetAt = now + 900
    if (clickCount >= 3) {
      clickCount = 0
      startOverride('happy', 18, 'spark')
    } else {
      startOverride('pet', 14, 'heart')
    }
    renderFrame(true)
  }

  const onUserActivity = () => {
    if (!disposed) noteActivity()
  }

  const onVisibilityOrFocus = () => {
    if (!disposed) syncTimer()
  }

  hit.addEventListener('pointerenter', onPointerEnter)
  hit.addEventListener('pointerleave', onPointerLeave)
  hit.addEventListener('pointerdown', onPointerDown)
  hit.addEventListener('pointermove', onPointerMove)
  hit.addEventListener('pointerup', endDrag)
  hit.addEventListener('pointercancel', endDrag)

  doc.addEventListener?.('keydown', onUserActivity, true)
  doc.addEventListener?.('visibilitychange', onVisibilityOrFocus)
  win?.addEventListener?.('focus', onVisibilityOrFocus)
  win?.addEventListener?.('blur', onVisibilityOrFocus)

  const unsubAura = auraCtrl?.subscribe?.((phase) => {
    const prev = lastAuraPhase
    lastAuraPhase = phase || 'idle'
    if (lastAuraPhase !== 'idle') noteActivity()
    if (prev === 'running' && lastAuraPhase === 'idle') {
      startOverride('whaleSpout', 18, 'heart')
    } else if (lastAuraPhase === 'error') {
      startOverride('siren', 32)
    }
    renderFrame(true)
  })

  const unsubPrefs = prefsCtrl?.subscribe?.(() => {
    syncTimer()
  })

  if (typeof MutationObserver === 'function' && doc.body) {
    mountObserver = new MutationObserver(() => {
      if (disposed) return
      const expected = findMountTarget()
      if (expected && host.parentNode !== expected) {
        ensureMounted()
        renderFrame(true)
      }
    })
    mountObserver.observe(doc.body, { childList: true, subtree: true })
  }

  syncTimer()

  function dispose() {
    if (disposed) return
    disposed = true
    if (tickTimer) {
      clearInterval(tickTimer)
      tickTimer = null
    }
    mountObserver?.disconnect?.()
    mountObserver = null
    unsubAura?.()
    unsubPrefs?.()
    hit.removeEventListener('pointerenter', onPointerEnter)
    hit.removeEventListener('pointerleave', onPointerLeave)
    hit.removeEventListener('pointerdown', onPointerDown)
    hit.removeEventListener('pointermove', onPointerMove)
    hit.removeEventListener('pointerup', endDrag)
    hit.removeEventListener('pointercancel', endDrag)
    doc.removeEventListener?.('keydown', onUserActivity, true)
    doc.removeEventListener?.('visibilitychange', onVisibilityOrFocus)
    win?.removeEventListener?.('focus', onVisibilityOrFocus)
    win?.removeEventListener?.('blur', onVisibilityOrFocus)
    host.remove()
  }

  return { tick: () => { ensureMounted(); renderFrame(true) }, dispose }
}
