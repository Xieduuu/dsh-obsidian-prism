/**
 * 本地回环 HTTP 鉴权与响应辅助模块。
 * 所有插件端点均强制本机回环 + 同源校验；敏感接口可进一步要求宿主 connection 服务放行。
 */
import { isIPv4 } from 'node:net'

/** 判断 TCP 对端地址是否为本机回环地址（兼容 IPv4 映射 IPv6）。 */
export function isLoopbackAddress(address = '') {
  const ip = String(address).replace(/^::ffff:/i, '')
  return address === '::1' || (isIPv4(ip) && ip.startsWith('127.'))
}

/** 校验请求是否来自合法本机回环同源浏览器或本机脚本。 */
export function isLocalOriginAllowed(req) {
  if (!isLoopbackAddress(req?.socket?.remoteAddress)) return false
  const headers = req.headers || {}
  const host = headers.host
  const origin = headers.origin
  const site = headers['sec-fetch-site']
  if (typeof host !== 'string' || !/^(localhost|127(?:\.\d{1,3}){3}|\[::1\])(:\d+)?$/i.test(host)) {
    return false
  }
  if (site !== undefined && site !== 'same-origin' && site !== 'none') {
    return false
  }
  try {
    const url = new URL((req.socket?.encrypted ? 'https://' : 'http://') + host)
    const hostOk = url.hostname === 'localhost' || url.hostname === '[::1]' || isLoopbackAddress(url.hostname)
    return hostOk && (origin === undefined || origin === url.origin)
  } catch {
    return false
  }
}

/**
 * 统一请求拒绝检查。
 * @param {object} ctx Cordis 上下文。
 * @param {import('node:http').IncomingMessage} req 请求对象。
 * @param {{requireHostTrust?: boolean}} [options] 是否要求存在宿主 connection 鉴权服务。
 * @returns {number | undefined} 若拒绝则返回 HTTP 状态码（401/403），放行返回 undefined。
 */
export function checkRequestRejection(ctx, req, options = {}) {
  if (!isLocalOriginAllowed(req)) return 403
  const conn = ctx?.get?.('connection') ?? ctx?.connection
  if (typeof conn?.requestRejection === 'function') {
    return conn.requestRejection(req)
  }
  if (options.requireHostTrust) return 403
  return undefined
}

/** 发送无缓存 JSON 响应。 */
export function sendJson(res, status, payload, extraHeaders = {}) {
  const body = Buffer.from(JSON.stringify(payload), 'utf8')
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': String(body.byteLength),
    'Cache-Control': 'no-store',
    ...extraHeaders,
  })
  res.end(body)
}

/** 读取有界 JSON 请求体，防止超大载荷拖垮进程。 */
export async function readJsonBody(req, maxBytes = 32768) {
  if (req && req.body && typeof req.body === 'object') {
    return { ok: true, value: req.body }
  }
  const chunks = []
  let total = 0
  try {
    for await (const chunk of req) {
      const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk)
      total += buf.byteLength
      if (total > maxBytes) {
        return { ok: false, status: 413, error: '请求体过大' }
      }
      chunks.push(buf)
    }
  } catch {
    return { ok: false, status: 400, error: '读取请求体失败' }
  }
  if (chunks.length === 0) {
    return { ok: true, value: {} }
  }
  try {
    return { ok: true, value: JSON.parse(Buffer.concat(chunks).toString('utf8')) }
  } catch {
    return { ok: false, status: 400, error: '请求体不是有效 JSON' }
  }
}
