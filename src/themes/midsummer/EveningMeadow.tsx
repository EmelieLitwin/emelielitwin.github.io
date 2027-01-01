import type { MouseEvent } from 'react'
import { prefersReducedMotion } from '../../hooks/useReducedMotion'
import Bloom from './Bloom'
import { BLOOM_NAMES } from './blooms'
import Frog from './Frog'
import { growLeaves, LEAF_COLORS, vary, type Point } from './garland'

const WIDTH = 1000

/** Spruces on the other side of the lake, as one shape */
const createForest = (seed: number, step: number, tall: number) =>
  `M${-WIDTH} 152${Array.from({ length: Math.ceil((2 * WIDTH) / step) }, (_, i) => {
    const height = tall * (0.62 + vary(i + seed) * 0.5)
    const half = step * 0.72
    // Three layers of branches on each side
    return `L${-WIDTH + i * step - half} 146l${half * 0.45} ${-height * 0.34}l${-half * 0.16} 1l${half * 0.4} ${-height * 0.33}l${-half * 0.12} 1l${half * 0.43} ${-height * 0.33}l${half * 0.43} ${height * 0.33}l${-half * 0.12} -1l${half * 0.4} ${height * 0.33}l${-half * 0.16} -1l${half * 0.45} ${height * 0.34}`
  }).join('')}V152Z`

const FAR_FOREST = createForest(5, 27, 96)
const FOREST = createForest(60, 22, 66)

/** The ones at the back are small, and are painted first */
const FLOWERS = Array.from({ length: 78 }, (_, i) => {
  const depth = i / 77
  return {
    x: -720 + ((i * 367) % 1440) + vary(i) * 30,
    y: 222 + depth * 92 + vary(i + 20) * 14,
    size: 0.34 + depth * 0.5,
    height: 30 + vary(i + 60) * 26,
    name: BLOOM_NAMES[Math.floor(vary(i + 80) * 29) % BLOOM_NAMES.length],
  }
})

const BIRCHES = [-640, -560, 560, 655].map((x, i) => {
  const branch: Point[] = [
    [x - 50, 44 + (i % 2) * 14],
    [x + 54, 24 + (i % 2) * 22],
  ]
  return {
    x,
    leaves: [
      growLeaves(branch, 96, 20, 1.5),
      growLeaves(
        [
          [x - 26, -10],
          [x + 34, -16],
        ],
        70,
        19,
        1.6,
      ),
    ],
  }
})

const FROGS = [
  { x: -86, y: 318, size: 0.82 },
  { x: 6, y: 330, size: 1 },
  { x: 96, y: 316, size: 0.74 },
]

function jump({ currentTarget }: MouseEvent<SVGGElement>) {
  if (prefersReducedMotion()) return
  currentTarget.animate(
    { translate: ['0', '0 -46px', '0', '0 -14px', '0'] },
    { duration: 850, easing: 'ease-in-out' },
  )
}

/** The bottom of the page: a meadow by a lake, in the light evening. */
export default function EveningMeadow() {
  return (
    <div className="evening-meadow" aria-hidden="true">
      <svg viewBox="-720 0 1440 360" preserveAspectRatio="xMidYMax slice" focusable="false">
        <circle cx="180" cy="128" r="120" fill="#ffe9a3" opacity="0.5" />
        <circle cx="180" cy="128" r="46" fill="#ffd978" />
        <path d={FAR_FOREST} fill="#a5cbb0" />
        <path d={FOREST} fill="#76a886" />
        <path d={`M${-WIDTH} 148H${WIDTH}V236H${-WIDTH}Z`} fill="#a9d4ea" />
        <path
          d="M120 160H240M96 172H264M140 184H220"
          stroke="#ffe9a3"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d="M-420 176H-300M-380 188H-240M400 168H520M440 184H600"
          stroke="#cfe8f5"
          strokeWidth="4"
          strokeLinecap="round"
        />

        {/* A cottage on the far shore */}
        <g transform="translate(-262 150)">
          <path d="M-30 0V-26H30V0Z" fill="#b53a31" />
          <path d="M-37-24L0-48L37-24Z" fill="#3b4360" />
          <path d="M-30 0V-26M30 0V-26" stroke="#fff" strokeWidth="4" />
          <path d="M-18-18H-6V-8H-18ZM8-20H18V0H8Z" fill="#fff" />
        </g>

        <path d={`M${-WIDTH} 204Q-500 176-100 202T500 196T${WIDTH} 206V370H${-WIDTH}Z`} fill="#b4d873" />
        {BIRCHES.map(({ x, leaves }, i) => (
          <g key={x}>
            <path d={`M${x - 9} 262L${x - 5} -20H${x + 5}L${x + 9} 262Z`} fill="#fbfaf4" />
            <path
              d={`M${x - 7} 90h8M${x + 1} 124h7M${x - 8} 158h10M${x} 186h8M${x - 8} 216h9M${x + 1} 236h7`}
              stroke="#3b4360"
              strokeWidth="4"
            />
            <path
              d={`M${x - 44} 62Q${x - 66} 20 ${x - 40} 0Q${x - 30}-40 ${x + 6}-38Q${x + 42}-34 ${x + 46} 2Q${x + 66} 36 ${x + 38} 58Q${x} 84 ${x - 44} 62Z`}
              fill="#4f9a4a"
            />
            {leaves.map((layer, part) =>
              layer.map((d, shade) => <path key={`${i} ${part} ${shade}`} d={d} fill={LEAF_COLORS[shade]} />),
            )}
          </g>
        ))}
        <path d={`M${-WIDTH} 262Q-420 226 0 258T${WIDTH} 250V370H${-WIDTH}Z`} className="meadow" />

        {FLOWERS.map(({ x, y, size, height, name }, i) => (
          <g key={i} transform={`translate(${x} ${y}) scale(${size})`}>
            <path d={`M0 0Q${i % 2 ? 8 : -8} ${height / 2} 0 ${height + 24}`} className="stem" />
            <path
              d={`M0 ${height}q14-4 20-20q-16 2-20 20ZM0 ${height + 8}q-14-4-20-18q16 0 20 18Z`}
              className="leaf"
            />
            <Bloom name={name} turn={i * 23} />
          </g>
        ))}

        {FROGS.map(({ x, y, size }, i) => (
          <g key={x} className="meadow-frog" onClick={jump}>
            <g transform={`translate(${x} ${y}) scale(${size})`}>
              <Frog index={i * 2} />
            </g>
          </g>
        ))}
      </svg>
    </div>
  )
}
