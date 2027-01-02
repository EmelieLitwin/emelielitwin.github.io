import { useRef, useState, type CSSProperties } from 'react'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { brickPaths, project, type Brick } from './bricks'
import Flowers from './Flowers'
import { HOUSE } from './house'
import { UNICORN } from './unicorn'
import UnicornFace from './UnicornFace'

const GROUND: Brick = { x: -2, y: -1, w: 12, d: 12, color: 'blue', height: 0.4 }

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

/** Lifts the layers off one by one, from the top down. */
function takeApart(model: SVGSVGElement) {
  const layers = [...model.querySelectorAll('.model-layer')].reverse()
  return Promise.all(
    layers.map(
      (layer, i) =>
        layer.animate(
          { transform: ['none', 'translateY(-150px)'], opacity: [1, 0] },
          { duration: 260, delay: i * 45, easing: 'ease-in', fill: 'forwards' },
        ).finished,
    ),
  )
}

/** A unicorn of bricks that builds itself. Click it to make a house of the bricks, and back again. */
export default function BrickModel() {
  const svg = useRef<SVGSVGElement>(null)
  const isBusy = useRef(false)
  const [isUnicorn, setIsUnicorn] = useState(true)
  const { layers, flowerBeds } = isUnicorn ? UNICORN : HOUSE

  async function rebuild() {
    if (isBusy.current || !svg.current) return
    isBusy.current = true
    // Rejects if the theme changes before the last layer is off
    if (!prefersReducedMotion()) await takeApart(svg.current).catch(() => {})
    setIsUnicorn(!isUnicorn)
    isBusy.current = false
  }

  return (
    <svg
      ref={svg}
      className="brick-model"
      viewBox="-322 -310 490 550"
      aria-hidden="true"
      focusable="false"
      onClick={rebuild}
    >
      <BrickShape brick={GROUND} layer={-0.4} />
      <g key={String(isUnicorn)}>
        {layers.map((bricks, layer) => (
          <g key={layer} className="model-layer" style={{ '--i': layer } as CSSProperties}>
            {bricks.map((brick) => (
              <BrickShape key={`${brick.x} ${brick.y}`} brick={brick} layer={layer} />
            ))}
            {layer === 0 &&
              flowerBeds.map(([x, y], i) => (
                <Flowers key={y} {...project(x, y, 0)} isTurned={i % 2 === 1} color={i ? 'yellow' : 'sky'} />
              ))}
            {isUnicorn && layer === layers.length - 1 && <UnicornFace />}
          </g>
        ))}
      </g>
    </svg>
  )
}
