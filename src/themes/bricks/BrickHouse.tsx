import type { CSSProperties, MouseEvent } from 'react'
import { prefersReducedMotion } from '../../hooks/useReducedMotion'
import { brickPaths, type Brick } from './bricks'
import { GROUND, HOUSE } from './house'

function BrickShape({ brick, layer }: { brick: Brick; layer: number }) {
  const { left, right, top, studSides, studTops } = brickPaths(brick, layer)
  return (
    <g className={`brick brick-${brick.color}`}>
      <path d={left} className="brick-left" />
      <path d={right} className="brick-right" />
      <path d={top} className="brick-top" />
      <path d={studSides} className="brick-left" />
      <path d={studTops} className="brick-stud" />
    </g>
  )
}

/** Lifts the layers apart, and puts them back from the ground up. */
function takeApart({ currentTarget }: MouseEvent<SVGSVGElement>) {
  if (prefersReducedMotion()) return
  currentTarget.querySelectorAll('.house-layer').forEach((layer, i) => {
    const up = `translateY(${-i * 26}px)`
    layer.animate(
      [
        { transform: 'none', easing: 'cubic-bezier(0.3, 1.4, 0.5, 1)' },
        { transform: up, offset: 0.3 },
        { transform: up, offset: 0.45 + i * 0.045, easing: 'cubic-bezier(0.6, 0, 0.9, 0.6)' },
        { transform: 'none', offset: 0.54 + i * 0.045 },
        { transform: 'none' },
      ],
      { duration: 2400 },
    )
  })
}

/** A house of bricks that builds itself. Click it to see how it's made. */
export default function BrickHouse() {
  return (
    <svg
      className="brick-house"
      viewBox="-262 -300 490 550"
      aria-hidden="true"
      focusable="false"
      onClick={takeApart}
    >
      <BrickShape brick={GROUND} layer={-0.4} />
      {HOUSE.map((bricks, layer) => (
        <g key={layer} className="house-layer" style={{ '--i': layer } as CSSProperties}>
          {bricks.map((brick) => (
            <BrickShape key={`${brick.x} ${brick.y}`} brick={brick} layer={layer} />
          ))}
        </g>
      ))}
    </svg>
  )
}
