import '../styles/Background.scss'

export const hexagonStartMs = 2350

const edgeTraces = [
  { path: 'M0 45 L46 91 H132 L234 193 V255', x: 234, y: 255 },
  { path: 'M0 105 H83 L206 226 V390 L94 502 H0', x: 0, y: 502 },
  { path: 'M0 139 H70 L181 250 V365 L70 476 H0', x: 0, y: 476 },
  { path: 'M0 184 H61 L149 272 V341 H74', x: 74, y: 341 },
  { path: 'M0 226 H44 L104 286', x: 104, y: 286 },
  { path: 'M0 378 H72 L105 345', x: 105, y: 345 },
  { path: 'M0 563 H65 L157 471 H203', x: 203, y: 471 },
  { path: 'M0 614 H89 L187 516 H241', x: 241, y: 516 },
  { path: 'M90 0 L112 22 V57 L167 112', x: 167, y: 112 },
  { path: 'M154 0 L258 104 V155', x: 258, y: 155 },
  { path: 'M237 0 L333 96 H383 L421 134', x: 421, y: 134 },
  { path: 'M331 0 L384 53 H424', x: 424, y: 53 },
  { path: 'M442 0 V70 L469 97', x: 469, y: 97 },
  { path: 'M511 0 V49 L528 66', x: 528, y: 66 },
  { path: 'M571 0 V54', x: 571, y: 54 },
  { path: 'M110 720 V660 L205 565 H249 L289 525', x: 289, y: 525 },
  { path: 'M181 720 L243 658 V626 L299 570', x: 299, y: 570 },
  { path: 'M265 720 L335 650 H376 L424 602', x: 424, y: 602 },
  { path: 'M353 720 L420 653 H461 L490 624', x: 490, y: 624 },
  { path: 'M508 720 V670 L535 643', x: 535, y: 643 },
  { path: 'M567 720 V663', x: 567, y: 663 },
]

const centerTraces = [
  'M294 166 L600 82 L906 166 V548 L600 638 L294 548 Z',
  'M320 190 L600 108 L880 190 V523 L600 610 L320 523 Z',
  'M346 211 L600 134 L854 211 V502 L600 583 L346 502 Z',
]

export default function Background() {
  return (
    <div className="circuit-background" aria-hidden="true">
      <svg viewBox="0 0 1200 720" preserveAspectRatio="none" focusable="false">
        <g className="circuit-background__glow">
          {['left', 'right'].map((side) => (
            <g key={side} transform={side === 'right' ? 'translate(1200 0) scale(-1 1)' : undefined}>
              {edgeTraces.map(({ path, x, y }, index) => (
                <g key={path} style={{ animationDelay: `${0.15 + (index % 6) * 0.13}s` }}>
                  <path className="circuit-background__trace" d={path} pathLength="1" />
                  <circle className="circuit-background__node" cx={x} cy={y} r="3"
                    style={{ animationDelay: `${2.7 + (index % 6) * 0.13}s` }} />
                </g>
              ))}
            </g>
          ))}
          {centerTraces.map((path, index) => (
            <path
              key={path}
              className="circuit-background__trace circuit-background__trace--center"
              d={path}
              pathLength="1"
              style={{ animationDelay: `${hexagonStartMs + index * 170}ms` }}
            />
          ))}
        </g>
      </svg>
    </div>
  )
}
