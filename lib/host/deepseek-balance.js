import { resolveHostSecret } from './credential-resolution.js'

/**
 * DeepSeek 官方余额查询模块。
 * 支持双路径：
 * 1. 优先读取 dsh 宿主登录账户钱包（ctx.deepseekAccount.getBalance）；
 * 2. 若钱包不可用，则依次使用本地密钥、宿主 DEEPSEEK_API_KEY 查询官方 /user/balance 接口。
 */

const OFFICIAL_DEEPSEEK_ORIGIN = 'https://api.deepseek.com'

function toMoneyNumber(v) {
  if (v === null || v === undefined || v === '') return null
  const n = Number(v)
  return Number.isFinite(n) ? n : null
}

function fmtMoney(n) {
  return Number.isFinite(n) ? n.toFixed(2) : null
}

/** 归一化宿主 deepseekAccount.getBalance() 响应。 */
export function normalizeDeepSeekAccountBalance(raw) {
  if (!raw || raw.status !== 'ready') return null
  const wallets = Array.isArray(raw.value) ? raw.value : []
  const bonus = Array.isArray(raw.bonusWallets) ? raw.bonusWallets : []
  const pick = (list) => list.find((w) => w?.currency === 'CNY') ?? list[0]
  const main = pick(wallets)
  const grant = pick(bonus)
  const mainNum = toMoneyNumber(main?.balance)
  const grantNum = toMoneyNumber(grant?.balance)
  if (mainNum === null && grantNum === null) return null
  const total = (mainNum ?? 0) + (grantNum ?? 0)
  return {
    source: 'account',
    currency: main?.currency || grant?.currency || 'CNY',
    total: fmtMoney(total),
    toppedUp: fmtMoney(mainNum ?? 0),
    granted: fmtMoney(grantNum ?? 0),
    isAvailable: total > 0,
  }
}

/** 归一化 DeepSeek OpenAPI GET /user/balance 响应。 */
export function normalizeDeepSeekApiBalance(json) {
  const infos = Array.isArray(json?.balance_infos) ? json.balance_infos : []
  const info = infos.find((entry) => entry?.currency === 'CNY') ?? infos[0]
  const total = toMoneyNumber(info?.total_balance)
  if (total === null) return null
  const granted = toMoneyNumber(info?.granted_balance)
  const toppedUp = toMoneyNumber(info?.topped_up_balance)
  return {
    source: 'api-key',
    currency: info?.currency || 'CNY',
    total: fmtMoney(total),
    toppedUp: toppedUp !== null ? fmtMoney(toppedUp) : null,
    granted: granted !== null ? fmtMoney(granted) : null,
    isAvailable: json?.is_available === true || total > 0,
  }
}

/** 校验 DeepSeek API 余额请求基址，禁止将官方 API Key 发送到非官方任意域名。 */
function resolveSafeDeepSeekOrigin(ctx) {
  try {
    const settingsSvc = ctx?.get?.('settings') ?? ctx?.settings
    const rows = typeof settingsSvc?.describe === 'function'
      ? settingsSvc.describe({ redactSecrets: true })
      : []
    const row = Array.isArray(rows) ? rows.find((r) => r?.ns === 'llm-deepseek') : null
    const baseURL = row?.value?.baseURL || row?.value?.connection?.baseURL || process.env.DEEPSEEK_BASE_URL
    if (typeof baseURL === 'string' && baseURL.trim()) {
      const u = new URL(baseURL.trim())
      if (u.protocol === 'https:' && /(^|\.)deepseek\.com$/i.test(u.hostname)) {
        return u.origin
      }
    }
  } catch { /* 回退官方域名 */ }
  return OFFICIAL_DEEPSEEK_ORIGIN
}

/**
 * 执行 DeepSeek 余额查询。
 * @param {object} ctx Cordis 上下文。
 * @param {{apiKeyRef?: string, credentialsStore?: object, fetchImpl?: Function}} [options]
 */
export async function queryDeepSeekTelemetry(ctx, options = {}) {
  const fetchImpl = options.fetchImpl || fetch
  const apiKeyRef = options.apiKeyRef || 'DEEPSEEK_API_KEY'

  // 路径 1：优先尝试宿主登录钱包
  const accountSvc = ctx?.get?.('deepseekAccount') ?? ctx?.deepseekAccount
  if (accountSvc && typeof accountSvc.getBalance === 'function') {
    try {
      const tzSec = -new Date().getTimezoneOffset() * 60
      const res = await accountSvc.getBalance({
        version: '0.2.2',
        locale: 'zh-CN',
        timezoneOffsetSeconds: tzSec,
      })
      const normalized = normalizeDeepSeekAccountBalance(res)
      if (normalized) {
        return { status: 'ready', ...normalized, updatedAt: Date.now() }
      }
    } catch { /* 继续尝试 API Key 路径 */ }
  }

  // 路径 2：使用 DEEPSEEK_API_KEY 查询官方 /user/balance
  const local = await options.credentialsStore?.load()
  const apiKey = local?.deepseekApiKey || await resolveHostSecret(ctx, apiKeyRef)
  if (!apiKey) {
    return { status: 'unconfigured', error: '未登录 DeepSeek 账户且未配置 DEEPSEEK_API_KEY' }
  }

  const origin = resolveSafeDeepSeekOrigin(ctx)
  try {
    const res = await fetchImpl(`${origin}/user/balance`, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        Accept: 'application/json',
      },
      redirect: 'error',
      signal: AbortSignal.timeout(10000),
    })
    if (!res.ok) {
      return { status: 'error', error: `DeepSeek 余额接口 HTTP ${res.status}` }
    }
    const json = await res.json()
    const normalized = normalizeDeepSeekApiBalance(json)
    if (!normalized) {
      return { status: 'error', error: 'DeepSeek 余额数据不可用' }
    }
    return { status: 'ready', ...normalized, updatedAt: Date.now() }
  } catch {
    return { status: 'error', error: 'DeepSeek 余额查询失败，请重试' }
  }
}
