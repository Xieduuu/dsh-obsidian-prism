/**
 * 黑曜棱镜外观偏好配置存储模块。
 * 采用严格字段白名单校验并持久化到 <DSH_HOME>/dsh-obsidian-prism/prefs.json。
 */
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises'
import { homedir } from 'node:os'
import { dirname, join } from 'node:path'

/** 所有支持的偏好默认值（与客户端 prefs.js 保持一一对应）。 */
export const DEFAULT_PREFS = Object.freeze({
  palette: 'obsidian',          // obsidian | warm | crystal | alabaster | host
  themeOverride: 'auto',        // auto | dark | light
  accentTone: 'follow',         // follow | cobalt | iris | amber | mono
  cornerStyle: 'soft',          // sharp | balanced | soft
  ambientIntensity: 100,        // 0 | 35 | 70 | 100
  darkAura: 'subtle',           // off | subtle | balanced | vivid
  prismRim: true,               // 输入框/卡片鼠标追光棱镜描边
  convAura: true,               // 对话区状态极光
  homeStudio: true,             // 首页 Studio 布局与 KPI 卡片
  homeRipple: true,             // 首页背景水波纹/极光
  smoothCaret: true,            // 丝滑输入光标
  streamFade: true,             // 流式文本柔和淡入
  codexFlow: true,              // 无边框简洁消息流与静谧绿轨 Diff
  mascot: 'deepy',              // deepy | off（旧值 prism / crab 自动迁移为 deepy）
  telemetryPill: true,          // 三源余额光学遥测胶囊
  prismModelPicker: true,       // 棱镜晶体矩阵模型选择器与切面水晶思考条
  proseFont: 'default',         // default | anthropic-serif | noto-serif | system
  codeFont: 'default',          // default | jetbrains | cascadia | sfmono
  performanceMode: 'balanced',  // balanced | performance | quality
  sourceDeepSeek: true,         // 启用 DeepSeek 余额查询
  sourceAliyun: true,           // 启用阿里云余额/代金券查询
  sourceKimi: true,             // 启用 Kimi 余额查询
})

const ENUMS = {
  palette: new Set(['obsidian', 'warm', 'crystal', 'alabaster', 'host']),
  themeOverride: new Set(['auto', 'dark', 'light']),
  accentTone: new Set(['follow', 'cobalt', 'iris', 'amber', 'mono']),
  cornerStyle: new Set(['sharp', 'balanced', 'soft']),
  darkAura: new Set(['off', 'subtle', 'balanced', 'vivid']),
  mascot: new Set(['off', 'deepy']),
  proseFont: new Set(['default', 'anthropic-serif', 'noto-serif', 'system']),
  codeFont: new Set(['default', 'jetbrains', 'cascadia', 'sfmono']),
  performanceMode: new Set(['balanced', 'performance', 'quality']),
}

const AMBIENT_LEVELS = new Set([0, 35, 70, 100])

/** 校验并清洗偏好补丁对象，仅接受白名单键与合法取值。 */
export function sanitizePrefsPatch(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) return {}
  const clean = {}
  for (const [key, value] of Object.entries(input)) {
    if (!Object.hasOwn(DEFAULT_PREFS, key)) continue
    if (key === 'ambientIntensity') {
      const n = Number(value)
      if (AMBIENT_LEVELS.has(n)) clean[key] = n
      continue
    }
    if (key === 'mascot' && (value === 'prism' || value === 'crab')) {
      clean[key] = 'deepy'
      continue
    }
    if (Object.hasOwn(ENUMS, key)) {
      if (typeof value === 'string' && ENUMS[key].has(value)) clean[key] = value
      continue
    }
    if (typeof DEFAULT_PREFS[key] === 'boolean' && typeof value === 'boolean') {
      clean[key] = value
    }
  }
  return clean
}

/** 偏好与凭据共用宿主数据目录。 */
export function resolveDataDir(ctx) {
  const resolvePath = ctx?.get?.('dshHomePath')
  return typeof resolvePath === 'function'
    ? resolvePath('dsh-obsidian-prism')
    : join(process.env.DSH_HOME || join(homedir(), '.dsh'), 'dsh-obsidian-prism')
}

/** 创建偏好存储管理器（支持测试注入自定义文件路径）。 */
export function createPrefsStore(ctx, options = {}) {
  function resolveFile() {
    if (options.filePath) return options.filePath
    return join(resolveDataDir(ctx), 'prefs.json')
  }

  let cache = null

  async function load() {
    if (cache) return { ...cache }
    const file = resolveFile()
    try {
      const raw = JSON.parse(await readFile(file, 'utf8'))
      cache = { ...DEFAULT_PREFS, ...sanitizePrefsPatch(raw) }
    } catch {
      cache = { ...DEFAULT_PREFS }
    }
    return { ...cache }
  }

  async function update(patch) {
    const current = await load()
    const clean = sanitizePrefsPatch(patch)
    const next = { ...current, ...clean }
    const file = resolveFile()
    await mkdir(dirname(file), { recursive: true })
    const tmp = `${file}.tmp-${process.pid}-${Date.now()}`
    await writeFile(tmp, JSON.stringify(next, null, 2) + '\n', 'utf8')
    await rename(tmp, file)
    cache = next
    return { ...next }
  }

  return { load, update }
}
