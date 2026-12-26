import { mkdir, readFile, rename, unlink, open, realpath, lstat } from 'node:fs/promises'
import { randomUUID } from 'node:crypto'
import { join, relative, isAbsolute, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import { resolveDataDir } from './prefs-store.js'
import { resolveHostSecret } from './credential-resolution.js'
import { ALIYUN_AK_REF, ALIYUN_SK_REF, ALIYUN_DEFAULT_ENDPOINT, isValidAliyunEndpoint } from './aliyun-bss.js'

const groups = {
  aliyun: ['aliyunAk', 'aliyunSk', 'aliyunEndpoint'],
  kimi: ['kimiApiKey'],
  deepseek: ['deepseekApiKey'],
}
const fields = Object.values(groups).flat()
const pluginRoot = fileURLToPath(new URL('../../', import.meta.url))

export function maskSecret(str) {
  return str.length <= 8 ? '****' : str.slice(0, 4) + '****' + str.slice(-4)
}

export class InvalidCredentials extends Error {}

/** 仅接收指定渠道的非空字符串，拒绝跨渠道误写。 */
function clean(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw new InvalidCredentials()
  const data = {}
  for (const key of fields) {
    if (!Object.hasOwn(input, key)) continue
    if (typeof input[key] !== 'string') throw new InvalidCredentials()
    const value = input[key].trim()
    if (!value) continue
    if (/[\r\n\0]/.test(value)) throw new InvalidCredentials()
    if (key === 'aliyunEndpoint' && !isValidAliyunEndpoint(value)) throw new InvalidCredentials()
    data[key] = value
  }
  return data
}

/** 串行执行读改写，避免并发保存覆盖其他渠道。 */
export function createCredentialsStore(ctx) {
  let tail = Promise.resolve()
  async function location(write) {
    const dir = resolveDataDir(ctx)
    if (write) await mkdir(dir, { recursive: true, mode: 0o700 })
    const base = await realpath(dir)
    const rel = relative(await realpath(pluginRoot), base)
    if (!isAbsolute(rel) && rel !== '..' && !rel.startsWith('..' + sep)) throw new Error('凭据不能存入插件目录')
    return join(base, 'credentials.json')
  }

  async function load() {
    try {
      const file = await location(false)
      if (!(await lstat(file)).isFile()) throw new Error('凭据路径异常')
      return clean(JSON.parse(await readFile(file, 'utf8')))
    } catch (err) {
      if (err.code === 'ENOENT') return {}
      throw err
    }
  }

  async function commit(input) {
    const patch = clean(input)
    const { action = 'save', provider } = input
    if (provider !== undefined && (typeof provider !== 'string' || !Object.hasOwn(groups, provider))) {
      throw new InvalidCredentials()
    }
    const keys = groups[provider] || fields
    const data = await load()
    if (action === 'clear' && provider) {
      for (const key of keys) delete data[key]
    } else if (action === 'save' && Object.keys(patch).length) {
      if (Object.keys(patch).some(key => !keys.includes(key))) throw new InvalidCredentials()
      Object.assign(data, patch)
    } else throw new InvalidCredentials()

    const file = await location(true)
    const temp = file + '.' + randomUUID() + '.tmp'
    const handle = await open(temp, 'wx', 0o600)
    try {
      try {
        await handle.writeFile(JSON.stringify(data, null, 2))
        await handle.sync()
      } finally {
        await handle.close()
      }
      await rename(temp, file)
    } catch (err) {
      await unlink(temp).catch(() => {})
      throw err
    }
  }

  function update(input) {
    const job = tail.then(() => commit(input))
    tail = job.catch(() => {})
    return job
  }

  /** 只构造可公开的状态字段，绝不展开原始凭据对象。 */
  async function status() {
    const local = await load()
    const [ak, sk, kimi, deepseek] = await Promise.all([
      local.aliyunAk || resolveHostSecret(ctx, ALIYUN_AK_REF),
      local.aliyunSk || resolveHostSecret(ctx, ALIYUN_SK_REF),
      local.kimiApiKey || resolveHostSecret(ctx, 'MOONSHOTAI_CN_API_KEY'),
      local.deepseekApiKey || resolveHostSecret(ctx, 'DEEPSEEK_API_KEY'),
    ])
    const source = (saved, value) => saved ? 'local' : value ? 'host' : 'none'
    const api = (saved, key) => ({
      configured: Boolean(key), source: source(saved, key), keyMask: key ? maskSecret(key) : '',
    })
    return {
      aliyun: {
        configured: Boolean(ak && sk),
        source: source(local.aliyunAk || local.aliyunSk || local.aliyunEndpoint, ak || sk),
        akMask: ak ? maskSecret(ak) : '', hasSk: Boolean(sk),
        endpoint: local.aliyunEndpoint || ALIYUN_DEFAULT_ENDPOINT,
      },
      kimi: api(local.kimiApiKey, kimi),
      deepseek: api(local.deepseekApiKey, deepseek),
    }
  }
  return { load, update, status }
}
