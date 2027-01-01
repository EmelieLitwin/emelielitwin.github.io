import type { MouseEvent } from 'react'
import { prefersReducedMotion } from '../../hooks/useReducedMotion'
import Chick from './Chick'
import EasterTwigs from './EasterTwigs'
import { Daffodil, Tulip } from './Flowers'
import PaintedEgg from './PaintedEgg'

/** From the left: place, size and, for the one that just hatched, a piece of shell as a hat */
const CHICKS = [
  { x: -36, y: 190, size: 0.66 },
  { x: 56, y: 196, size: 0.88 },
  { x: 144, y: 190, size: 0.56, hasHat: true },
]

const TWIGS = [-470, -142, 480]

const DAFFODILS = [
  [-670, 170, 1.05],
  [-618, 176, 0.9],
  [-360, 170, 1.15],
  [-304, 176, 0.95],
  [-252, 170, 1.05],
  [224, 174, 1.05],
  [276, 180, 0.85],
  [390, 172, 1.1],
  [590, 170, 1.15],
  [644, 176, 0.9],
  [694, 170, 1.05],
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
        {TWIGS.map((x) => (
          <EasterTwigs key={x} x={x} y={162} size={0.28} hasVase />
        ))}
        {DAFFODILS.map(([x, y, size], i) => (
          <Daffodil key={x} x={x} y={y} size={size} color={i % 3 === 1 ? '#fff' : undefined} />
        ))}
        <Tulip x={-566} y={172} color="#ff8fbd" />
        <Tulip x={342} y={172} color="#b9a2ff" />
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
