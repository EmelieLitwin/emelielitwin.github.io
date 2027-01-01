import type { MouseEvent } from 'react'
import { prefersReducedMotion } from '../../hooks/useReducedMotion'
import Flowers from './Flowers'

const WIDTH = 80
const HEIGHT = 40
const COLORS = ['yellow', 'red', 'blue', 'yellow', 'blue', 'red', 'blue']
/** How many bricks are missing at the top of each row, from the ground up */
const ROWS = [() => true, (i: number) => i % 7 !== 3, (i: number) => [0, 1, 5, 9, 12].includes(i % 14)]

const BRICKS = ROWS.flatMap((isBuilt, row) =>
  Array.from({ length: 34 }, (_, i) => i)
    .filter(isBuilt)
    .map((i) => ({
      x: (i - 17) * WIDTH + (row % 2) * (WIDTH / 2),
      y: 150 - (row + 1) * HEIGHT,
      color: COLORS[(i * 5 + row * 3) % COLORS.length],
    })),
).reverse()

/** On top of the wall, where there are no bricks in the way */
const FLOWERS = [
  [-425, 67],
  [-35, 67],
  [340, 67],
]

function hop({ target }: MouseEvent<SVGSVGElement>) {
  if (prefersReducedMotion() || !(target instanceof Element)) return
  target
    .closest('.wall-brick')
    ?.animate({ translate: ['0', '0 -26px', '0', '0 -6px', '0'] }, { duration: 600, easing: 'ease-in-out' })
}

/** An unfinished wall at the bottom of the page. The bricks hop when you click them. */
export default function BrickWall() {
  return (
    <div className="brick-wall" aria-hidden="true">
      <svg viewBox="-720 0 1440 150" preserveAspectRatio="xMidYMax slice" focusable="false" onClick={hop}>
        {FLOWERS.map(([x, y], i) => (
          <Flowers key={x} x={x} y={y} isTurned={i % 2 === 1} />
        ))}
        {BRICKS.map(({ x, y, color }) => (
          <g key={`${x} ${y}`} className={`wall-brick brick-${color}`}>
            <path
              d={`M${x + 12} ${y}v-6q0-3 3-3h14q3 0 3 3v6ZM${x + 48} ${y}v-6q0-3 3-3h14q3 0 3 3v6Z`}
              className="brick-right"
            />
            <rect x={x + 0.5} y={y} width={WIDTH - 1} height={HEIGHT - 1} rx="2.5" className="brick-top" />
            <path d={`M${x + 0.5} ${y + HEIGHT - 8}h${WIDTH - 1}v7h${1 - WIDTH}Z`} className="brick-left" />
          </g>
        ))}
      </svg>
    </div>
  )
}
