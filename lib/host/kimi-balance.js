import { resolveHostSecret } from './credential-resolution.js'

/**
 * Kimi (Moonshot AI CN) 官方余额查询模块。
 * 本地密钥缺失时回退到宿主凭据库中的 MOONSHOTAI_CN_API_KEY。
 */

export const KIMI_API_KEY_REF = 'MOONSHOTAI_CN_API_KEY'
const KIMI_BALANCE_URL = 'https://api.moonshot.cn/v1/users/me/balance'

function toFiniteNumber(v) {
  if (v === null || v === undefined || (typeof v === 'string' && !v.trim())) return null
  const n = Number(v)
  return Number.isFinite(n) ? n : null
}

/** 归一化 Moonshot /v1/users/me/balance 响应。 */
export function normalizeKimiBalance(json) {
  const data = json?.data
  const total = toFiniteNumber(data?.available_balance)
  if (total === null) return null
  const cash = toFiniteNumber(data?.cash_balance)
  const voucher = toFiniteNumber(data?.voucher_balance)
  return {
    currency: typeof data?.currency === 'string' && data.currency.trim() ? data.currency.trim() : 'CNY',
    total: total.toFixed(2),
    cash: cash !== null ? cash.toFixed(2) : null,
    voucher: voucher !== null ? voucher.toFixed(2) : null,
    isAvailable: total > 0,
  }
}

/**
 * 执行 Kimi 余额查询。
 * @param {object} ctx Cordis 上下文。
 * @param {{apiKeyRef?: string, credentialsStore?: object, fetchImpl?: Function}} [options]
 */
export async function queryKimiTelemetry(ctx, options = {}) {
  const apiKeyRef = options.apiKeyRef || KIMI_API_KEY_REF
  const fetchImpl = options.fetchImpl || fetch
  const local = await options.credentialsStore?.load()
  const apiKey = local?.kimiApiKey || await resolveHostSecret(ctx, apiKeyRef)
  if (!apiKey) {
    return { status: 'unconfigured', error: '未配置 MOONSHOTAI_CN_API_KEY' }
  }

  try {
    const res = await fetchImpl(KIMI_BALANCE_URL, {
      method: 'GET',
      headers: { Authorization: `Bearer ${apiKey}` },
      redirect: 'error',
      signal: AbortSignal.timeout(10000),
    })
    if (!res.ok) {
      return { status: 'error', error: `Kimi 余额接口 HTTP ${res.status}` }
    }
    const json = await res.json()
    const normalized = normalizeKimiBalance(json)
    if (!normalized) {
      return { status: 'error', error: 'Kimi 余额数据不可用' }
    }
    return { status: 'ready', ...normalized, updatedAt: Date.now() }
  } catch {
    return { status: 'error', error: 'Kimi 余额查询失败，请重试' }
  }
}
