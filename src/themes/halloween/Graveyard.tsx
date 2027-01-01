import BareTree from './BareTree'
import Bat from './Bat'
import { SittingCat } from './Cat'
import { INK, INK_LIGHT } from './colors'
import Ghost from './Ghost'
import Pumpkin from './Pumpkin'
import { DancingSkeleton } from './Skeleton'

const TREES = [
  { x: -640, y: 268, size: 1, kind: 0 },
  { x: -470, y: 244, size: 0.6, kind: 2 },
  { x: 640, y: 270, size: 1.02, kind: 1 },
  { x: 224, y: 232, size: 0.5, kind: 2 },
]

/** Round, pointed and shaped like a cross */
const STONES = [
  'M-26 20V-34Q-26-62 0-62T26-34V20Z',
  'M-24 20V-40L0-62L24-40V20Z',
  'M-9 20V-22H-28V-40H-9V-64H9V-40H28V-22H9V20Z',
]
const GRAVES = [
  { x: -560, y: 268, size: 0.9, kind: 0, turn: -6 },
  { x: -388, y: 262, size: 0.8, kind: 2, turn: 5 },
  { x: -300, y: 276, size: 1, kind: 1, turn: -3 },
  { x: 330, y: 272, size: 1, kind: 0, turn: 4 },
  { x: 424, y: 262, size: 0.85, kind: 2, turn: -6 },
  { x: 540, y: 276, size: 1, kind: 1, turn: 3 },
]
const PUMPKINS = [
  { x: -640, y: 322, size: 0.5, face: 3 },
  { x: -215, y: 318, size: 0.42, face: 1 },
  { x: -148, y: 306, size: 0.62, face: 0 },
  { x: 178, y: 310, size: 0.54, face: 5 },
  { x: 480, y: 326, size: 0.46, face: 4 },
  { x: 640, y: 316, size: 0.6, face: 2 },
]

/** The bottom of the page: the skeletons throw a party below a crooked house. */
export default function Graveyard() {
  return (
    <div className="graveyard" aria-hidden="true">
      <svg viewBox="-720 0 1440 360" preserveAspectRatio="xMidYMax slice" focusable="false">
        <path d="M-1000 240Q-620 168-300 214T260 196T1000 222V370H-1000Z" className="graveyard-far" />

        {/* A crooked house on the hill */}
        <g transform="translate(20 212)">
          <path
            d="M-96 10L-90-62H-66L-60-112H-22L-20-74H24L30-142H72L76-56H98L104 10Z"
            fill={INK_LIGHT}
            stroke={INK_LIGHT}
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <path
            d="M-70-108L-46-166L-12-108ZM20-138L46-208L82-138ZM-102-58L-78-84L-58-58ZM-26-70L2-96L30-70ZM68-52L88-76L106-52Z"
            fill={INK}
            stroke={INK}
            strokeWidth="5"
            strokeLinejoin="round"
          />
          <g className="house-windows">
            <path d="M-50-98H-34V-76H-50ZM43-126H59V-102H43ZM-80-44H-66V-24H-80ZM-38-50H-22V-28H-38ZM40-76H60V-52H40ZM78-38H90V-18H78Z" />
            <path d="M-14 10V-34Q-14-50 2-50T18-34V10Z" />
          </g>
          <path
            d="M-42-98V-76M51-126V-102M-73-44V-24M-30-50V-28M50-76V-52M43-114H59M40-64H60M2-50V10"
            stroke={INK_LIGHT}
            strokeWidth="3"
          />
        </g>

        {TREES.map((tree) => (
          <BareTree key={tree.x} {...tree} />
        ))}
        {[-250, 300, 372].map((x, i) => (
          <g key={x} transform={`translate(${x} ${[70, 46, 92][i]}) scale(${[0.5, 0.42, 0.3][i]})`}>
            <g className="scene-bat" style={{ animationDelay: `${i * -0.6}s` }}>
              <Bat />
            </g>
          </g>
        ))}

        <path d="M-1000 268Q-560 226-180 262T420 256T1000 262V370H-1000Z" className="graveyard-middle" />
        {GRAVES.map(({ x, y, size, kind, turn }) => (
          <g key={x} transform={`translate(${x} ${y}) rotate(${turn}) scale(${size})`}>
            <path d={STONES[kind]} className="grave" />
            {kind < 2 && <path d="M-12-32H12M-12-20H12M-8-8H8" className="grave-text" />}
          </g>
        ))}
        <g transform="translate(-462 214) scale(.6)">
          <g className="scene-ghost">
            <Ghost />
          </g>
        </g>
        <path d="M-1000 300Q-520 262 0 296T1000 288V370H-1000Z" className="graveyard-near" />

        <g className="dancer" transform="translate(-20 330) scale(.86)">
          <DancingSkeleton />
        </g>
        <g className="dancer" transform="translate(88 322) scale(-.66 .66)">
          <DancingSkeleton />
        </g>
        {PUMPKINS.map(({ x, y, size, face }) => (
          <g key={x} transform={`translate(${x} ${y}) scale(${size})`}>
            <Pumpkin face={face} />
          </g>
        ))}
        <g transform="translate(386 346) scale(.62)">
          <SittingCat />
        </g>
      </svg>
    </div>
  )
}
