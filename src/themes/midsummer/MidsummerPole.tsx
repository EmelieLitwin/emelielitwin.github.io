import { useEffect, useRef, useState } from 'react'
import { prefersReducedMotion } from '../../hooks/useReducedMotion'
import Bloom from './Bloom'
import { BLOOM_NAMES } from './blooms'
import Frog from './Frog'
import { circleAt, growLeaves, LEAF_COLORS, vary, walk, type Point } from './garland'

const TOP: Point = [280, 62]
const WREATHS = [132, 428]
const ROPES: Point[][] = WREATHS.map((x) => [TOP, [x - 12 * Math.sign(280 - x), 204]])
const RINGS = WREATHS.map((x) => circleAt(x, 286, 50))

const LEAVES = [
  growLeaves(
    [
      [280, 74],
      [280, 590],
    ],
    24,
    17,
  ),
  growLeaves(
    [
      [112, 208],
      [448, 208],
    ],
    22,
    16,
  ),
  ...ROPES.map((rope) => growLeaves(rope, 12, 13)),
  ...RINGS.map((ring) => growLeaves(ring, 20, 15)),
  growLeaves(circleAt(280, 128, 30), 12, 12),
]

/** Flowers along the ropes and the wreaths, in a mix */
const FLOWERS = [
  ...ROPES.flatMap((rope) => walk(rope, 23)),
  ...RINGS.flatMap((ring) => walk(ring, 26)),
  ...walk(circleAt(280, 128, 30), 27),
  ...walk(
    [
      [280, 176],
      [280, 560],
    ],
    48,
  ),
].map(({ x, y }, i) => ({
  x: x + (vary(i) - 0.5) * 9,
  y: y + (vary(i + 50) - 0.5) * 9,
  name: BLOOM_NAMES[Math.floor(vary(i + 9) * 31) % BLOOM_NAMES.length],
  size: 0.46 + vary(i + 30) * 0.2,
}))

/** Flowers in the grass, between and around the frogs */
const MEADOW = Array.from({ length: 30 }, (_, i) => {
  const angle = vary(i + 300) * 2 * Math.PI
  const away = 0.35 + vary(i + 340) * 0.58
  return {
    x: 280 + Math.cos(angle) * 262 * away,
    y: 592 + Math.sin(angle) * 46 * away,
    name: BLOOM_NAMES[i % BLOOM_NAMES.length],
  }
}).sort((a, b) => a.y - b.y)

const GRASS = growLeaves(
  [
    [24, 612],
    [150, 640],
    [410, 640],
    [536, 612],
  ],
  22,
  17,
  4,
)

const FROGS = [0, 1, 2, 3, 4, 5, 6]
const LAP = 7000
const HOPS = 14

/** A bow in the Swedish colors */
function Bow({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} 216)`}>
      <path d="M-4 2L-20 42L-10 38L-4 46L4 6ZM4 2L20 42L10 38L4 46L-4 6Z" fill="#2c5fc9" />
      <path d="M-2 4L-13 39L-8 37L2 6ZM2 4L13 39L8 37L-2 6Z" fill="#ffd52e" />
      <path d="M0 0C-12-18-34-14-32 0S-12 14 0 2C12 14 34 14 32 0S12-18 0 0Z" fill="#2c5fc9" />
      <path d="M-4 0C-12-9-25-8-24 0S-12 7-4 1ZM4 0C12-9 25-8 24 0S12 7 4 1Z" fill="#ffd52e" />
      <circle r="6" fill="#2c5fc9" />
    </g>
  )
}

/** A midsummer pole with frogs around it. Click, and they dance a lap. */
export default function MidsummerPole() {
  const [lap, setLap] = useState(0)
  const frame = useRef(0)

  useEffect(() => () => cancelAnimationFrame(frame.current), [])

  function dance() {
    if (frame.current || prefersReducedMotion()) return
    const start = performance.now()
    const step = (now: number) => {
      const done = Math.min((now - start) / LAP, 1)
      setLap(done === 1 ? 0 : done)
      frame.current = done === 1 ? 0 : requestAnimationFrame(step)
    }
    frame.current = requestAnimationFrame(step)
  }

  const frogs = FROGS.map((index) => {
    const angle = (index / FROGS.length + lap) * 2 * Math.PI
    const depth = Math.sin(angle)
    const hop = Math.abs(Math.sin(lap * HOPS * Math.PI + index)) * 15 * Math.min(1, lap * 20, (1 - lap) * 20)
    return {
      index,
      depth,
      x: 280 + Math.cos(angle) * 216,
      y: 588 + depth * 40 - hop,
      size: 0.86 + depth * 0.16,
    }
  }).sort((a, b) => a.depth - b.depth)

  const draw = ({ index, x, y, size }: (typeof frogs)[number]) => (
    <g key={index} transform={`translate(${x} ${y}) scale(${size})`}>
      <g className="frog" style={{ animationDelay: `${index * -0.37}s` }}>
        <Frog index={index} />
      </g>
    </g>
  )

  return (
    <svg className="pole-scene" viewBox="0 0 560 650" aria-hidden="true" focusable="false" onClick={dance}>
      <ellipse cx="280" cy="594" rx="272" ry="54" className="meadow" />
      {GRASS.map((d, shade) => (
        <path key={shade} d={d} fill={LEAF_COLORS[shade]} />
      ))}
      {MEADOW.map(({ x, y, name }, i) => (
        <Bloom key={i} name={name} x={x} y={y} size={0.34} turn={i * 50} />
      ))}
      {frogs.filter(({ depth }) => depth < 0).map(draw)}

      <path d="M280 62V20" className="flag-pole" />
      <path d="M282 20H330L322 32L330 44H282Z" fill="#2c5fc9" />
      <path d="M294 20H301V29H325L322 32L325 35H301V44H294V35H282V29H294Z" fill="#ffd52e" />

      {LEAVES.map((leaves, part) =>
        leaves.map((d, shade) => <path key={`${part} ${shade}`} d={d} fill={LEAF_COLORS[shade]} />),
      )}
      {FLOWERS.map(({ x, y, name, size }, i) => (
        <Bloom key={i} name={name} x={x} y={y} size={size} turn={i * 37} />
      ))}
      {WREATHS.map((x) => (
        <Bow key={x} x={x} />
      ))}

      {frogs.filter(({ depth }) => depth >= 0).map(draw)}
    </svg>
  )
}
