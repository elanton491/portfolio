type Target = { name: string; url: string }

export async function checkSiteHealth(
  { targets, timeoutMs = 5000 }: { targets: Target[]; timeoutMs?: number },
  signal?: AbortSignal,
) {
  if (!Number.isInteger(timeoutMs) || timeoutMs < 1 || timeoutMs > 2_147_483_647) {
    throw new Error('timeoutMs must be a positive integer within the supported timer range.')
  }

  if (!Array.isArray(targets) || targets.length === 0) {
    throw new Error('Provide at least one target.')
  }

  const checks = targets.map(({ name, url }) => {
    const address = new URL(url)
    if (!['http:', 'https:'].includes(address.protocol) || address.hash || address.username || address.password) {
      throw new Error('Targets must be HTTP(S) URLs without fragments or credentials.')
    }
    return { name, url: address.href }
  })

  const checkedAt = new Date().toISOString()
  const results = await Promise.all(checks.map(async (target) => {
    const startedAt = performance.now()
    const timeout = AbortSignal.timeout(timeoutMs)
    const requestSignal = signal ? AbortSignal.any([signal, timeout]) : timeout
    try {
      const response = await fetch(target.url, { signal: requestSignal, cache: 'no-store' })
      const responseTimeMs = Math.round(performance.now() - startedAt)
      await response.body?.cancel()
      return {
        ...target,
        healthy: response.ok,
        status: response.status,
        responseTimeMs,
      }
    } catch (error) {
      return {
        ...target,
        healthy: false,
        status: null,
        responseTimeMs: null,
        error: timeout.aborted ? 'Request timed out' : (error instanceof Error ? error.message : String(error)),
      }
    }
  }))

  return { checkedAt, healthy: results.every((result) => result.healthy), results }
}
