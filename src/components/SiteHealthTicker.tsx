import { useEffect, useState } from 'react'
import { checkSiteHealth } from '../service/checkSiteHealth'
import SiteHealthChart, { type HealthSample, healthWindowMs } from './SiteHealthChart'
import TileDetailsModal from './modal/TileDetailsModal'
import '../styles/SiteHealthTicker.scss'

const refreshIntervalMs = 30_000

export default function SiteHealthTicker() {
  const [report, setReport] = useState<Awaited<ReturnType<typeof checkSiteHealth>>>()
  const [requestFailed, setRequestFailed] = useState(false)

  const [samples, setSamples] = useState<HealthSample[]>([])

  useEffect(() => {
    const controller = new AbortController()
    let nextCheck: number | undefined

    async function refresh() {
      try {
        const result = await loadReport(controller.signal)
        if (controller.signal.aborted) return

        const checkedAt = Date.parse(result.checkedAt)
        const passRate = result.results.filter((check) => check.healthy).length / result.results.length
        setSamples((previous) => [
          ...previous.filter((sample) => sample.checkedAt >= checkedAt - healthWindowMs),
          { checkedAt, passRate },
        ])
        setReport(result)
        setRequestFailed(false)
      } catch {
        if (!controller.signal.aborted) setRequestFailed(true)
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
        <p>The ticker checks the portfolio homepage and favicon every 30 seconds and reports their HTTP status and response time. The chart shows the share of checks that passed during this visit.</p>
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
        Checks every 30 seconds
      </p>
      <SiteHealthChart samples={samples} intervalMs={refreshIntervalMs} />
    </article>
  )
}

async function loadReport(signal: AbortSignal): Promise<Awaited<ReturnType<typeof checkSiteHealth>>> {
  if (import.meta.env.DEV) {
    const response = await fetch('/api/site-health', { signal })
    if (!response.ok) throw new Error(`Site health API returned HTTP ${response.status}`)
    return response.json()
  }

  // GitHub Pages continues to run browser checks until the API is deployed.
  const targets = [
    { name: 'Homepage', url: new URL('./', document.baseURI).href },
    { name: 'Favicon', url: new URL('favicon.svg', document.baseURI).href },
  ]
  return checkSiteHealth({ targets }, signal)
}
