import { useState, type PointerEvent } from 'react'
import '../styles/InferenceDashboard.scss'

// Design-only sample data: p95 latency (ms) for a deployed model.
const ranges = {
  '24h': {
    label: 'Last 24 hours',
    ticks: ['24h ago', '12h ago', 'Now'],
    stepLabel: (i: number, n: number) => (i === n - 1 ? 'Now' : `${n - 1 - i}h ago`),
    values: [118, 121, 116, 112, 110, 114, 122, 131, 142, 151, 147, 139, 134, 138, 145, 160, 172, 158, 141, 132, 127, 124, 121, 124],
  },
  '7d': {
    label: 'Last 7 days',
    ticks: ['7d ago', '3.5d ago', 'Now'],
    stepLabel: (i: number, n: number) => (i === n - 1 ? 'Today' : `${n - 1 - i}d ago`),
    values: [162, 154, 149, 141, 137, 129, 124],
  },
} as const

type RangeKey = keyof typeof ranges

const width = 320
const height = 120
const pad = 6
const yMin = 80
const yMax = 200
const gridLevels = [200, 140, 80]

const toY = (value: number) => pad + (1 - (value - yMin) / (yMax - yMin)) * (height - pad * 2)

export default function InferenceDashboard() {
  const [rangeKey, setRangeKey] = useState<RangeKey>('24h')
  const [hover, setHover] = useState<number>()
  const range = ranges[rangeKey]
  const values: readonly number[] = range.values
  const n = values.length
  const toX = (i: number) => pad + (i / (n - 1)) * (width - pad * 2)
  const points = values.map((v, i) => [toX(i), toY(v)] as const)
  const line = points.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}`).join(' ')
  const area = `${line} L${toX(n - 1)},${height - pad} L${toX(0)},${height - pad} Z`
  const latest = values[n - 1]
  const peak = Math.max(...values)
  const active = hover ?? n - 1

  const onMove = (event: PointerEvent<SVGSVGElement>) => {
    const box = event.currentTarget.getBoundingClientRect()
    const ratio = (event.clientX - box.left) / box.width
    setHover(Math.min(n - 1, Math.max(0, Math.round(ratio * (n - 1)))))
  }

  return (
    <div className="project-preview inference-dash">
      <div className="inference-dash__head">
        <p className="preview-label">Model status · Sample data</p>
        <div className="inference-dash__range" role="group" aria-label="Time range">
          {(Object.keys(ranges) as RangeKey[]).map((key) => (
            <button
              key={key}
              type="button"
              aria-pressed={key === rangeKey}
              onClick={() => {
                setRangeKey(key)
                setHover(undefined)
              }}
            >
              {key}
            </button>
          ))}
        </div>
      </div>

      <dl className="preview-metrics inference-dash__kpis">
        <div><dt>p95 latency</dt><dd>{latest} ms</dd></div>
        <div><dt>Requests</dt><dd>1.2k/min</dd></div>
        <div><dt>Errors</dt><dd>0.08%</dd></div>
        <div><dt>Version</dt><dd>v2.4</dd></div>
      </dl>

      <figure className="inference-dash__chart">
        <figcaption>
          <span>p95 latency · {range.label}</span>
          <span className="inference-dash__readout" aria-live="polite">
            {range.stepLabel(active, n)} · <strong>{values[active]} ms</strong>
          </span>
        </figcaption>
        <div className="inference-dash__plot">
          <div className="inference-dash__scale" aria-hidden="true">
            {gridLevels.map((level) => <span key={level}>{level}</span>)}
          </div>
          <svg
            viewBox={`0 0 ${width} ${height}`}
            role="img"
            aria-label={`p95 latency, ${range.label.toLowerCase()}. Latest ${latest} ms, peak ${peak} ms.`}
            onPointerMove={onMove}
            onPointerLeave={() => setHover(undefined)}
          >
            {gridLevels.map((level) => (
              <line key={level} className="inference-dash__grid" x1={pad} x2={width - pad} y1={toY(level)} y2={toY(level)} />
            ))}
            <path className="inference-dash__area" d={area} />
            <path className="inference-dash__line" d={line} />
            {hover !== undefined && (
              <line className="inference-dash__crosshair" x1={points[hover][0]} x2={points[hover][0]} y1={pad} y2={height - pad} />
            )}
            <circle className="inference-dash__dot" cx={points[active][0]} cy={points[active][1]} r={4} />
          </svg>
        </div>
        <div className="inference-dash__ticks" aria-hidden="true">
          {range.ticks.map((tick) => <span key={tick}>{tick}</span>)}
        </div>
      </figure>
    </div>
  )
}
