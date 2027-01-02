import { useRef } from 'react'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'

type Point = [number, number]
type Curve = [Point, Point, Point, Point]

const STRAW = '#efc871'
const SHADE = '#d3a044'
const LINE = '#b07f2e'
const RIBBON = '#c8202f'

interface Part {
  name: string
  /** The outline. The straw and the ribbons are cut along it, so that they always end at the edge. */
  outline: string
  straws: string
  ribbons: string
  isBehind?: boolean
}

/** A leg that stands between two x, with a ribbon at the top and one above the hoof */
const createLeg = (name: string, x: number, isBehind = false): Part => ({
  name,
  outline: `M${x - 17}-86H${x + 17}L${x + 14}-10L${x + 18} 0H${x - 18}L${x - 14}-10Z`,
  straws: [-11, -6, 0, 6, 11].map((dx) => `M${x + dx}-90L${x + dx * 0.9}-10L${x + dx * 1.1} 2`).join(''),
  ribbons: `M${x - 24}-50Q${x}-43 ${x + 24}-50M${x - 24}-18Q${x}-11 ${x + 24}-18`,
  isBehind,
})

/** From the back to the front */
const PARTS: Part[] = [
  createLeg('hind-leg', -44, true),
  createLeg('fore-leg', 40, true),
  createLeg('near-hind-leg', -66),
  createLeg('near-fore-leg', 64),
  {
    name: 'body',
    outline: 'M-82-120C-60-132 20-132 50-126V-72C20-64-60-64-82-76C-92-86-92-110-82-120Z',
    straws: [-116, -107, -98, -89, -80].map((y) => `M-94 ${y}Q-20 ${y * 1.06 + 4} 60 ${y}`).join(''),
    ribbons: 'M-50-136Q-42-98-50-60M-8-136Q0-98-8-60',
  },
  {
    name: 'neck',
    outline: 'M28-60C20-110 26-170 38-206H86C94-170 96-110 84-60Z',
    straws: [-20, -12, -4, 4, 12, 20]
      .map((dx) => `M${56 + dx * 1.15}-56Q${58 + dx * 1.35}-130 ${62 + dx}-210`)
      .join(''),
    ribbons: 'M14-84Q56-74 102-84M14-132L102-168M14-168L102-132M14-194Q62-184 108-194',
  },
  {
    name: 'head',
    outline: 'M34-208C34-232 50-244 72-242L112-224V-194L84-192C66-190 40-192 34-208Z',
    straws: [-4, 4, 12, 20, 28]
      .map((d) => `M34 ${-232 + d}Q70 ${-240 + d * 1.1} 118 ${-220 + d * 0.8}`)
      .join(''),
    ribbons: 'M103-240Q109-210 103-180',
  },
]

const HORN: Curve[] = [
  [
    [64, -236],
    [44, -306],
    [-58, -312],
    [-72, -240],
  ],
  [
    [-72, -240],
    [-80, -192],
    [-22, -176],
    [32, -186],
  ],
]
const TAIL: Curve[] = [
  [
    [-82, -104],
    [-118, -112],
    [-122, -150],
    [-98, -172],
  ],
]

const round = (n: number) => Math.round(n * 10) / 10

/** Places the strands of a braid along curves, every other one leaning the other way */
function createBraid(curves: Curve[], perCurve: number, width: number) {
  return curves.flatMap(([a, b, c, d]) =>
    Array.from({ length: perCurve }, (_, i) => {
      const t = (i + 0.5) / perCurve
      const u = 1 - t
      const at = (axis: 0 | 1) =>
        u ** 3 * a[axis] + 3 * u * u * t * b[axis] + 3 * u * t * t * c[axis] + t ** 3 * d[axis]
      const along = (axis: 0 | 1) =>
        u * u * (b[axis] - a[axis]) + 2 * u * t * (c[axis] - b[axis]) + t * t * (d[axis] - c[axis])
      const angle = Math.atan2(along(1), along(0))
      const side = i % 2 ? 1 : -1
      return {
        x: round(at(0) - Math.sin(angle) * side * width * 0.24),
        y: round(at(1) + Math.cos(angle) * side * width * 0.24),
        turn: round((angle * 180) / Math.PI - side * 32),
      }
    }),
  )
}

function Braid({ curves, perCurve, width }: { curves: Curve[]; perCurve: number; width: number }) {
  return createBraid(curves, perCurve, width).map(({ x, y, turn }) => (
    <g key={`${x} ${y}`} transform={`translate(${x} ${y}) rotate(${turn})`}>
      <ellipse rx={width * 0.72} ry={width * 0.36} fill={STRAW} stroke={LINE} strokeWidth="1.5" />
      <path d={`M${-width * 0.5} 0H${width * 0.5}`} stroke={SHADE} strokeWidth="2" strokeLinecap="round" />
    </g>
  ))
}

/** A goat of straw, about 300 tall, with the ground in the origin. In Gävle they tend to catch fire. */
export default function StrawGoat() {
  const goat = useRef<SVGGElement>(null)

  function setOnFire() {
    const isBurning = goat.current?.getAnimations({ subtree: true }).some(({ id }) => id === 'fire')
    if (isBurning || prefersReducedMotion()) return
    const animate = (selector: string, keyframes: Keyframe[]) =>
      goat.current?.querySelector(selector)?.animate(keyframes, { id: 'fire', duration: 7000 })
    animate('.goat-flames', [
      { opacity: 0, scale: '1 0.2' },
      { opacity: 1, scale: '1 1', offset: 0.12 },
      { opacity: 1, scale: '1 1.1', offset: 0.55 },
      { opacity: 0, scale: '1 0.3', offset: 0.72 },
      { opacity: 0, scale: '1 0.2' },
    ])
    // Burnt down, and then there is a new one
    animate('.goat-straw', [
      { opacity: 1 },
      { opacity: 1, offset: 0.25 },
      { opacity: 0, offset: 0.6 },
      { opacity: 0, offset: 0.88 },
      { opacity: 1 },
    ])
  }

  return (
    <g ref={goat} className="straw-goat" onClick={setOnFire}>
      <path
        className="goat-frame"
        d="M-66-6V-98H60M62-6V-214L104-210M-44-6V-98M40-6V-98"
        stroke="#1a2138"
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <g className="goat-straw">
        <Braid curves={TAIL} perCurve={9} width={17} />
        {PARTS.map(({ name, outline, straws, ribbons, isBehind }) => (
          <g key={name}>
            <clipPath id={`goat-${name}`}>
              <path d={outline} />
            </clipPath>
            <g clipPath={`url(#goat-${name})`}>
              <path d={outline} fill={isBehind ? SHADE : STRAW} />
              <path d={straws} fill="none" stroke={isBehind ? LINE : SHADE} strokeWidth="2.5" />
              <path d={ribbons} fill="none" stroke="#8f1521" strokeWidth="13" />
              <path d={ribbons} fill="none" stroke={RIBBON} strokeWidth="10" />
            </g>
            <path d={outline} fill="none" stroke={LINE} strokeWidth="2" strokeLinejoin="round" />
          </g>
        ))}
        {/* The cut ends of the straw make the nose */}
        <path
          d="M110-222L130-229M110-216L134-219M110-210L136-209M110-204L134-199M110-198L130-189"
          stroke={STRAW}
          strokeWidth="7"
          strokeLinecap="round"
        />
        <path
          d="M112-219L131-224M112-213L134-214M112-207L134-204M112-201L131-194"
          stroke={SHADE}
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="80" cy="-219" r="4" fill="#1a2138" />
        <Braid curves={HORN} perCurve={15} width={21} />
        {/* A bow on the tail */}
        <g transform="translate(-103 -160)">
          <path d="M-3 2L-20 34L-10 31L-4 38L6 4ZM3 2L16 36L21 28L31 30L8 0Z" fill="#8f1521" />
          <path d="M0 0C-12-18-34-16-32-2S-12 12 0 2C12 12 34 12 32-2S12-18 0 0Z" fill={RIBBON} />
          <circle r="6" fill="#8f1521" />
        </g>
      </g>
      <g className="goat-flames" opacity="0">
        <path
          d="M-112 0C-138-66-98-98-106-152C-70-130-74-98-54-92C-48-144-70-186-26-242C-16-186 24-176 22-120C46-142 38-194 78-280C84-210 136-200 130-132C152-150 150-176 170-196C178-132 160-54 120 0Z"
          fill="#ff7a1c"
        />
        <path
          d="M-82 0C-102-44-68-72-72-108C-48-94-48-66-32-62C-28-100-40-128-10-166C-2-124 26-116 24-78C42-94 42-128 70-178C76-130 114-122 106-78C120-88 122-104 134-114C138-68 122-34 96 0Z"
          fill="#ffd25e"
        />
      </g>
    </g>
  )
}
