import { useEffect, useState } from 'react'
import type { checkSiteHealth } from '../service/checkSiteHealth'
import SiteHealthChart, { type HealthSample, healthWindowMs } from './SiteHealthChart'
import TileDetailsModal from './modal/TileDetailsModal'
import '../styles/SiteHealthTicker.scss'

type Report = Awaited<ReturnType<typeof checkSiteHealth>>
const apiBase = (import.meta.env.VITE_API_BASE_URL ?? '').replace(/\/$/, '')
const endpoint = apiBase + '/api/site-health'

async function readHealth<T>(url: string, signal: AbortSignal): Promise<T> {
  const response = await fetch(url, { signal, cache: 'no-store' })
  if (!response.ok) throw new Error(`Health API returned HTTP ${response.status}`)
  return response.json()
}

const refreshIntervalMs = 30_000

export default function SiteHealthTicker() {
  const [report, setReport] = useState<Report>()
  const [requestFailed, setRequestFailed] = useState(false)

  const [samples, setSamples] = useState<HealthSample[]>([])

  useEffect(() => {
    const controller = new AbortController()
    let nextCheck: number | undefined

    async function refresh() {
      try {
        const signal = AbortSignal.any([controller.signal, AbortSignal.timeout(90_000)])
        const [result, history] = await Promise.all([
          readHealth<Report>(endpoint, signal),
          readHealth<HealthSample[]>(endpoint + '/history?minutes=30', signal).catch(() => null),
        ])
        if (controller.signal.aborted) return

        const checkedAt = Date.parse(result.checkedAt)
        const passRate = result.results.filter((check) => check.healthy).length / result.results.length
        setSamples((previous) => [
          ...(history ?? previous).filter(
            (sample) => sample.checkedAt >= checkedAt - healthWindowMs && sample.checkedAt < checkedAt,
          ),
          { checkedAt, passRate },
        ])
        setReport(result)
        setRequestFailed(false)
      } catch {
        if (!controller.signal.aborted) {
          setRequestFailed(true)
          setReport(undefined)
          setSamples([])
        }
      } finally {
        if (!controller.signal.aborted) nextCheck = window.setTimeout(refresh, refreshIntervalMs)
      }
    }

    void refresh()
    return () => {
      controller.abort()
      window.clearTimeout(nextCheck)
    }
  }, [])

  const status = requestFailed
    ? 'Health data unavailable'
    : report ? (report.healthy ? 'Operational' : 'Check failed') : 'Checking…'

  return (
    <article className="portfolio-card site-health">
      <TileDetailsModal title="Site health">
        <p>The server checks the homepage and favicon every 30 seconds while awake. Each point shows the percentage of those two checks that passed. Monitoring pauses when the server sleeps.</p>
      </TileDetailsModal>
      <div className="project-preview site-health__ticker">
        <p className="site-health__status" data-status={status} role="status">{status}</p>
        {report && (
          <dl className="site-health__results">
            {report.results.map((result) => (
              <div key={result.url}>
                <dt>{result.name}</dt>
                <dd>
                  {result.status === null
                    ? result.error
                    : `HTTP ${result.status} · ${result.responseTimeMs} ms`}
                </dd>
              </div>
            ))}
          </dl>
        )}
      </div>
      <p className="site-health__updated">
        {report && (
          <>Last checked <time dateTime={report.checkedAt}>{new Date(report.checkedAt).toLocaleTimeString()}</time> · </>
        )}
        Refreshes every 30 seconds
      </p>
      <SiteHealthChart samples={samples} intervalMs={refreshIntervalMs} />
    </article>
  )
}
