import type { MouseEvent } from 'react'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import Chick from './Chick'
import EasterTwigs from './EasterTwigs'
import { Daffodil, GrapeHyacinth, Pansy, Tulip } from './Flowers'
import PaintedEgg from './PaintedEgg'

/** From the left: place, size and, for the one that just hatched, a piece of shell as a hat */
const CHICKS = [
  { x: -36, y: 190, size: 0.66 },
  { x: 56, y: 196, size: 0.88 },
  { x: 144, y: 190, size: 0.56, hasHat: true },
]

const TWIGS = [-470, -142, 480]

/** In groups, with the tall ones behind the low ones */
const FLOWERS = [
  { Flower: Daffodil, x: -692, y: 168, size: 1.05 },
  { Flower: Tulip, x: -648, y: 170, size: 1, color: '#ff6f8f' },
  { Flower: GrapeHyacinth, x: -612, y: 176, size: 0.95 },
  { Flower: Pansy, x: -672, y: 182, size: 0.8 },
  { Flower: Tulip, x: -352, y: 170, size: 1.1, color: '#ffb02e' },
  { Flower: Daffodil, x: -310, y: 172, size: 1.05 },
  { Flower: GrapeHyacinth, x: -270, y: 178, size: 0.9 },
  { Flower: GrapeHyacinth, x: -338, y: 184, size: 0.75 },
  { Flower: Pansy, x: -294, y: 190, size: 0.85, color: '#a8327f' },
  { Flower: Daffodil, x: 222, y: 174, size: 1, color: '#fff' },
  { Flower: Tulip, x: 268, y: 174, size: 1.1, color: '#b9a2ff' },
  { Flower: Daffodil, x: 318, y: 172, size: 0.95 },
  { Flower: GrapeHyacinth, x: 244, y: 184, size: 0.85 },
  { Flower: Pansy, x: 294, y: 190, size: 0.85 },
  { Flower: Pansy, x: 346, y: 186, size: 0.75, color: '#a8327f' },
  { Flower: Tulip, x: 618, y: 172, size: 1.05 },
  { Flower: GrapeHyacinth, x: 652, y: 178, size: 0.95 },
  { Flower: Daffodil, x: 694, y: 170, size: 1.1 },
  { Flower: Pansy, x: 672, y: 186, size: 0.8 },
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
        {TWIGS.map((x, i) => (
          <EasterTwigs key={x} x={x} y={176} size={0.3} variant={i} />
        ))}
        <path d="M-1600 166Q-900 140-300 166T700 156T1600 170V250H-1600Z" className="meadow" />
        {FLOWERS.map(({ Flower, x, ...rest }) => (
          <Flower key={x} x={x} {...rest} />
        ))}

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
