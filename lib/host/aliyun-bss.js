import { resolveHostSecret } from './credential-resolution.js'

/**
 * 阿里云 BSS OpenAPI（余额与代金券）查询与归一化模块。
 * 采用 ACS3-HMAC-SHA256 签名算法，本地字段缺失时回退到宿主凭据库中的 ALIYUN_BILLING_AK / ALIYUN_BILLING_SK。
 */
import { createHash, createHmac, randomBytes } from 'node:crypto'

export const ALIYUN_AK_REF = 'ALIYUN_BILLING_AK'
export const ALIYUN_SK_REF = 'ALIYUN_BILLING_SK'
export const ALIYUN_DEFAULT_ENDPOINT = 'business.aliyuncs.com'
const BSS_VERSION = '2017-12-14'

const LABEL = '[a-z0-9](?:[a-z0-9-]*[a-z0-9])?'
const ENDPOINT_RE = new RegExp(`^${LABEL}(?:\\.${LABEL})*\\.aliyuncs\\.com$`, 'i')

const enc = (s) => encodeURIComponent(String(s))
  .replace(/[!'()*]/g, (c) => '%' + c.charCodeAt(0).toString(16).toUpperCase())
  .replace(/%7E/g, '~')
const sha256hex = (s) => createHash('sha256').update(s).digest('hex')
const hmac256hex = (key, s) => createHmac('sha256', key).update(s).digest('hex')
const isoUtc = (ms) => new Date(ms).toISOString().replace(/\.\d{3}Z$/, 'Z')
const formEncode = (params) => Object.keys(params).sort()
  .map((k) => `${enc(k)}=${enc(params[k])}`).join('&')

/** 校验阿里云 BSS 域名白名单，防止将 AK/SK 签名发送至非阿里云主机。 */
export function isValidAliyunEndpoint(endpoint) {
  return typeof endpoint === 'string' && ENDPOINT_RE.test(endpoint.trim())
}

/** 构造 ACS3-HMAC-SHA256 签名请求（纯函数，便于黄金用例验证）。 */
export function buildSignedRequest(options) {
  const {
    ak,
    sk,
    action,
    params = {},
    endpoint = ALIYUN_DEFAULT_ENDPOINT,
    atMs = Date.now(),
    nonce = randomBytes(16).toString('hex'),
    paramLocation = 'query',
    method = 'POST',
    uri = '/',
  } = options

  const queryString = paramLocation === 'query' ? formEncode(params) : ''
  const body = paramLocation === 'body' && Object.keys(params).length ? formEncode(params) : ''
  const headers = {
    host: endpoint,
    'x-acs-action': action,
    'x-acs-version': BSS_VERSION,
    'x-acs-date': isoUtc(atMs),
    'x-acs-signature-nonce': String(nonce),
    'x-acs-content-sha256': sha256hex(body || ''),
  }
  if (body) headers['content-type'] = 'application/x-www-form-urlencoded'

  const signedHeaders = Object.keys(headers).sort().join(';')
  // 每行 name:value\n，末行自带 \n；严禁额外追加空行，否则阿里云返回 SignatureDoesNotMatch
  const canonicalHeaders = Object.keys(headers).sort()
    .map((n) => `${n}:${String(headers[n]).trim()}\n`).join('')
  const canonicalRequest = [
    method,
    uri,
    queryString,
    canonicalHeaders,
    signedHeaders,
    headers['x-acs-content-sha256'],
  ].join('\n')
  const canonicalHash = sha256hex(canonicalRequest)
  const stringToSign = `ACS3-HMAC-SHA256\n${canonicalHash}`
  const signature = hmac256hex(sk, stringToSign)

  return {
    method,
    url: `https://${endpoint}${uri}`,
    queryString,
    body,
    canonicalRequest,
    canonicalHash,
    headers: {
      ...headers,
      authorization: `ACS3-HMAC-SHA256 Credential=${ak},SignedHeaders=${signedHeaders},Signature=${signature}`,
    },
  }
}

/** 发送单次阿里云 BSS 请求。 */
export async function callBss(options, fetchImpl = fetch) {
  const endpoint = options.endpoint || ALIYUN_DEFAULT_ENDPOINT
  if (!isValidAliyunEndpoint(endpoint)) {
    return { ok: false, code: 'InvalidEndpoint', message: '非法阿里云端点地址' }
  }
  const signed = buildSignedRequest({ ...options, endpoint })
  const headers = { ...signed.headers }
  delete headers.host
  let res
  try {
    res = await fetchImpl(signed.url + (signed.queryString ? `?${signed.queryString}` : ''), {
      method: signed.method,
      headers,
      body: signed.body || undefined,
      redirect: 'error',
      signal: AbortSignal.timeout(12000),
    })
  } catch (err) {
    return { ok: false, code: 'NetworkError', message: String(err?.message || err) }
  }
  let json = null
  try { json = await res.json() } catch { /* 非 JSON 响应 */ }
  if (!res.ok || (json && json.Success === false)) {
    return {
      ok: false,
      code: (json && json.Code) || `HTTP ${res.status}`,
      message: (json && json.Message) || '',
      status: res.status,
    }
  }
  return { ok: true, data: json }
}

/** 两位小数字符串，非法值按 '0.00'。 */
function moneyStr(v) {
  const n = Number(v)
  return (Number.isFinite(n) ? n : 0).toFixed(2)
}

function cents(v) {
  const n = Number(v)
  return Number.isFinite(n) ? Math.round(n * 100) : 0
}

function centsToMoney(c) {
  const sign = c < 0 ? '-' : ''
  const abs = Math.abs(Math.round(c))
  return `${sign}${Math.floor(abs / 100)}.${String(abs % 100).padStart(2, '0')}`
}

const AVAILABLE_STATUS = new Set(['available', 'availabletouse'])
function isAvailableCoupon(status) {
  return AVAILABLE_STATUS.has(String(status || '').trim().toLowerCase())
}

/** 归一化账户余额响应。 */
export function normalizeAliyunBalance(res) {
  const d = (res && (res.Data || res.data)) || {}
  return {
    available: moneyStr(d.AvailableAmount),
    cash: moneyStr(d.AvailableCashAmount),
    credit: moneyStr(d.CreditAmount),
    currency: d.Currency || 'CNY',
  }
}

/** 从多层嵌套结构中提取代金券数组。 */
function extractCouponList(res) {
  if (!res || typeof res !== 'object') return []
  const d = res.Data || res.data
  const candidates = [
    d,
    d && d.CashCoupon,
    res.CashCoupon,
    d && d.CashCoupon && d.CashCoupon.CashCoupon,
    d && d.CashCouponList,
    d && d.CashCoupons,
  ]
  for (const c of candidates) if (Array.isArray(c)) return c
  return []
}

/** 归一化代金券响应，可用券按失效时间升序排在前列。 */
export function normalizeAliyunCoupons(res) {
  const items = extractCouponList(res).map((raw) => {
    const src = raw || {}
    return {
      id: src.CashCouponId == null ? '' : String(src.CashCouponId),
      no: src.CashCouponNo || '',
      nominalValue: moneyStr(src.NominalValue),
      balance: moneyStr(src.Balance),
      status: src.Status || '',
      expiryTime: src.ExpiryTime || null,
      applicableProducts: src.ApplicableProducts || '通用',
    }
  })
  items.sort((a, b) => {
    const r = (isAvailableCoupon(a.status) ? 0 : 1) - (isAvailableCoupon(b.status) ? 0 : 1)
    if (r !== 0) return r
    const ta = Date.parse(a.expiryTime || '')
    const tb = Date.parse(b.expiryTime || '')
    const ea = Number.isFinite(ta) ? ta : Infinity
    const eb = Number.isFinite(tb) ? tb : Infinity
    if (ea !== eb) return ea - eb
    return String(a.no).localeCompare(String(b.no))
  })
  let totalCents = 0
  let activeCount = 0
  for (const item of items) {
    if (isAvailableCoupon(item.status)) {
      totalCents += cents(item.balance)
      activeCount += 1
    }
  }
  return {
    availableBalance: centsToMoney(totalCents),
    activeCount,
    items,
  }
}

/**
 * 执行阿里云账户余额与代金券联合查询。
 * @param {object} ctx Cordis 上下文。
 * @param {{akRef?: string, skRef?: string, endpoint?: string, credentialsStore?: object, fetchImpl?: Function}} [options]
 */
export async function queryAliyunTelemetry(ctx, options = {}) {
  const akRef = options.akRef || ALIYUN_AK_REF
  const skRef = options.skRef || ALIYUN_SK_REF
  const local = await options.credentialsStore?.load() || {}
  const endpoint = local.aliyunEndpoint || options.endpoint || ALIYUN_DEFAULT_ENDPOINT
  const fetchImpl = options.fetchImpl || fetch
  const [ak, sk] = await Promise.all([
    local.aliyunAk || resolveHostSecret(ctx, akRef),
    local.aliyunSk || resolveHostSecret(ctx, skRef),
  ])
  if (!ak || !sk) {
    return { status: 'unconfigured', error: '未配置阿里云只读 AK/SK' }
  }

  const [balRes, rawCouponRes] = await Promise.all([
    callBss({ ak, sk, action: 'QueryAccountBalance', params: {}, endpoint }, fetchImpl),
    callBss({ ak, sk, action: 'QueryCashCoupons', params: {}, endpoint }, fetchImpl),
  ])

  let couponRes = rawCouponRes
  if (rawCouponRes.ok) {
    const parsed = normalizeAliyunCoupons(rawCouponRes.data)
    if (parsed.items.length === 0) {
      // 兼容不传 EffectiveOrNot 返回空的账号，补拉 true/false 合并
      const [eff, ineff] = await Promise.all([
        callBss({ ak, sk, action: 'QueryCashCoupons', params: { EffectiveOrNot: 'true' }, endpoint }, fetchImpl),
        callBss({ ak, sk, action: 'QueryCashCoupons', params: { EffectiveOrNot: 'false' }, endpoint }, fetchImpl),
      ])
      const merged = []
      for (const r of [eff, ineff]) {
        if (r.ok) merged.push(...extractCouponList(r.data))
      }
      if (merged.length > 0) couponRes = { ok: true, data: { Data: merged } }
    }
  }

  const errors = []
  const balance = balRes.ok ? normalizeAliyunBalance(balRes.data) : null
  const coupons = couponRes.ok ? normalizeAliyunCoupons(couponRes.data) : null
  if (!balRes.ok) errors.push({ scope: 'balance', code: 'BalanceError', message: '余额查询失败' })
  if (!couponRes.ok) errors.push({ scope: 'coupons', code: 'CouponError', message: '代金券查询失败' })

  if (!balance && !coupons) {
    return {
      status: 'error',
      error: errors.map((e) => e.code).join(', ') || '查询失败',
      errors,
    }
  }

  // 总可用 = 账户可用余额 + 可用代金券余额（以分精确求和）
  const totalAvailable = centsToMoney(
    cents(balance?.available ?? 0) + cents(coupons?.availableBalance ?? 0)
  )

  return {
    status: errors.length ? 'partial' : 'ready',
    currency: balance?.currency || 'CNY',
    total: totalAvailable,
    balance,
    coupons,
    errors,
    updatedAt: Date.now(),
  }
}
