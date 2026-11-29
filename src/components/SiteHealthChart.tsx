import { useEffect, useRef } from 'react'

export const healthWindowMs = 30 * 60_000

export type HealthSample = {
  checkedAt: number
  passRate: number
}

export default function SiteHealthChart({
  samples,
  intervalMs,
}: {
  samples: HealthSample[]
  intervalMs: number
}) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const latest = samples.at(-1)

  useEffect(() => {
    const element = canvas.current
    const context = element?.getContext('2d')
    if (!element || !context || !latest) return

    const { width, height } = element
    const padding = 5
    const start = latest.checkedAt - healthWindowMs
    const plotWidth = width - padding * 2
    const plotHeight = height - padding * 2

    context.clearRect(0, 0, width, height)
    context.strokeStyle = '#31465c'
    context.lineWidth = 2
    context.beginPath()
    for (const level of [0, 0.5, 1]) {
      const y = padding + plotHeight * level
      context.moveTo(padding, y)
      context.lineTo(width - padding, y)
    }
    context.stroke()

    const points = samples.map(({ checkedAt, passRate }) => ({
      checkedAt,
      x: padding + ((checkedAt - start) / healthWindowMs) * plotWidth,
      y: padding + (1 - passRate) * plotHeight,
    }))

    context.strokeStyle = '#81dfbf'
    context.fillStyle = '#81dfbf'
    context.lineWidth = 4
    context.lineJoin = 'round'
    context.beginPath()
    points.forEach(({ checkedAt, x, y }, index) => {
      const previous = points[index - 1]
      if (!previous || checkedAt - previous.checkedAt > intervalMs * 2) {
        context.moveTo(x, y)
      } else {
        context.lineTo(x, y)
      }
    })
    context.stroke()

    for (const { x, y } of points) {
      context.beginPath()
      context.arc(x, y, 4, 0, Math.PI * 2)
      context.fill()
    }
  }, [intervalMs, latest, samples])

  const currentPercent = latest && Math.round(latest.passRate * 100)

  return (
    <figure className="site-health__chart">
      <figcaption>Health checks passed · Last 30 minutes</figcaption>
      {latest ? (
        <>
          <div className="site-health__chart-plot">
            <div className="site-health__chart-scale" aria-hidden="true">
              <span>100%</span><span>50%</span><span>0%</span>
            </div>
            <canvas
              ref={canvas}
              width={720}
              height={200}
              role="img"
              aria-label={`Percentage of checks passed over the last 30 minutes. Latest check: ${currentPercent}%. ${samples.length} recorded samples.`}
            />
          </div>
          <div className="site-health__chart-time" aria-hidden="true">
            <span>30 min ago</span><span>Latest check</span>
          </div>
          <p>History starts when you open this page.</p>
        </>
      ) : <p>Waiting for the first check.</p>}
    </figure>
  )
}
