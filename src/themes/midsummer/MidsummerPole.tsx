import { useRef } from 'react'
import { prefersReducedMotion } from '../../hooks/useReducedMotion'
import Birch from './Birch'
import Bloom from './Bloom'
import { BLOOM_NAMES, type BloomName } from './blooms'
import { circleAt, growLeaves, LEAF_COLORS, vary, type Point } from './garland'
import Strawberry from './Strawberry'

const TOP: Point = [280, 62]
const WREATHS = [132, 428]
const ROPES: Point[][] = WREATHS.map((x) => [TOP, [x - 12 * Math.sign(280 - x), 204]])

const POLE = [
  growLeaves(
    [
      [280, 74],
      [280, 590],
    ],
    26,
    17,
    2.4,
  ),
  growLeaves(
    [
      [112, 208],
      [448, 208],
    ],
    24,
    16,
    2.4,
  ),
  ...ROPES.map((rope) => growLeaves(rope, 14, 13, 2.4)),
]
const RING = growLeaves(circleAt(0, 70, 50), 24, 16, 2.2)

/** Just a few, as it is the leaves that matter */
const POLE_FLOWERS: [BloomName, number, number][] = [
  ['daisy', 280, 66],
  ['cornflower', 222, 116],
  ['daisy', 176, 162],
  ['cornflower', 338, 116],
  ['daisy', 384, 162],
  ['clover', 280, 208],
]
const RING_FLOWERS: [BloomName, number, number][] = [
  ['daisy', -48, 78],
  ['cornflower', -28, 110],
  ['clover', 3, 120],
  ['daisy', 34, 107],
  ['buttercup', 50, 72],
]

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
const MEADOW = Array.from({ length: 26 }, (_, i) => {
  const angle = vary(i + 300) * 2 * Math.PI
  const away = 0.3 + vary(i + 340) * 0.62
  return {
    x: 280 + Math.cos(angle) * 262 * away,
    y: 592 + Math.sin(angle) * 46 * away,
    name: BLOOM_NAMES[i % BLOOM_NAMES.length],
  }
}).sort((a, b) => a.y - b.y)

/** A bow in the Swedish colors */
function Bow() {
  return (
    <>
      <path d="M-4 2L-20 42L-10 38L-4 46L4 6ZM4 2L20 42L10 38L4 46L-4 6Z" fill="#2c5fc9" />
      <path d="M-2 4L-13 39L-8 37L2 6ZM2 4L13 39L8 37L-2 6Z" fill="#ffd52e" />
      <path d="M0 0C-12-18-34-14-32 0S-12 14 0 2C12 14 34 14 32 0S12-18 0 0Z" fill="#2c5fc9" />
      <path d="M-4 0C-12-9-25-8-24 0S-12 7-4 1ZM4 0C12-9 25-8 24 0S12 7 4 1Z" fill="#ffd52e" />
      <circle r="6" fill="#2c5fc9" />
    </>
  )
}

/** A midsummer pole covered in birch leaves, with birches behind it. Click, and the wreaths swing. */
export default function MidsummerPole() {
  const svg = useRef<SVGSVGElement>(null)

  function swing() {
    if (prefersReducedMotion()) return
    svg.current?.querySelectorAll('.pole-wreath').forEach((wreath, i) => {
      const side = i ? -1 : 1
      const rotate = [0, 24, -19, 14, -9, 5, -2, 0].map((angle) => `${angle * side}deg`)
      wreath.animate({ rotate }, { duration: 3200, easing: 'ease-in-out' })
    })
  }

  return (
    <svg
      ref={svg}
      className="pole-scene"
      viewBox="0 0 560 650"
      aria-hidden="true"
      focusable="false"
      onClick={swing}
    >
      <ellipse cx="280" cy="594" rx="272" ry="54" className="meadow" />
      <Birch x={88} y={562} size={0.52} />
      <Birch x={480} y={560} size={0.49} isMirrored />
      <Birch x={26} y={584} size={0.63} isMirrored />
      <Birch x={534} y={586} size={0.65} />

      {GRASS.map((d, shade) => (
        <path key={shade} d={d} fill={LEAF_COLORS[shade]} />
      ))}
      {MEADOW.map(({ x, y, name }, i) => (
        <Bloom key={i} name={name} x={x} y={y} size={0.34} turn={i * 50} />
      ))}

      <Strawberry x={196} y={606} size={0.5} turn={-14} />
      <Strawberry x={216} y={613} size={0.44} turn={20} />
      <Strawberry x={366} y={610} size={0.5} turn={12} />

      <path d="M280 62V20" className="flag-pole" />
      <path d="M282 20H330L322 32L330 44H282Z" fill="#2c5fc9" />
      <path d="M294 20H301V29H325L322 32L325 35H301V44H294V35H282V29H294Z" fill="#ffd52e" />

      {POLE.map((leaves, part) =>
        leaves.map((d, shade) => <path key={`${part} ${shade}`} d={d} fill={LEAF_COLORS[shade]} />),
      )}
      {POLE_FLOWERS.map(([name, x, y], i) => (
        <Bloom key={i} name={name} x={x} y={y} size={0.62} turn={i * 37} />
      ))}

      {WREATHS.map((x, i) => (
        <g key={x} transform={`translate(${x} 216) scale(${i ? -1 : 1} 1)`}>
          <g className="pole-wreath">
            {RING.map((d, shade) => (
              <path key={shade} d={d} fill={LEAF_COLORS[shade]} />
            ))}
            {RING_FLOWERS.map(([name, ringX, ringY], flower) => (
              <Bloom key={name + ringX} name={name} x={ringX} y={ringY} size={0.6} turn={flower * 31} />
            ))}
            <Bow />
          </g>
        </g>
      ))}
    </svg>
  )
}
