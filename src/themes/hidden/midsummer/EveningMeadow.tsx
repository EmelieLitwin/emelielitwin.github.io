import Birch from './Birch'
import Bloom from './Bloom'
import { pickBloom } from './blooms'
import { vary } from './garland'
import Picnic from './Picnic'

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

const PICNIC = { x: 2, y: 312 }

/** The ones at the back are small, and are painted first. None of them grow through the blanket */
const FLOWERS = Array.from({ length: 78 }, (_, i) => {
  const depth = i / 77
  return {
    x: -720 + ((i * 367) % 1440) + vary(i) * 30,
    y: 222 + depth * 92 + vary(i + 20) * 14,
    size: 0.34 + depth * 0.5,
    height: 30 + vary(i + 60) * 26,
    name: pickBloom(vary(i + 80) * 97),
  }
}).filter(({ x, y }) => Math.abs(x - PICNIC.x) > 205 || y < 236)

/** From the back to the front */
const BIRCHES = [
  { x: -404, y: 214, size: 0.5 },
  { x: 372, y: 210, size: 0.47 },
  { x: 434, y: 216, size: 0.56, isMirrored: true },
  { x: -168, y: 222, size: 0.58 },
  { x: 170, y: 222, size: 0.53, isMirrored: true },
  { x: -556, y: 244, size: 0.76, isMirrored: true },
  { x: 566, y: 246, size: 0.8 },
  { x: -650, y: 262, size: 0.9 },
  { x: 664, y: 264, size: 0.93, isMirrored: true },
]

/** The bottom of the page: a picnic between the birches by a lake, in the light evening. */
export default function EveningMeadow() {
  return (
    <div className="evening-meadow" aria-hidden="true">
      <svg viewBox="-720 0 1440 360" preserveAspectRatio="xMidYMax slice" focusable="false">
        <circle cx="40" cy="128" r="120" fill="#ffe9a3" opacity="0.5" />
        <circle cx="40" cy="128" r="46" fill="#ffd978" />
        <path d={FAR_FOREST} fill="#a5cbb0" />
        <path d={FOREST} fill="#76a886" />
        <path d={`M${-WIDTH} 148H${WIDTH}V236H${-WIDTH}Z`} fill="#a9d4ea" />
        <path d="M-20 160H100M-44 172H124M0 184H80" stroke="#ffe9a3" strokeWidth="5" strokeLinecap="round" />
        <path
          d="M-420 176H-300M-360 188H-220M400 168H520M440 184H600"
          stroke="#cfe8f5"
          strokeWidth="4"
          strokeLinecap="round"
        />

        {/* A cottage on the far shore */}
        <g transform="translate(-78 150)">
          <path d="M-30 0V-26H30V0Z" fill="#b53a31" />
          <path d="M-37-24L0-48L37-24Z" fill="#3b4360" />
          <path d="M-30 0V-26M30 0V-26" stroke="#fff" strokeWidth="4" />
          <path d="M-18-18H-6V-8H-18ZM8-20H18V0H8Z" fill="#fff" />
        </g>

        <path d={`M${-WIDTH} 204Q-500 176-100 202T500 196T${WIDTH} 206V370H${-WIDTH}Z`} fill="#b4d873" />
        {BIRCHES.map((birch) => (
          <Birch key={birch.x} {...birch} />
        ))}
        <path d={`M${-WIDTH} 262Q-420 226 0 258T${WIDTH} 250V370H${-WIDTH}Z`} className="meadow" />

        {FLOWERS.map(({ x, y, size, height, name }, i) => {
          // Cow parsley grows above the others, and bluebells hang
          const isTall = name === 'cowParsley'
          const stalk = height * (isTall ? 1.7 : 1)
          return (
            <g key={i} transform={`translate(${x} ${y - (isTall ? 16 * size : 0)}) scale(${size})`}>
              <path d={`M0 0Q${i % 2 ? 8 : -8} ${stalk / 2} 0 ${stalk + 24}`} className="stem" />
              <path
                d={`M0 ${stalk}q14-4 20-20q-16 2-20 20ZM0 ${stalk + 8}q-14-4-20-18q16 0 20 18Z`}
                className="leaf"
              />
              <Bloom
                name={name}
                size={isTall ? 1.3 : 1}
                turn={name === 'bluebell' ? (i % 2 ? 14 : -14) : i * 23}
              />
            </g>
          )
        })}
        <Picnic {...PICNIC} />
      </svg>
    </div>
  )
}
