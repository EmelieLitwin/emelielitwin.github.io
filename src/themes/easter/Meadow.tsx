import type { MouseEvent } from 'react'
import { prefersReducedMotion } from '../../hooks/useReducedMotion'
import { Daffodil, Tulip } from './Flowers'

const CHICKS = [
  [-64, 176, 1],
  [6, 182, 0.72],
  [62, 184, 0.72],
]

function jump({ currentTarget }: MouseEvent<SVGGElement>) {
  if (prefersReducedMotion()) return
  currentTarget.animate(
    { translate: ['0', '0 -40px', '0', '0 -12px', '0'] },
    { duration: 800, easing: 'ease-in-out' },
  )
}

/** The bottom of the page: a meadow with a family of chicks on a walk. */
export default function Meadow() {
  return (
    <div className="meadow-footer" aria-hidden="true">
      <svg viewBox="-720 0 1440 240" preserveAspectRatio="xMidYMax slice" focusable="false">
        <path d="M-1600 130Q-1000 70-420 128T560 110T1600 140V250H-1600Z" className="meadow-back" />
        <Tulip x={-560} y={166} />
        <Daffodil x={-500} y={172} size={1.15} />
        <Tulip x={-300} y={170} size={1.1} color="#b9a2ff" />
        <Daffodil x={210} y={166} />
        <Tulip x={300} y={170} size={1.15} color="#ffb35c" />
        <Tulip x={520} y={164} />
        <Daffodil x={590} y={172} size={1.15} />
        <path d="M-1600 166Q-900 140-300 166T700 156T1600 170V250H-1600Z" className="meadow" />

        {CHICKS.map(([x, y, size]) => (
          <g key={x} className="walking-chick" onClick={jump}>
            <g transform={`translate(${x} ${y}) scale(${size})`}>
              <path d="M-10-4V8H-18M10-4V8H2" className="chick-leg" />
              <path
                d="M-32-30C-32-62-10-70 6-68C22-66 28-54 30-44L42-50Q46-4 6-2C-18-2-32-12-32-30Z"
                fill="#ffd93b"
                className="outline"
              />
              <path d="M8-32Q24-34 28-20Q12-12 4-22Z" fill="#ffc21c" className="outline thin" />
              <circle cx="-14" cy="-46" r="4.500" className="ink" />
              <path d="M-30-42L-44-35L-31-31Z" fill="#ff8a3d" className="outline thin" />
            </g>
          </g>
        ))}
      </svg>
    </div>
  )
}
