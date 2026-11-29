import { useEffect, useState } from 'react'
import { checkSiteHealth } from '../service/checkSiteHealth'
import SiteHealthChart, { type HealthSample, healthWindowMs } from './SiteHealthChart'
import '../styles/SiteHealthTicker.scss'

const refreshIntervalMs = 30_000

export default function SiteHealthTicker() {
  const [report, setReport] = useState<Awaited<ReturnType<typeof checkSiteHealth>>>()

  const [samples, setSamples] = useState<HealthSample[]>([])

  useEffect(() => {
    const controller = new AbortController()
    let nextCheck: number | undefined
    const targets = [
      { name: 'Homepage', url: new URL('./', document.baseURI).href },
      { name: 'Favicon', url: new URL('favicon.svg', document.baseURI).href },
    ]

    async function refresh() {
      const result = await checkSiteHealth({ targets }, controller.signal)
      if (controller.signal.aborted) return

      const checkedAt = Date.parse(result.checkedAt)
      const passRate = result.results.filter((check) => check.healthy).length / result.results.length
      setSamples((previous) => [
        ...previous.filter((sample) => sample.checkedAt >= checkedAt - healthWindowMs),
        { checkedAt, passRate },
      ])
      setReport(result)
      nextCheck = window.setTimeout(refresh, refreshIntervalMs)
    }

    void refresh()
    return () => {
      controller.abort()
      window.clearTimeout(nextCheck)
    }
  }, [])

  const status = report ? (report.healthy ? 'Operational' : 'Check failed') : 'Checking…'

  return (
    <article className="portfolio-card site-health">
      <h3>Site health</h3>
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
