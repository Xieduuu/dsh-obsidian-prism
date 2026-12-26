/**
 * 本地会话 Token 消耗增量统计模块。
 * 按 mtimeMs + size 缓存已解压解析过的 session.v4.jsonl.zstd 文件：
 * - collectToday：汇总今日 Token 消耗与按 Provider / Model 细分消耗；
 * - collectStudioStats：全历史按会话与日期（YYYY-MM-DD）聚合，供首页 Studio 统计仪表盘实时过滤。
 */
import { readdir, readFile, stat } from 'node:fs/promises'
import { homedir } from 'node:os'
import { basename, join } from 'node:path'
import { promisify } from 'node:util'
import * as zlib from 'node:zlib'

const MAX_COMPRESSED_BYTES = 32 * 1024 * 1024
const MAX_DECOMPRESSED_BYTES = 96 * 1024 * 1024

function num(v) {
  return typeof v === 'number' && Number.isFinite(v) && v >= 0 ? v : 0
}

function emptyBucket() {
  return { input: 0, output: 0, cacheRead: 0, cacheWrite: 0, total: 0, turns: 0 }
}

function addInto(target, delta) {
  target.input += delta.input
  target.output += delta.output
  target.cacheRead += delta.cacheRead
  target.cacheWrite += delta.cacheWrite
  target.total += delta.total
  target.turns += delta.turns
}

function pad2(n) {
  return n < 10 ? `0${n}` : String(n)
}

/** 将时间戳转为本地日期键 YYYY-MM-DD。 */
export function formatLocalDayKey(ms) {
  const d = new Date(ms)
  if (!Number.isFinite(d.getTime())) return ''
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`
}

/** 将 dsh 工作区路径或编码目录名归一化为可读项目名。 */
export function extractWorkspaceName(cwd, fallbackDirName = '') {
  const rawCwd = typeof cwd === 'string' ? cwd.trim() : ''
  if (rawCwd) {
    const clean = rawCwd.replace(/[\\/]+$/, '')
    const base = basename(clean.replaceAll('\\', '/'))
    if (base) {
      if (/^(?:deepseek-harness-)?default-workspace$/i.test(base)) return '默认工作区'
      return base
    }
  }
  const rawDir = String(fallbackDirName || '').replace(/^--+|--+$/g, '')
  if (!rawDir) return '未命名工作区'
  // 解码 dsh 目录编码中的 ~XXXX 十六进制 Unicode
  const decoded = rawDir.replace(/~([0-9A-Fa-f]{4})/g, (_, hex) => {
    const code = Number.parseInt(hex, 16)
    return Number.isFinite(code) ? String.fromCharCode(code) : _
  })
  if (/deepseek-harness-default-workspace|default-workspace/i.test(decoded)) return '默认工作区'
  const parts = decoded.split('-').filter(Boolean)
  return parts[parts.length - 1] || decoded
}

/** 解析单条 assistant/message 日志记录并折入今日统计桶。 */
export function foldAssistantRecord(acc, record, dayStartMs) {
  if (!record || record.type !== 'assistant/message') return
  if (typeof record.time === 'number' && record.time < dayStartMs) return
  const u = record.data?.usage
  if (!u || typeof u !== 'object') return

  const input = num(u.inputTokens ?? u.promptTokens)
  const output = num(u.outputTokens ?? u.completionTokens)
  const cacheRead = num(u.cacheReadTokens)
  const cacheWrite = num(u.cacheWriteTokens)
  const rawTotal = num(u.totalTokens)
  const total = rawTotal > 0 ? rawTotal : input + output + cacheRead + cacheWrite

  const delta = { input, output, cacheRead, cacheWrite, total, turns: 1 }
  addInto(acc.today, delta)

  const src = record.data?.message?.source || {}
  const provider = String(src.provider || 'unknown')
  const model = String(src.model || 'unknown')
  if (!acc.byProvider[provider]) acc.byProvider[provider] = emptyBucket()
  addInto(acc.byProvider[provider], delta)

  const modelKey = `${provider}/${model}`
  if (!acc.byModel[modelKey]) {
    acc.byModel[modelKey] = { provider, model, ...emptyBucket() }
  }
  addInto(acc.byModel[modelKey], delta)
}

/**
 * 解析完整会话 JSONL 文本，生成按日期与模型分组的精简会话记录。
 * 供首页 Studio 统计仪表盘在客户端瞬时按项目、口径与时间范围聚合。
 */
export function parseSessionTextForStudio(text, fallbackMeta = {}) {
  const rec = {
    id: String(fallbackMeta.sessionId || ''),
    workspace: extractWorkspaceName('', fallbackMeta.workspaceDir || ''),
    subagent: false,
    createdAt: 0,
    calls: 0,
    days: {},
  }
  const fallbackMs = num(fallbackMeta.mtimeMs)

  for (const line of String(text || '').split('\n')) {
    if (!line) continue
    if (!line.includes('"session"') && !line.includes('assistant/message')) continue
    let obj
    try {
      obj = JSON.parse(line)
    } catch {
      continue
    }
    if (obj?.type === 'session') {
      if (obj.id) rec.id = String(obj.id)
      if (obj.cwd) rec.workspace = extractWorkspaceName(obj.cwd, fallbackMeta.workspaceDir || '')
      if (Number(obj.delegationDepth) > 0) rec.subagent = true
      const ts = typeof obj.createdAt === 'number'
        ? obj.createdAt
        : (typeof obj.createdAt === 'string' ? Date.parse(obj.createdAt) : 0)
      if (Number.isFinite(ts) && ts > 0) rec.createdAt = ts
      continue
    }
    if (obj?.type !== 'assistant/message') continue
    const u = obj.data?.usage
    if (!u || typeof u !== 'object') continue

    const input = num(u.inputTokens ?? u.promptTokens)
    const output = num(u.outputTokens ?? u.completionTokens)
    const cacheRead = num(u.cacheReadTokens)
    const cacheWrite = num(u.cacheWriteTokens)
    const rawTotal = num(u.totalTokens)
    const total = rawTotal > 0 ? rawTotal : input + output + cacheRead + cacheWrite
    if (total <= 0 && input <= 0 && output <= 0) continue

    const msgTime = num(obj.time) || rec.createdAt || fallbackMs
    const dayKey = msgTime > 0 ? formatLocalDayKey(msgTime) : ''
    if (!dayKey) continue

    const day = rec.days[dayKey] || (rec.days[dayKey] = {
      input: 0,
      output: 0,
      cacheRead: 0,
      cacheWrite: 0,
      total: 0,
      calls: 0,
      models: {},
    })
    day.input += input
    day.output += output
    day.cacheRead += cacheRead
    day.cacheWrite += cacheWrite
    day.total += total
    day.calls += 1
    rec.calls += 1

    const src = obj.data?.message?.source || {}
    const provider = String(src.provider || 'unknown')
    const model = String(src.model || 'unknown')
    const modelKey = `${provider}/${model}`
    const mBucket = day.models[modelKey] || (day.models[modelKey] = {
      provider,
      model,
      input: 0,
      output: 0,
      cacheRead: 0,
      cacheWrite: 0,
      total: 0,
      calls: 0,
    })
    mBucket.input += input
    mBucket.output += output
    mBucket.cacheRead += cacheRead
    mBucket.cacheWrite += cacheWrite
    mBucket.total += total
    mBucket.calls += 1
  }

  return rec
}

/** 创建带文件 mtime 缓存的今日与全历史 Token 统计器。 */
export function createTokenUsageTracker(options = {}) {
  const todayFileCache = new Map()
  const studioFileCache = new Map()
  const unpack = typeof zlib.zstdDecompress === 'function' ? promisify(zlib.zstdDecompress) : null

  function resolveSessionsDir(ctx) {
    if (options.sessionsDir) return options.sessionsDir
    const resolvePath = ctx?.get?.('dshHomePath')
    if (typeof resolvePath === 'function') return resolvePath('sessions')
    return join(process.env.DSH_HOME || join(homedir(), '.dsh'), 'sessions')
  }

  /** 读取今日所有活跃会话文件的 Token 汇总。 */
  async function collectToday(ctx, nowMs = Date.now()) {
    const start = new Date(nowMs)
    start.setHours(0, 0, 0, 0)
    const dayStartMs = start.getTime()

    const summary = {
      today: emptyBucket(),
      byProvider: {},
      byModel: {},
      partial: false,
      updatedAt: nowMs,
    }

    if (!unpack) {
      summary.partial = true
      return summary
    }

    const baseDir = resolveSessionsDir(ctx)
    let workspaces
    try {
      workspaces = await readdir(baseDir, { withFileTypes: true })
    } catch {
      return summary
    }

    for (const ws of workspaces) {
      if (!ws.isDirectory()) continue
      const wsDir = join(baseDir, ws.name)
      let sessions
      try {
        sessions = await readdir(wsDir, { withFileTypes: true })
      } catch {
        continue
      }
      for (const sess of sessions) {
        if (!sess.isDirectory() || !sess.name.startsWith('session-')) continue
        const filePath = join(wsDir, sess.name, 'session.v4.jsonl.zstd')
        try {
          const info = await stat(filePath)
          if (info.mtimeMs < dayStartMs) continue
          const stamp = `${dayStartMs}/${info.mtimeMs}/${info.size}`
          let part = todayFileCache.get(filePath)
          if (part?.stamp !== stamp) {
            if (info.size > MAX_COMPRESSED_BYTES) {
              summary.partial = true
              continue
            }
            const raw = await unpack(await readFile(filePath), { maxOutputLength: MAX_DECOMPRESSED_BYTES })
            part = {
              stamp,
              today: emptyBucket(),
              byProvider: {},
              byModel: {},
            }
            const text = raw.toString('utf8')
            for (const line of text.split('\n')) {
              if (!line || !line.includes('assistant/message')) continue
              try {
                foldAssistantRecord(part, JSON.parse(line), dayStartMs)
              } catch { /* 跳过单行损坏日志 */ }
            }
            todayFileCache.set(filePath, part)
          }
          addInto(summary.today, part.today)
          for (const [prov, bucket] of Object.entries(part.byProvider)) {
            if (!summary.byProvider[prov]) summary.byProvider[prov] = emptyBucket()
            addInto(summary.byProvider[prov], bucket)
          }
          for (const [mKey, bucket] of Object.entries(part.byModel)) {
            if (!summary.byModel[mKey]) {
              summary.byModel[mKey] = { provider: bucket.provider, model: bucket.model, ...emptyBucket() }
            }
            addInto(summary.byModel[mKey], bucket)
          }
        } catch (err) {
          if (err?.code !== 'ENOENT') summary.partial = true
        }
      }
    }

    if (todayFileCache.size > 512) {
      for (const [k, v] of todayFileCache) {
        if (!String(v.stamp).startsWith(`${dayStartMs}/`)) todayFileCache.delete(k)
      }
    }
    return summary
  }

  /** 读取全历史本地会话的按日统计记录，供首页 Studio 统计仪表盘消费。 */
  async function collectStudioStats(ctx, nowMs = Date.now()) {
    const result = {
      ok: true,
      generatedAt: nowMs,
      records: [],
      partial: false,
    }

    if (!unpack) {
      result.partial = true
      return result
    }

    const baseDir = resolveSessionsDir(ctx)
    let workspaces
    try {
      workspaces = await readdir(baseDir, { withFileTypes: true })
    } catch {
      return result
    }

    const liveFiles = new Set()

    for (const ws of workspaces) {
      if (!ws.isDirectory()) continue
      const wsDir = join(baseDir, ws.name)
      let sessions
      try {
        sessions = await readdir(wsDir, { withFileTypes: true })
      } catch {
        continue
      }
      for (const sess of sessions) {
        if (!sess.isDirectory() || !sess.name.startsWith('session-')) continue
        const filePath = join(wsDir, sess.name, 'session.v4.jsonl.zstd')
        try {
          const info = await stat(filePath)
          liveFiles.add(filePath)
          const stamp = `${info.mtimeMs}/${info.size}`
          let cached = studioFileCache.get(filePath)
          if (cached?.stamp !== stamp) {
            if (info.size > MAX_COMPRESSED_BYTES) {
              result.partial = true
              continue
            }
            const raw = await unpack(await readFile(filePath), { maxOutputLength: MAX_DECOMPRESSED_BYTES })
            const rec = parseSessionTextForStudio(raw.toString('utf8'), {
              sessionId: sess.name,
              workspaceDir: ws.name,
              mtimeMs: info.mtimeMs,
            })
            cached = { stamp, rec }
            studioFileCache.set(filePath, cached)
          }
          if (cached.rec && (cached.rec.calls > 0 || Object.keys(cached.rec.days).length > 0)) {
            result.records.push(cached.rec)
          }
        } catch (err) {
          if (err?.code !== 'ENOENT') result.partial = true
        }
      }
    }

    // 清理已从磁盘删除的会话缓存
    for (const key of studioFileCache.keys()) {
      if (!liveFiles.has(key)) studioFileCache.delete(key)
    }

    return result
  }

  return { collectToday, collectStudioStats }
}
