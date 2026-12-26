/** 宿主凭据库负责解析引用，未提供该服务时兼容环境变量。 */
export async function resolveHostSecret(ctx, ref) {
  try {
    const service = ctx?.get?.('credentials') ?? ctx?.credentials
    const value = typeof service?.resolve === 'function'
      ? (await service.resolve(ref))?.value
      : process.env[ref]
    return typeof value === 'string' ? value.trim() : ''
  } catch {
    return ''
  }
}
