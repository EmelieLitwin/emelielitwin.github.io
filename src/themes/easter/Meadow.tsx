import type { MouseEvent } from 'react'
import { prefersReducedMotion } from '../../hooks/useReducedMotion'
import Chick from './Chick'
import { Daffodil, Tulip } from './Flowers'
import PaintedEgg from './PaintedEgg'

/** From the left: place, size and, for the one that just hatched, a piece of shell as a hat */
const CHICKS = [
  { x: -122, y: 190, size: 0.72 },
  { x: 0, y: 196, size: 0.98 },
  { x: 116, y: 190, size: 0.62, hasHat: true },
]

function jump({ currentTarget }: MouseEvent<SVGGElement>) {
  if (prefersReducedMotion()) return
  currentTarget.animate(
    { translate: ['0', '0 -40px', '0', '0 -12px', '0'] },
    { duration: 800, easing: 'ease-in-out' },
  )
}

/** The bottom of the page: a meadow with three chicks on a walk. */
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

        {CHICKS.map(({ x, y, size, hasHat }) => (
          <g key={x} className="walking-chick" onClick={jump}>
            <g transform={`translate(${x} ${y}) scale(${size})`}>
              <Chick
                hat={
                  hasHat && (
                    <g transform="translate(0 -97) rotate(-4) scale(0.44 0.3)">
                      <PaintedEgg half="top" pattern={0} />
                    </g>
                  )
                }
              />
            </g>
          </g>
        ))}
      </svg>
    </div>
  )
}
