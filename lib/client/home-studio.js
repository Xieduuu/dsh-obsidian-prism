/**
 * Obsidian Prism 首页 Studio 统计仪表盘（Home Studio Panel）。
 * 挂载于 dsh 新对话首页（[data-phase="hero"]）标题正下方、工作区选择栏与输入框上方：
 * - 概览：6 格 KPI + 182 天蓝紫热力图（悬停每日明细）+ 60+ 本名著 Token 趣味换算 + 双栏展开实时三源余额
 * - 模型：30 天 / 7 天每日模型堆叠柱状图 + 平滑贝塞尔趋势折线 + 点击任意模型聚焦高亮
 * - 三源余额：DeepSeek 官方 / 阿里云 BSS / Kimi 实时余额、占比条与今日各渠道 Token 消耗
 * 离开首页自动卸载，零残留、零后台轮询耗电。
 */

const HS_STATS_URL = '/dsh-obsidian-prism/studio-stats'
const HS_EXPAND_STORAGE_KEY = 'dsh-obsidian-prism:home-expanded:v1'
const HS_METRIC_STORAGE_KEY = 'dsh-obsidian-prism:home-metric:v1'
const HS_RANGES = Object.freeze([
  { id: 'all', days: 0, label: '全部' },
  { id: '30d', days: 30, label: '30 天' },
  { id: '7d', days: 7, label: '7 天' },
])

/** 经典名著 Token 体量对照库（节选自原版 Obsidian Prism usage-core）。 */
const HS_BOOKS = [
  ['道德经', 7607],
  ['变形记', 27557],
  ['爱丽丝漫游奇境', 37248],
  ['动物农场', 39000],
  ['时间机器', 42817],
  ['绿野仙踪', 51004],
  ['浮士德', 53930],
  ['了不起的盖茨比', 65763],
  ['君主论', 66670],
  ['安徒生童话', 73931],
  ['世界大战', 80168],
  ['沉思录', 96973],
  ['弗兰肯斯坦', 97886],
  ['哈利·波特与魔法石', 100000],
  ['活着', 115000],
  ['霍比特人', 123000],
  ['一九八四', 136278],
  ['福尔摩斯冒险史', 138725],
  ['瓦尔登湖', 152659],
  ['神曲', 157765],
  ['傲慢与偏见', 171701],
  ['双城记', 187333],
  ['三体', 202000],
  ['简·爱', 256179],
  ['理想国', 279539],
  ['罪与罚', 285009],
  ['白鲸', 306522],
  ['三体Ⅱ·黑暗森林', 307000],
  ['三体Ⅲ·死神永生', 336000],
  ['安娜·卡列尼娜', 481659],
  ['卡拉马佐夫兄弟', 487590],
  ['堂吉诃德', 574243],
  ['魔戒', 625000],
  ['三国演义', 638009],
  ['基督山伯爵', 651128],
  ['战争与和平', 769001],
  ['西游记', 783200],
  ['悲惨世界', 801791],
  ['红楼梦', 903956],
  ['水浒传', 958242],
  ['平凡的世界', 998000],
  ['《哈利·波特》全集', 1409000],
  ['追忆似水年华', 1647000],
].map(([title, tokens]) => ({
  title: title.startsWith('《') ? title : `《${title}》`,
  tokens,
}))

/** 按模型厂商分配深/浅双套高区分度图表色板。 */
const HS_CAMP_COLORS = {
  deepseek: [
    ['#4F8BFF', '#2563EB'],
    ['#818CF8', '#4F46E5'],
    ['#60A5FA', '#1D4ED8'],
    ['#A78BFA', '#7C3AED'],
  ],
  kimi: [
    ['#22D3EE', '#0891B2'],
    ['#2DD4BF', '#0D9488'],
    ['#34D399', '#059669'],
    ['#38BDF8', '#0284C7'],
  ],
  qwen: [
    ['#F59E0B', '#D97706'],
    ['#FB923C', '#EA580C'],
    ['#F472B6', '#DB2777'],
    ['#FBBF24', '#B45309'],
  ],
  other: [
    ['#C084FC', '#9333EA'],
    ['#4ADE80', '#16A34A'],
    ['#FB7185', '#E11D48'],
    ['#94A3B8', '#475569'],
  ],
}

function hsNum(v) {
  const n = Number(v)
  return Number.isFinite(n) && n >= 0 ? n : 0
}

function hsPad2(v) {
  return v < 10 ? `0${v}` : String(v)
}

function hsDayKey(date) {
  const d = date instanceof Date ? date : new Date(date)
  return `${d.getFullYear()}-${hsPad2(d.getMonth() + 1)}-${hsPad2(d.getDate())}`
}

function hsRangeStartKey(days, nowDate) {
  if (!days || days <= 0) return null
  const d = nowDate ? new Date(nowDate.getTime()) : new Date()
  d.setHours(0, 0, 0, 0)
  d.setDate(d.getDate() - days + 1)
  return hsDayKey(d)
}

function hsFmtCount(n) {
  return String(Math.round(hsNum(n))).replace(/\B(?=(\d{3})+(?!\d))/g, ',')
}

function hsFmtTokens(n) {
  const v = hsNum(n)
  if (v >= 1e9) return `${(v / 1e9).toFixed(1)}B`
  if (v >= 1e6) return `${(v / 1e6).toFixed(1)}M`
  if (v >= 1e3) return `${(v / 1e3).toFixed(1)}k`
  return String(Math.round(v))
}

function hsFmtShortDate(dayKey) {
  const parts = String(dayKey || '').split('-')
  if (parts.length !== 3) return String(dayKey || '')
  return `${Number(parts[1])}月${Number(parts[2])}日`
}

function hsFormatModelDisplay(rawModel, rawProvider = '') {
  const m = String(rawModel || '').trim()
  if (!m) return 'Unknown'
  const lower = m.toLowerCase()
  if (rawProvider && lower === 'unknown') return String(rawProvider)
  if (lower.startsWith('deepseek-')) {
    const rest = m.slice('deepseek-'.length).split('-').filter(Boolean).map((seg) => {
      if (/^v\d/i.test(seg)) return seg.toUpperCase()
      if (/^\d+$/.test(seg)) return seg
      return seg[0].toUpperCase() + seg.slice(1).toLowerCase()
    })
    return `DeepSeek ${rest.join(' ')}`
  }
  if (lower.startsWith('kimi-')) {
    return m
      .split('-')
      .filter(Boolean)
      .map((s) => (/^k\d/i.test(s) ? s.toUpperCase() : s[0].toUpperCase() + s.slice(1)))
      .join(' ')
  }
  if (lower.startsWith('glm-')) return `GLM-${m.slice(4)}`
  if (lower.startsWith('qwen')) {
    return m
      .split('-')
      .filter(Boolean)
      .map((s) => (s.toLowerCase().startsWith('qwen') ? 'Qwen' + s.slice(4) : s[0].toUpperCase() + s.slice(1)))
      .join(' ')
  }
  return m
}

function hsModelCamp(name) {
  const s = String(name || '').toLowerCase()
  if (/deepseek/.test(s)) return 'deepseek'
  if (/kimi|moonshot/.test(s)) return 'kimi'
  if (/qwen|aliyun|bailian|dashscope/.test(s)) return 'qwen'
  return 'other'
}

/** 为模型列表分配高区分度颜色映射。 */
export function resolveStudioModelColors(modelNames) {
  const used = new Set()
  const out = {}
  const fallbackPool = [
    ...HS_CAMP_COLORS.deepseek,
    ...HS_CAMP_COLORS.kimi,
    ...HS_CAMP_COLORS.qwen,
    ...HS_CAMP_COLORS.other,
  ]
  const uniq = [...new Set((modelNames || []).filter(Boolean))]
  for (let i = 0; i < uniq.length; i += 1) {
    const id = uniq[i]
    const camp = hsModelCamp(id)
    const candidates = [...(HS_CAMP_COLORS[camp] || []), ...fallbackPool]
    let pair = candidates.find((p) => !used.has(p[0]))
    if (!pair) pair = fallbackPool[i % fallbackPool.length]
    used.add(pair[0])
    out[id] = { dark: pair[0], light: pair[1] }
  }
  return out
}

/** 构造 26 周（约 182 天）按列对齐周日的活动热力图网格。 */
export function buildHeatGrid(dayTotalsMap, dayCallsMap = {}, nowDate = new Date()) {
  const today = new Date(nowDate.getTime())
  today.setHours(0, 0, 0, 0)
  const start = new Date(today)
  start.setDate(start.getDate() - 181)
  start.setDate(start.getDate() - start.getDay())

  const cells = []
  let peak = 0
  for (const cur = new Date(start); cur <= today; cur.setDate(cur.getDate() + 1)) {
    const key = hsDayKey(cur)
    const tokens = hsNum(dayTotalsMap?.[key])
    const calls = hsNum(dayCallsMap?.[key])
    if (tokens > peak) peak = tokens
    cells.push({ date: key, tokens, calls, level: 0 })
  }
  for (const cell of cells) {
    if (cell.tokens > 0 && peak > 0) {
      cell.level = Math.max(1, Math.min(5, Math.ceil((cell.tokens / peak) * 5)))
    }
  }
  return { cells, peak }
}

/**
 * 将后端返回的会话级记录按项目、统计口径与时间范围即时聚合。
 * @param {Array<object>} records 后端 /dsh-obsidian-prism/studio-stats 的 records 数组。
 * @param {{rangeId?: string, workspace?: string, metricMode?: 'all'|'billable', bookPick?: number, nowDate?: Date}} [opts]
 */
export function aggregateStudioRollup(records, opts = {}) {
  const list = Array.isArray(records) ? records : []
  const nowDate = opts.nowDate instanceof Date ? opts.nowDate : new Date()
  const rangeObj = HS_RANGES.find((r) => r.id === opts.rangeId) || HS_RANGES[0]
  const startKey = hsRangeStartKey(rangeObj.days, nowDate)
  const inRange = (dk) => !startKey || dk >= startKey
  const wsFilter = opts.workspace && opts.workspace !== 'all' ? String(opts.workspace) : ''
  const metricMode = opts.metricMode === 'billable' ? 'billable' : 'all'

  const pickTok = (bucket) => {
    if (!bucket) return 0
    if (metricMode !== 'billable') return hsNum(bucket.total)
    return Math.max(0, hsNum(bucket.input) + hsNum(bucket.cacheWrite) + hsNum(bucket.output))
  }

  let totalTokens = 0
  let mainTokens = 0
  let subagentTokens = 0
  let totalCalls = 0
  let totalInput = 0
  let totalCacheRead = 0
  let mainSessions = 0
  let subagentSessions = 0
  const activeDays = new Set()
  const dayTotals = {}
  const dayCalls = {}
  const dayModels = {}
  const modelMap = {}
  const wsMap = {}

  for (let i = 0; i < list.length; i += 1) {
    const rec = list[i]
    if (!rec?.days || typeof rec.days !== 'object') continue
    const wsName = String(rec.workspace || '默认工作区')
    const isSub = Boolean(rec.subagent)
    const wsEntry = wsMap[wsName] || (wsMap[wsName] = { id: wsName, tokens: 0, sessions: 0 })

    let hitSession = false
    let hitWs = false
    const matchWs = !wsFilter || wsName === wsFilter

    for (const [dk, day] of Object.entries(rec.days)) {
      if (!day) continue
      const dTok = pickTok(day)
      const dCalls = hsNum(day.calls)
      const okR = inRange(dk)

      if (okR) {
        wsEntry.tokens += dTok
        if (!hitWs && (hsNum(day.total) > 0 || dCalls > 0)) {
          hitWs = true
          wsEntry.sessions += 1
        }
      }
      if (!matchWs) continue

      // 热力图始终保留近 182 天全量轨迹（按当前项目与口径过滤），图表则按时间窗截取
      dayTotals[dk] = (dayTotals[dk] || 0) + dTok
      dayCalls[dk] = (dayCalls[dk] || 0) + dCalls

      if (day.models && typeof day.models === 'object') {
        for (const mSpec of Object.values(day.models)) {
          const mLabel = hsFormatModelDisplay(mSpec?.model, mSpec?.provider)
          const mTok = pickTok(mSpec)
          if (mTok > 0 || metricMode !== 'billable') {
            const dm = dayModels[dk] || (dayModels[dk] = {})
            dm[mLabel] = (dm[mLabel] || 0) + mTok
          }
        }
      }

      if (!okR) continue
      if (hsNum(day.total) > 0 || dCalls > 0) {
        activeDays.add(dk)
        if (!hitSession) {
          hitSession = true
          if (isSub) subagentSessions += 1
          else mainSessions += 1
        }
      }

      totalTokens += dTok
      if (isSub) subagentTokens += dTok
      else mainTokens += dTok
      totalCalls += dCalls
      const cr = hsNum(day.cacheRead)
      totalCacheRead += cr
      totalInput += hsNum(day.input) + cr + hsNum(day.cacheWrite)

      if (day.models && typeof day.models === 'object') {
        for (const mSpec of Object.values(day.models)) {
          const mLabel = hsFormatModelDisplay(mSpec?.model, mSpec?.provider)
          const entry = modelMap[mLabel] || (modelMap[mLabel] = {
            id: mLabel,
            provider: String(mSpec?.provider || ''),
            tokens: 0,
            input: 0,
            output: 0,
            cacheRead: 0,
            cacheWrite: 0,
            calls: 0,
          })
          entry.tokens += pickTok(mSpec)
          entry.input += hsNum(mSpec?.input)
          entry.output += hsNum(mSpec?.output)
          entry.cacheRead += hsNum(mSpec?.cacheRead)
          entry.cacheWrite += hsNum(mSpec?.cacheWrite)
          entry.calls += hsNum(mSpec?.calls)
        }
      }
    }
  }

  const models = Object.values(modelMap)
    .map((m) => {
      const inp = m.input + m.cacheRead + m.cacheWrite
      return {
        ...m,
        cacheHitRate: inp > 0 ? m.cacheRead / inp : null,
      }
    })
    .sort((a, b) => b.tokens - a.tokens || b.calls - a.calls || a.id.localeCompare(b.id))

  const workspaces = Object.values(wsMap)
    .filter((w) => w.tokens > 0 || w.sessions > 0)
    .sort((a, b) => b.tokens - a.tokens || a.id.localeCompare(b.id))

  const chartDays = rangeObj.days > 0 && rangeObj.days < 30 ? rangeObj.days : 30
  const chartStart = hsRangeStartKey(chartDays, nowDate)
  const modelDays = Object.keys(dayModels)
    .filter((dk) => !chartStart || dk >= chartStart)
    .sort()
    .map((dk) => ({ date: dk, models: dayModels[dk] }))

  let funBook = ''
  if (totalTokens > 0) {
    const pick = typeof opts.bookPick === 'number' && Number.isFinite(opts.bookPick)
      ? Math.max(0, Math.min(0.999999, opts.bookPick))
      : 0.25
    let idx = Math.min(HS_BOOKS.length - 1, Math.floor(pick * HS_BOOKS.length))
    while (idx > 0 && totalTokens < HS_BOOKS[idx].tokens) idx -= 1
    const book = HS_BOOKS[idx]
    const count = Math.max(1, Math.round(totalTokens / book.tokens))
    funBook = metricMode === 'billable'
      ? `你的计费 Token 用量相当于 ${hsFmtCount(count)} 本${book.title}。`
      : `你的 Token 用量相当于 ${hsFmtCount(count)} 本${book.title}。`
  }

  return {
    metricMode,
    sessions: mainSessions + subagentSessions,
    mainSessions,
    subagentSessions,
    calls: totalCalls,
    tokens: totalTokens,
    mainTokens,
    subagentTokens,
    totalInput,
    cacheReadTokens: totalCacheRead,
    cacheHitRate: totalInput > 0 ? totalCacheRead / totalInput : null,
    activeDays: activeDays.size,
    favoriteModel: models[0]?.id || '—',
    grid: buildHeatGrid(dayTotals, dayCalls, nowDate),
    funBook,
    models,
    modelDays,
    workspaces,
  }
}

function hsBuildSplinePath(series, top) {
  const n = series.length
  if (!n) return { pts: [], lineD: '', areaD: '' }
  const f = (v) => v.toFixed(1)
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v))
  const pts = series.map((v, i) => [
    n < 2 ? 500 : ((i + 0.5) / n) * 1000,
    Math.max(4, 150 - (top > 0 ? (v / top) * 144 : 0)),
  ])
  let lineD = n < 2 ? `M0 ${f(pts[0][1])} L1000 ${f(pts[0][1])}` : `M${f(pts[0][0])} ${f(pts[0][1])}`
  for (let i = 0; i < n - 1; i += 1) {
    const a = pts[i ? i - 1 : 0]
    const b = pts[i]
    const c = pts[i + 1]
    const e = pts[i + 2 < n ? i + 2 : n - 1]
    const lo = Math.min(b[1], c[1])
    const hi = Math.max(b[1], c[1])
    const cp1x = b[0] + (c[0] - a[0]) / 6
    const cp1y = clamp(b[1] + (c[1] - a[1]) / 6, lo, hi)
    const cp2x = c[0] - (e[0] - b[0]) / 6
    const cp2y = clamp(c[1] - (e[1] - b[1]) / 6, lo, hi)
    lineD += ` C${f(cp1x)} ${f(cp1y)} ${f(cp2x)} ${f(cp2y)} ${f(c[0])} ${f(c[1])}`
  }
  const areaD = `${lineD} L${n < 2 ? 1000 : f(pts[n - 1][0])} 150 L${n < 2 ? 0 : f(pts[0][0])} 150 Z`
  return { pts, lineD, areaD }
}

function isVisibleHeroCandidate(el, win) {
  if (!el || el.hidden || el.getAttribute?.('aria-hidden') === 'true') return false
  if (el.style?.display === 'none' || el.style?.visibility === 'hidden') return false
  if (typeof win?.getComputedStyle === 'function') {
    try {
      const cs = win.getComputedStyle(el)
      if (cs?.display === 'none' || cs?.visibility === 'hidden') return false
    } catch { /* 忽略样式读取异常 */ }
  }
  return true
}

/** 定位新对话首页中用于挂载 Studio 统计面板的真正 composerStack 容器与各区段节点。 */
export function findHeroMountAnchor(doc) {
  const win = doc?.defaultView || (typeof window !== 'undefined' ? window : null)
  const rawCandidates = typeof doc?.querySelectorAll === 'function'
    ? Array.from(doc.querySelectorAll('[data-phase="hero"], [data-content-phase="hero"]'))
    : []
  const fallbackSingle = !rawCandidates.length
    ? doc?.querySelector?.('[data-phase="hero"], [data-content-phase="hero"]')
    : null
  if (fallbackSingle) rawCandidates.push(fallbackSingle)
  if (!rawCandidates.length) return null

  // 优先匹配真正可见、且包含输入框卡片的首页舞台（避免命中离屏/隐藏的历史或占位节点）
  const ordered = [
    ...rawCandidates.filter((el) => isVisibleHeroCandidate(el, win)),
    ...rawCandidates.filter((el) => !isVisibleHeroCandidate(el, win)),
  ]

  let heroRoot = null
  let seat = null
  let card = null
  for (const cand of ordered) {
    const cSeat = cand.querySelector?.('[data-composer-seat]') || null
    const cCard = cSeat?.querySelector?.('[data-composer-card]') || cand.querySelector?.('[data-composer-card]') || null
    if (cCard) {
      heroRoot = cand
      seat = cSeat || cand
      card = cCard
      break
    }
  }
  if (!heroRoot || !card) return null

  // 从 card 向上寻找真正的 composerStack：
  // 关键判据：包含 card 的分支前面必须至少有一个兄弟节点（HeroShell / heroWorkspaceRow）。
  // 这样可以精准跳过 InputBar（其内部 [data-composer-card] 排在首位、[data-composer-dock] 在后），
  // 也跳过仅有一个子节点的 data-chain-overlay-fallback 包装层，并允许走到 seat/heroRoot 本身。
  let stack = null
  let cur = card.parentNode
  const stopNode = heroRoot.parentNode || null
  while (cur && cur !== stopNode) {
    const nonSelfKids = Array.from(cur.children || []).filter((el) => el.id !== 'op-home-studio-seat')
    const cardIdx = nonSelfKids.findIndex((el) => el === card || el.contains?.(card))
    if (cardIdx > 0) {
      stack = cur
      break
    }
    cur = cur.parentNode
  }

  if (stack) {
    const kids = Array.from(stack.children || []).filter((el) => el.id !== 'op-home-studio-seat')
    const cardIdx = kids.findIndex((el) => el === card || el.contains?.(card))
    if (cardIdx > 0) {
      const cardBranch = kids[cardIdx]
      const beforeCard = kids.slice(0, cardIdx)
      const heroShell = beforeCard[0] || null
      const wsRow = beforeCard.slice(1).find((el) => el.querySelector?.('button')) || beforeCard[1] || null
      const before = wsRow || cardBranch
      return { heroRoot, parent: stack, before, heroShell, wsRow, cardBranch }
    }
  }

  // 兜底：若未来宿主改版导致标题不在同层，依然挂载到输入框正上方避免统计栏完全消失
  const fallbackParent = card.parentNode
  if (!fallbackParent) return null
  return { heroRoot, parent: fallbackParent, before: card, heroShell: null, wsRow: null, cardBranch: card }
}

/**
 * 挂载首页 Studio 统计仪表盘。
 * @param {Document} doc 文档对象。
 * @param {object} prefsCtrl 偏好控制器。
 * @param {object} telemetryCtrl 三源余额遥测控制器。
 * @param {{fetchImpl?: Function, storage?: Storage, onOpenDock?: Function}} [options]
 */
export function mountHomeStudio(doc, prefsCtrl, telemetryCtrl, options = {}) {
  const win = doc.defaultView || (typeof window !== 'undefined' ? window : null)
  const fetchImpl = options.fetchImpl || (typeof fetch === 'function' ? fetch : null)
  const storage = options.storage ?? (typeof localStorage !== 'undefined' ? localStorage : null)

  let activeTab = 'overview' // overview | models | balances
  let activeRange = 'all'
  let activeWorkspace = 'all'
  let metricMode = 'all'
  let isExpanded = false
  let modelsExpanded = false
  let focusedModelId = ''
  let bookPick = Math.random()
  let loading = true
  let records = []
  let lastFetchAt = 0
  let inflight = null
  let disposed = false
  let syncRaf = 0
  let markedHeroRoot = null
  let markedStack = null
  let markedHeadline = null
  let markedBottomAnchor = null

  function clearHeroMarks() {
    if (markedHeroRoot) {
      markedHeroRoot.removeAttribute?.('data-op-hero-studio-root')
      markedHeroRoot = null
    }
    if (markedStack) {
      markedStack.removeAttribute?.('data-op-hero-studio')
      markedStack = null
    }
    if (markedHeadline) {
      markedHeadline.removeAttribute?.('data-op-hero-headline')
      markedHeadline = null
    }
    if (markedBottomAnchor) {
      markedBottomAnchor.removeAttribute?.('data-op-hero-dock-bottom')
      markedBottomAnchor = null
    }
  }

  try {
    if (storage?.getItem?.(HS_EXPAND_STORAGE_KEY) === '1') isExpanded = true
    if (storage?.getItem?.(HS_METRIC_STORAGE_KEY) === 'billable') metricMode = 'billable'
  } catch { /* 忽略存储异常 */ }

  const seatEl = doc.createElement('div')
  seatEl.id = 'op-home-studio-seat'
  seatEl.className = 'op-hs-seat'

  const panelEl = doc.createElement('section')
  panelEl.id = 'op-home-studio-panel'
  panelEl.className = 'op-hs-panel'
  panelEl.setAttribute('aria-label', '使用统计仪表盘')

  const bodyEl = doc.createElement('div')
  bodyEl.className = 'op-hs-body'
  panelEl.appendChild(bodyEl)
  seatEl.appendChild(panelEl)

  function el(tag, cls, text, attrs) {
    const node = doc.createElement(tag)
    if (cls) node.className = cls
    if (text !== undefined && text !== null) node.textContent = String(text)
    if (attrs) {
      for (const [k, v] of Object.entries(attrs)) {
        if (v !== undefined && v !== null) node.setAttribute(k, String(v))
      }
    }
    return node
  }

  function svgEl(tag, attrs = {}) {
    const node = typeof doc.createElementNS === 'function'
      ? doc.createElementNS('http://www.w3.org/2000/svg', tag)
      : doc.createElement(tag)
    for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, String(v))
    return node
  }

  async function fetchStudioStats(force = false) {
    if (disposed || !fetchImpl) {
      loading = false
      render()
      return
    }
    const now = Date.now()
    if (!force && lastFetchAt > 0 && now - lastFetchAt < 45_000) return
    if (inflight) return inflight
    inflight = (async () => {
      try {
        const res = await fetchImpl(`${HS_STATS_URL}${force ? '?refresh=1' : ''}`, { cache: 'no-store' })
        if (res?.ok) {
          const data = await res.json()
          if (data?.ok && Array.isArray(data.records)) {
            records = data.records
            lastFetchAt = Date.now()
          }
        }
      } catch { /* 网络暂不可用时保持已有缓存 */ }
      finally {
        loading = false
        inflight = null
        if (!disposed && seatEl.isConnected) render()
      }
    })()
    return inflight
  }

  function getBalanceChannels() {
    const snap = telemetryCtrl?.getSnapshot?.() || null
    const sources = snap?.sources || {}
    const byProv = snap?.usage?.byProvider || {}

    const sumProv = (matcher) => {
      let tok = 0
      let turns = 0
      for (const [p, b] of Object.entries(byProv)) {
        if (!matcher.test(p)) continue
        tok += hsNum(b?.total)
        turns += hsNum(b?.turns)
      }
      return { tok, turns }
    }

    const items = [
      {
        key: 'deepseek',
        label: 'DeepSeek',
        data: sources.deepseek,
        today: sumProv(/deepseek/i),
        detail: (d) => {
          if (!d || (d.status !== 'ready' && d.status !== 'partial')) return d?.error || (d?.status === 'disabled' ? '已在控制中心关闭' : '未配置或未登录')
          const parts = []
          if (hsNum(d.toppedUp) > 0) parts.push(`充值 ¥${d.toppedUp}`)
          if (hsNum(d.granted) > 0) parts.push(`赠金 ¥${d.granted}`)
          return parts.join(' · ') || (d.source === 'account' ? '官方账号钱包' : 'API 可用余额')
        },
      },
      {
        key: 'aliyun',
        label: '阿里云',
        data: sources.aliyun,
        today: sumProv(/qwen|aliyun|bailian|dashscope/i),
        detail: (d) => {
          if (!d || (d.status !== 'ready' && d.status !== 'partial')) return d?.error || (d?.status === 'disabled' ? '已在控制中心关闭' : '未配置账单凭据')
          const parts = []
          if (hsNum(d.balance?.cash) > 0) parts.push(`现金 ¥${d.balance.cash}`)
          if (hsNum(d.coupons?.availableBalance) > 0) parts.push(`代金券 ¥${d.coupons.availableBalance}`)
          return parts.join(' · ') || 'BSS 账户可用余额'
        },
      },
      {
        key: 'kimi',
        label: 'Kimi',
        data: sources.kimi,
        today: sumProv(/kimi|moonshot/i),
        detail: (d) => {
          if (!d || (d.status !== 'ready' && d.status !== 'partial')) return d?.error || (d?.status === 'disabled' ? '已在控制中心关闭' : '未配置 API Key')
          const parts = []
          if (hsNum(d.cash) > 0) parts.push(`现金 ¥${d.cash}`)
          if (hsNum(d.voucher) > 0) parts.push(`券 ¥${d.voucher}`)
          return parts.join(' · ') || 'Moonshot 可用余额'
        },
      },
    ]

    const totalNum = items.reduce((s, it) => {
      const ok = it.data?.status === 'ready' || it.data?.status === 'partial'
      return s + (ok ? hsNum(it.data?.total) : 0)
    }, 0)

    return { snap, items, totalNum }
  }

  function renderCompactBalancesSide() {
    const { snap, items } = getBalanceChannels()
    const side = el('div', 'op-hs-side')

    const head = el('div', 'op-hs-side-head')
    const title = el('div', 'op-hs-side-title')
    title.appendChild(el('span', 'op-hs-side-dot'))
    title.appendChild(el('span', '', '实时余额'))
    const syncBtn = el('button', 'op-hs-mini-btn', '同步', { type: 'button', title: '立即刷新余额与统计' })
    syncBtn.addEventListener('click', () => {
      telemetryCtrl?.refresh?.(true)
      fetchStudioStats(true)
    })
    head.appendChild(title)
    head.appendChild(syncBtn)
    side.appendChild(head)

    const list = el('div', 'op-hs-side-list')
    for (const item of items) {
      const ok = item.data?.status === 'ready' || item.data?.status === 'partial'
      const card = el('div', 'op-hs-bal-mini', null, { 'data-source': item.key })
      const row = el('div', 'op-hs-bal-mini-row')
      const nameWrap = el('span', 'op-hs-bal-mini-name-wrap')
      nameWrap.appendChild(el('span', 'op-hs-bal-dot'))
      nameWrap.appendChild(el('span', 'op-hs-bal-mini-name', item.label))
      row.appendChild(nameWrap)
      row.appendChild(el('span', 'op-hs-bal-mini-amt', ok ? `¥${item.data.total}` : '—'))
      card.appendChild(row)
      card.appendChild(el('div', 'op-hs-bal-mini-sub', item.detail(item.data)))
      list.appendChild(card)
    }
    side.appendChild(list)

    const foot = el('div', 'op-hs-side-foot')
    const totalLabel = snap?.summary?.totalCny ? `合计 ¥${snap.summary.totalCny}` : '等待余额数据'
    foot.appendChild(el('span', 'op-hs-side-sum', totalLabel))
    const inspectBtn = el('button', 'op-hs-inspect-btn', '详情 ›', { type: 'button' })
    inspectBtn.addEventListener('click', () => {
      activeTab = 'balances'
      render()
    })
    foot.appendChild(inspectBtn)
    side.appendChild(foot)

    return side
  }

  function renderBalancesTab() {
    const { snap, items } = getBalanceChannels()
    const wrap = el('div', 'op-hs-balances')

    const bar = el('div', 'op-hs-bal-toolbar')
    const sumText = snap?.summary?.totalCny
      ? `可用总额 ¥${snap.summary.totalCny} · 今日消耗 ${hsFmtTokens(snap?.usage?.today?.total || 0)} tok`
      : '正在获取余额…'
    bar.appendChild(el('span', 'op-hs-bal-summary', sumText))
    const refreshBtn = el('button', 'op-hs-mini-btn', '刷新', { type: 'button' })
    refreshBtn.addEventListener('click', () => {
      telemetryCtrl?.refresh?.(true)
      fetchStudioStats(true)
    })
    bar.appendChild(refreshBtn)
    wrap.appendChild(bar)

    const grid = el('div', 'op-hs-bal-grid')
    for (const item of items) {
      const st = item.data?.status || 'loading'
      const ok = st === 'ready' || st === 'partial'
      const badgeMap = {
        ready: ['正常', 'ok'],
        partial: ['部分可用', 'warn'],
        disabled: ['已关闭', 'muted'],
        unconfigured: ['未配置', 'muted'],
        error: ['异常', 'err'],
        loading: ['查询中', 'muted'],
      }
      const [badgeText, badgeKind] = badgeMap[st] || ['未知', 'muted']

      const card = el('div', 'op-hs-bal-card', null, { 'data-source': item.key })
      const cHead = el('div', 'op-hs-bal-card-head')
      const nameWrap = el('span', 'op-hs-bal-mini-name-wrap')
      nameWrap.appendChild(el('span', 'op-hs-bal-dot'))
      nameWrap.appendChild(el('span', 'op-hs-bal-name', item.label))
      cHead.appendChild(nameWrap)
      if (st !== 'unconfigured') cHead.appendChild(el('span', 'op-hs-bal-badge', badgeText, { 'data-kind': badgeKind }))
      if (st === 'unconfigured') {
        const setup = el('button', 'op-hs-setup', '去配置 ›')
        setup.type = 'button'
        setup.addEventListener('click', () => options.onOpenDock?.('telemetry'))
        cHead.appendChild(setup)
      }
      card.appendChild(cHead)

      card.appendChild(el('div', 'op-hs-bal-value', ok ? `¥${item.data.total}` : '—'))

      card.appendChild(el('div', 'op-hs-bal-detail', item.detail(item.data)))
      const todayLine = item.today.tok > 0
        ? `今日 ${hsFmtTokens(item.today.tok)} tok · ${item.today.turns} 次调用`
        : '今日暂无调用记录'
      card.appendChild(el('div', 'op-hs-bal-foot', todayLine))
      grid.appendChild(card)
    }
    wrap.appendChild(grid)
    return wrap
  }

  function renderModelsTab(agg) {
    const wrap = el('div', 'op-hs-models-wrap', null, {
      'data-has-focus': focusedModelId ? '1' : '0',
    })
    const models = agg.models || []
    if (!models.length) {
      wrap.appendChild(el('div', 'op-hs-empty', loading ? '正在汇总本地模型消耗…' : '当前筛选范围内暂无模型用量记录'))
      return wrap
    }

    const columns = agg.modelDays || []
    const allIds = models.map((m) => m.id)
    for (const col of columns) {
      for (const k of Object.keys(col.models || {})) allIds.push(k)
    }
    if (focusedModelId && !allIds.includes(focusedModelId)) focusedModelId = ''

    const colors = resolveStudioModelColors(allIds)
    const isLight = doc.body?.getAttribute?.('data-op-effective-theme') === 'light'
    const colorOf = (id) => (isLight ? colors[id]?.light : colors[id]?.dark) || '#60A5FA'
    const totalAll = models.reduce((s, m) => s + m.tokens, 0)

    if (focusedModelId) {
      const rec = models.find((m) => m.id === focusedModelId)
      const pct = rec && totalAll > 0 ? `${((rec.tokens / totalAll) * 100).toFixed(1)}%` : ''
      const focusBar = el('div', 'op-hs-focus-bar')
      const info = el('span', 'op-hs-focus-info')
      const sw = el('span', 'op-hs-model-swatch')
      sw.style.background = colorOf(focusedModelId)
      info.appendChild(sw)
      info.appendChild(el('span', '', `聚焦模型：${focusedModelId}${rec ? ` (${hsFmtTokens(rec.tokens)}${pct ? ` · ${pct}` : ''})` : ''}`))
      const resetBtn = el('button', 'op-hs-focus-reset', '恢复全览', { type: 'button' })
      resetBtn.addEventListener('click', () => {
        focusedModelId = ''
        render()
      })
      focusBar.appendChild(info)
      focusBar.appendChild(resetBtn)
      wrap.appendChild(focusBar)
    }

    if (columns.length > 0) {
      const series = columns.map((col) => {
        if (focusedModelId) return hsNum(col.models?.[focusedModelId])
        return Object.values(col.models || {}).reduce((s, v) => s + hsNum(v), 0)
      })
      const dayTotals = columns.map((col) => Object.values(col.models || {}).reduce((s, v) => s + hsNum(v), 0))
      const peakDay = Math.max(1, ...dayTotals)
      const chartTop = peakDay * 1.12

      const chart = el('div', 'op-hs-chart')
      const plot = el('div', 'op-hs-chart-plot')

      // Y 轴刻度标签
      for (const ratio of [1, 0.5, 0]) {
        const tick = el('span', 'op-hs-chart-tick', ratio === 0 ? '0' : hsFmtTokens(chartTop * ratio))
        tick.style.bottom = `${ratio * 100}%`
        plot.appendChild(tick)
      }

      // 堆叠柱状列
      const bars = el('div', 'op-hs-chart-bars')
      for (let i = 0; i < columns.length; i += 1) {
        const col = columns[i]
        const colTotal = dayTotals[i]
        const colEl = el('div', 'op-hs-chart-col')
        colEl.style.height = `${Math.max(0, Math.min(100, (colTotal / chartTop) * 100)).toFixed(2)}%`
        const entries = Object.entries(col.models || {})
          .filter(([, v]) => v > 0)
          .sort((a, b) => b[1] - a[1])
        for (const [mId, val] of entries) {
          const seg = el('span', 'op-hs-chart-seg', null, {
            'data-model-id': mId,
            'data-focus': !focusedModelId ? 'none' : mId === focusedModelId ? 'active' : 'dim',
            title: `${hsFmtShortDate(col.date)} · ${mId} · ${hsFmtTokens(val)} tok`,
          })
          seg.style.height = `${colTotal > 0 ? ((val / colTotal) * 100).toFixed(2) : 0}%`
          seg.style.background = colorOf(mId)
          seg.addEventListener('click', () => {
            focusedModelId = focusedModelId === mId ? '' : mId
            render()
          })
          colEl.appendChild(seg)
        }
        bars.appendChild(colEl)
      }
      plot.appendChild(bars)

      // 平滑贝塞尔趋势曲线与网格线
      const spline = hsBuildSplinePath(series, chartTop)
      const svg = svgEl('svg', {
        class: 'op-hs-chart-svg',
        viewBox: '0 0 1000 150',
        preserveAspectRatio: 'none',
        'aria-hidden': 'true',
      })
      svg.appendChild(svgEl('line', { class: 'op-hs-chart-grid', x1: '0', y1: '75', x2: '1000', y2: '75' }))
      if (spline.areaD) {
        svg.appendChild(svgEl('path', {
          class: 'op-hs-chart-area',
          d: spline.areaD,
          fill: 'currentColor',
          'fill-opacity': '0.10',
        }))
      }
      if (spline.lineD) {
        svg.appendChild(svgEl('path', {
          class: 'op-hs-chart-line',
          d: spline.lineD,
          fill: 'none',
        }))
      }
      plot.appendChild(svg)

      // 峰值发光圆点
      let peakIdx = 0
      for (let i = 1; i < series.length; i += 1) {
        if (series[i] > series[peakIdx]) peakIdx = i
      }
      if (series[peakIdx] > 0 && spline.pts[peakIdx]) {
        const dot = el('span', 'op-hs-chart-peak')
        dot.style.left = `${(spline.pts[peakIdx][0] / 10).toFixed(2)}%`
        dot.style.bottom = `${((150 - spline.pts[peakIdx][1]) / 1.5).toFixed(2)}%`
        plot.appendChild(dot)
      }

      chart.appendChild(plot)

      // X 轴首/中/尾日期标签
      const axis = el('div', 'op-hs-chart-axis')
      const picks = columns.length === 1
        ? [0]
        : columns.length === 2
          ? [0, 1]
          : [0, Math.floor((columns.length - 1) / 2), columns.length - 1]
      for (const idx of picks) {
        const lbl = el('span', 'op-hs-chart-label', hsFmtShortDate(columns[idx].date))
        const pos = columns.length < 2 ? 50 : ((idx + 0.5) / columns.length) * 100
        lbl.style.left = `${pos.toFixed(1)}%`
        lbl.style.transform = idx === 0 ? 'none' : idx === columns.length - 1 ? 'translateX(-100%)' : 'translateX(-50%)'
        axis.appendChild(lbl)
      }
      chart.appendChild(axis)
      wrap.appendChild(chart)
    }

    // 模型明细列表
    const listEl = el('div', 'op-hs-models-list')
    const limit = modelsExpanded ? models.length : Math.min(6, models.length)
    for (let i = 0; i < limit; i += 1) {
      const m = models[i]
      const share = totalAll > 0 ? `${((m.tokens / totalAll) * 100).toFixed(1)}%` : '0%'
      const hitStr = m.cacheHitRate !== null ? `缓存 ${Math.round(m.cacheHitRate * 100)}%` : `${m.calls} 次`
      const row = el('div', 'op-hs-model-row', null, {
        'data-model-id': m.id,
        'data-focus': !focusedModelId ? 'none' : m.id === focusedModelId ? 'active' : 'dim',
        title: `点击聚焦 ${m.id} · 输入 ${hsFmtTokens(m.input)} / 输出 ${hsFmtTokens(m.output)}`,
      })
      const sw = el('span', 'op-hs-model-swatch')
      sw.style.background = colorOf(m.id)
      row.appendChild(sw)
      row.appendChild(el('span', 'op-hs-model-name', m.id))
      row.appendChild(el('span', 'op-hs-model-meta', `${hsFmtTokens(m.tokens)} · ${hitStr}`))
      row.appendChild(el('span', 'op-hs-model-share', share))
      row.addEventListener('click', () => {
        focusedModelId = focusedModelId === m.id ? '' : m.id
        render()
      })
      listEl.appendChild(row)
    }
    wrap.appendChild(listEl)

    if (models.length > 6) {
      const moreBtn = el('button', 'op-hs-models-more', modelsExpanded ? '收起多余模型' : `展开全部 ${models.length} 个模型`, { type: 'button' })
      moreBtn.addEventListener('click', () => {
        modelsExpanded = !modelsExpanded
        render()
      })
      wrap.appendChild(moreBtn)
    }

    return wrap
  }

  function renderOverviewMain(agg) {
    const frag = el('div', 'op-hs-overview-main')
    const isSkel = loading && records.length === 0

    const subPct = agg.tokens > 0 && agg.subagentTokens > 0
      ? Math.round((agg.subagentTokens / agg.tokens) * 100)
      : 0
    const tokenSub = agg.subagentTokens > 0
      ? `主会话 ${100 - subPct}% · 子代理 ${subPct}%`
      : '仅本地'
    const sessSub = agg.subagentSessions > 0
      ? `主会话 ${agg.mainSessions} · 子代理 ${agg.subagentSessions}`
      : '本地已保存'
    const cacheText = agg.cacheHitRate !== null ? `${(agg.cacheHitRate * 100).toFixed(1)}%` : '—'
    const cacheTitle = agg.cacheHitRate !== null
      ? `缓存读取 ${hsFmtTokens(agg.cacheReadTokens)} / 总输入 ${hsFmtTokens(agg.totalInput)}`
      : '暂无缓存统计'

    const kpis = [
      ['sessions', '会话数', hsFmtCount(agg.sessions), sessSub, `共 ${agg.sessions} 个会话`],
      ['calls', '消息数', hsFmtCount(agg.calls), '', `共 ${hsFmtCount(agg.calls)} 次模型响应`],
      ['tokens', metricMode === 'billable' ? '计费 Token' : 'Token 总量', hsFmtTokens(agg.tokens), tokenSub, `${hsFmtCount(agg.tokens)} Token`],
      ['days', '活跃天数', hsFmtCount(agg.activeDays), '', `统计范围内活跃 ${agg.activeDays} 天`],
      ['cache', '缓存命中率', cacheText, '仅本地', cacheTitle],
      ['model', '最常用模型', agg.favoriteModel, '', agg.favoriteModel],
    ]

    const statsGrid = el('div', 'op-hs-stats')
    for (const [key, label, value, sub, tip] of kpis) {
      const cell = el('div', 'op-hs-stat', null, {
        'data-stat': key,
        ...(isSkel ? { 'data-skeleton': '1' } : {}),
        title: isSkel ? '' : tip,
      })
      cell.appendChild(el('span', 'op-hs-stat-label', label))
      cell.appendChild(el('span', 'op-hs-stat-value', isSkel ? '' : value))
      if (!isSkel && sub) {
        cell.appendChild(el('span', 'op-hs-stat-sub', sub))
      }
      statsGrid.appendChild(cell)
    }
    frag.appendChild(statsGrid)

    // 182 天活动热力图 + 悬停胶囊提示
    const heat = el('div', 'op-hs-heat', null, isSkel ? { 'data-skeleton': '1' } : null)
    const tipEl = el('div', 'op-hs-heat-tip', '', { 'aria-hidden': 'true' })
    for (const c of agg.grid.cells) {
      const tipText = isSkel
        ? ''
        : `${hsFmtShortDate(c.date)} — ${hsFmtTokens(c.tokens)} Token${c.calls > 0 ? ` · ${c.calls} 条消息` : ''}`
      const cell = el('span', 'op-hs-heat-cell', null, {
        'data-level': String(isSkel ? 0 : c.level),
        ...(tipText ? { 'data-tip': tipText, 'aria-label': tipText } : {}),
      })
      heat.appendChild(cell)
    }
    heat.appendChild(tipEl)

    heat.addEventListener('mouseover', (ev) => {
      const cell = ev.target?.closest?.('.op-hs-heat-cell')
      const tip = cell?.getAttribute?.('data-tip')
      if (!cell || !tip) return
      tipEl.textContent = tip
      const gW = heat.clientWidth || 480
      const cL = cell.offsetLeft || 0
      const cT = cell.offsetTop || 0
      const cW = cell.offsetWidth || 10
      const estW = Math.max(108, Math.min(240, tip.length * 7.2 + 18))
      const left = Math.max(0, Math.min(gW - estW, cL + (cW - estW) * 0.5))
      const top = cT >= 32 ? cT - 30 : cT + (cell.offsetHeight || 10) + 6
      tipEl.style.transform = `translate3d(${Math.round(left)}px, ${Math.round(top)}px, 0)`
      tipEl.setAttribute('data-shown', '1')
    })
    heat.addEventListener('mouseleave', () => {
      tipEl.removeAttribute('data-shown')
    })
    frag.appendChild(heat)

    // 底部趣味名著换算（点击可切换下一本书）
    if (!isSkel && agg.funBook) {
      const funEl = el('button', 'op-hs-fun', agg.funBook, {
        type: 'button',
        title: '点击换一本名著对照',
      })
      funEl.addEventListener('click', () => {
        bookPick = (bookPick + 0.173) % 1
        render()
      })
      frag.appendChild(funEl)
    }

    return frag
  }

  function render() {
    if (disposed) return
    const agg = aggregateStudioRollup(records, {
      rangeId: activeRange,
      workspace: activeWorkspace,
      metricMode,
      bookPick,
    })
    if (activeWorkspace !== 'all' && agg.workspaces.length && !agg.workspaces.some((w) => w.id === activeWorkspace)) {
      activeWorkspace = 'all'
      return render()
    }

    if (isExpanded) {
      seatEl.setAttribute('data-expanded', '1')
      panelEl.setAttribute('data-expanded', '1')
    } else {
      seatEl.removeAttribute('data-expanded')
      panelEl.removeAttribute('data-expanded')
    }

    bodyEl.replaceChildren()

    // 顶部头部：左侧 Tab + 右侧筛选与展开控制
    const head = el('div', 'op-hs-head')
    const headLeft = el('div', 'op-hs-head-left')
    const tabs = el('div', 'op-hs-tabs', null, { role: 'tablist' })
    for (const [id, label] of [
      ['overview', '概览'],
      ['models', '模型'],
      ['balances', '余额'],
    ]) {
      const btn = el('button', 'op-hs-tab', label, {
        type: 'button',
        role: 'tab',
        'data-tab': id,
        ...(activeTab === id ? { 'data-active': '1', 'aria-selected': 'true' } : { 'aria-selected': 'false' }),
      })
      btn.addEventListener('click', () => {
        if (activeTab === id) return
        activeTab = id
        if (id !== 'models') focusedModelId = ''
        if (id === 'balances') telemetryCtrl?.refresh?.(false)
        render()
      })
      tabs.appendChild(btn)
    }
    headLeft.appendChild(tabs)

    const headRight = el('div', 'op-hs-head-right')
    if (activeTab !== 'balances') {
      // 项目下拉筛选
      const wsSelect = el('select', 'op-hs-ws-select', null, { 'aria-label': '按项目筛选' })
      const optAll = el('option', '', '全部项目')
      optAll.value = 'all'
      wsSelect.appendChild(optAll)
      for (const ws of agg.workspaces) {
        const opt = el('option', '', `${ws.id} (${hsFmtTokens(ws.tokens)})`)
        opt.value = ws.id
        wsSelect.appendChild(opt)
      }
      wsSelect.value = activeWorkspace
      wsSelect.addEventListener('change', () => {
        activeWorkspace = wsSelect.value || 'all'
        render()
      })
      headRight.appendChild(wsSelect)

      // 总计 / 计费 切换胶囊
      const metricGroup = el('div', 'op-hs-pill-group', null, { role: 'group', 'aria-label': 'Token 口径' })
      for (const [mId, mLabel, mTip] of [
        ['all', '总计', '统计全部 Token 用量（含缓存读取）'],
        ['billable', '计费', '不含缓存读取（Cache Read）'],
      ]) {
        const mBtn = el('button', 'op-hs-pill-btn', mLabel, {
          type: 'button',
          'data-metric': mId,
          title: mTip,
          ...(metricMode === mId ? { 'data-active': '1', 'aria-pressed': 'true' } : { 'aria-pressed': 'false' }),
        })
        mBtn.addEventListener('click', () => {
          if (metricMode === mId) return
          metricMode = mId
          try { storage?.setItem?.(HS_METRIC_STORAGE_KEY, metricMode) } catch { /* 忽略 */ }
          render()
        })
        metricGroup.appendChild(mBtn)
      }
      headRight.appendChild(metricGroup)

      // 全部 / 30 天 / 7 天 切换胶囊
      const rangeGroup = el('div', 'op-hs-pill-group', null, { role: 'group', 'aria-label': '时间范围' })
      for (const r of HS_RANGES) {
        const rBtn = el('button', 'op-hs-pill-btn', r.label, {
          type: 'button',
          'data-range': r.id,
          ...(activeRange === r.id ? { 'data-active': '1', 'aria-pressed': 'true' } : { 'aria-pressed': 'false' }),
        })
        rBtn.addEventListener('click', () => {
          if (activeRange === r.id) return
          activeRange = r.id
          render()
        })
        rangeGroup.appendChild(rBtn)
      }
      headRight.appendChild(rangeGroup)
    }

    // 双栏展开/收起切换按钮
    const expBtn = el('button', 'op-hs-exp-btn', isExpanded ? '⤡' : '⤢', {
      type: 'button',
      'aria-expanded': isExpanded ? 'true' : 'false',
      title: isExpanded ? '收起紧凑视图' : '展开双栏视图（并排显示余额）',
    })
    expBtn.addEventListener('click', () => {
      isExpanded = !isExpanded
      try { storage?.setItem?.(HS_EXPAND_STORAGE_KEY, isExpanded ? '1' : '0') } catch { /* 忽略 */ }
      render()
    })
    headRight.appendChild(expBtn)

    head.appendChild(headLeft)
    head.appendChild(headRight)
    bodyEl.appendChild(head)

    if (activeTab === 'balances') {
      bodyEl.appendChild(renderBalancesTab())
      return
    }
    if (activeTab === 'models') {
      bodyEl.appendChild(renderModelsTab(agg))
      return
    }

    const overviewMain = renderOverviewMain(agg)
    if (isExpanded) {
      const split = el('div', 'op-hs-split')
      split.appendChild(overviewMain)
      split.appendChild(renderCompactBalancesSide())
      bodyEl.appendChild(split)
    } else {
      bodyEl.appendChild(overviewMain)
    }
  }

  function syncMount() {
    syncRaf = 0
    if (disposed) return
    const enabled = prefsCtrl?.get?.()?.homeStudio !== false
    if (!enabled) {
      if (seatEl.isConnected) seatEl.remove()
      clearHeroMarks()
      return
    }
    const anchor = findHeroMountAnchor(doc)
    if (!anchor) {
      if (seatEl.isConnected) seatEl.remove()
      clearHeroMarks()
      return
    }
    if (markedHeroRoot && markedHeroRoot !== anchor.heroRoot) {
      markedHeroRoot.removeAttribute?.('data-op-hero-studio-root')
    }
    markedHeroRoot = anchor.heroRoot || null
    markedHeroRoot?.setAttribute?.('data-op-hero-studio-root', '1')

    if (markedStack && markedStack !== anchor.parent) {
      markedStack.removeAttribute?.('data-op-hero-studio')
    }
    markedStack = anchor.parent
    markedStack?.setAttribute?.('data-op-hero-studio', '1')

    if (markedHeadline && markedHeadline !== anchor.heroShell) {
      markedHeadline.removeAttribute?.('data-op-hero-headline')
    }
    markedHeadline = anchor.heroShell || null
    markedHeadline?.setAttribute?.('data-op-hero-headline', '1')

    const nextBottomAnchor = anchor.wsRow || anchor.cardBranch || null
    if (markedBottomAnchor && markedBottomAnchor !== nextBottomAnchor) {
      markedBottomAnchor.removeAttribute?.('data-op-hero-dock-bottom')
    }
    markedBottomAnchor = nextBottomAnchor
    markedBottomAnchor?.setAttribute?.('data-op-hero-dock-bottom', '1')

    const wasConnected = seatEl.isConnected
    if (!wasConnected || seatEl.parentNode !== anchor.parent || seatEl.nextSibling !== anchor.before) {
      anchor.parent.insertBefore(seatEl, anchor.before)
    }
    if (!wasConnected || !bodyEl.children?.length) {
      if (!wasConnected) bookPick = Math.random()
      render()
      fetchStudioStats(false)
    }
  }

  function scheduleSync() {
    if (disposed || syncRaf) return
    if (typeof win?.requestAnimationFrame === 'function') {
      syncRaf = win.requestAnimationFrame(syncMount)
    } else {
      syncMount()
    }
  }

  const onKeyDown = (ev) => {
    if (ev?.key === 'Escape' && focusedModelId && seatEl.isConnected) {
      focusedModelId = ''
      render()
    }
  }

  const MO = win?.MutationObserver ?? (typeof MutationObserver !== 'undefined' ? MutationObserver : null)
  let observer = null
  if (MO && doc.body) {
    observer = new MO(() => scheduleSync())
    try {
      observer.observe(doc.body, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ['data-phase', 'data-content-phase'],
      })
    } catch { observer = null }
  }

  const unsubPrefs = prefsCtrl?.subscribe?.(() => {
    scheduleSync()
    if (seatEl.isConnected) render()
  })
  const unsubTel = telemetryCtrl?.subscribe?.(() => {
    if (seatEl.isConnected && (activeTab === 'balances' || isExpanded)) {
      render()
    }
  })

  const unsubAura = options.auraCtrl?.subscribe?.((phase) => {
    if (phase === 'hero') scheduleSync()
    else syncMount()
  })

  // 轻量保活轮询：防止宿主在切换会话时通过非 data-phase 属性/样式显隐切换导致漏挂
  let keepAliveTimer = null
  if (typeof setInterval === 'function') {
    keepAliveTimer = setInterval(() => {
      if (disposed || doc.hidden) return
      const want = prefsCtrl?.get?.()?.homeStudio !== false
      if (!want) {
        if (seatEl.isConnected) syncMount()
        return
      }
      if (!seatEl.isConnected) {
        syncMount()
        return
      }
      if (markedHeroRoot && !markedHeroRoot.isConnected) {
        syncMount()
      }
    }, 700)
    keepAliveTimer?.unref?.()
  }

  const onWinFocus = () => {
    if (!disposed) scheduleSync()
  }
  win?.addEventListener?.('focus', onWinFocus)

  doc.addEventListener?.('keydown', onKeyDown)
  syncMount()

  function dispose() {
    if (disposed) return
    disposed = true
    if (syncRaf && win?.cancelAnimationFrame) win.cancelAnimationFrame(syncRaf)
    if (keepAliveTimer) {
      clearInterval(keepAliveTimer)
      keepAliveTimer = null
    }
    observer?.disconnect?.()
    unsubPrefs?.()
    unsubTel?.()
    unsubAura?.()
    win?.removeEventListener?.('focus', onWinFocus)
    doc.removeEventListener?.('keydown', onKeyDown)
    clearHeroMarks()
    seatEl.remove()
  }

  return {
    dispose,
    refresh: () => fetchStudioStats(true),
    sync: syncMount,
    getElement: () => seatEl,
  }
}
