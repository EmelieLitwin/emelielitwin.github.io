import { useRef } from 'react'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'

const COLORS = ['red', 'gold', 'teal', 'pink', 'blue']
const COUNT = 10
const CENTER = { x: 300, y: 292 }
const RADIUS = 222

/** Where something sits on a circle around the middle of the wheel. */
const onCircle = (radius: number, part: number) => ({
  x: CENTER.x + radius * Math.sin(part * 2 * Math.PI),
  y: CENTER.y - radius * Math.cos(part * 2 * Math.PI),
})

const SPOKES = Array.from({ length: COUNT }, (_, i) => i / COUNT)
const BULBS = Array.from({ length: 40 }, (_, i) => i / 40)
const PENNANTS = Array.from({ length: 11 }, (_, i) => {
  const t = (i + 0.5) / 11
  return { x: 42 + 516 * t, y: 596 + 150 * t * (1 - t) * 0.55 }
})

/** A cabin that hangs from its place on the wheel, and stays upright as it goes around. */
function Cabin({ part, color }: { part: number; color: string }) {
  const { x, y } = onCircle(RADIUS, part)
  return (
    <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)})`}>
      <g className="cabin">
        <path d="M-22 22L0 0L22 22" className="cabin-rope" />
        <path d="M-32 30Q0 2 32 30Z" className={`fair-${color}`} />
        <path
          d="M-32 30h64v4a8 7 0 0 1-16 0a8 7 0 0 1-16 0a8 7 0 0 1-16 0a8 7 0 0 1-16 0z"
          className="fair-cream"
        />
        <path d="M-26 38V54M26 38V54" className="cabin-post" />
        <path d="M-30 52H30L25 74Q23 80 16 80H-16Q-23 80-25 74Z" className={`fair-${color}`} />
        <path d="M-30 52H30L29 58H-29Z" className="fair-cream" />
        <circle cy="68" r="5" className="fair-cream" />
        <circle r="6" className="fair-gold" />
      </g>
    </g>
  )
}

/** A big wheel with cabins in many colors. It goes faster for a while when you click. */
export default function FerrisWheel() {
  const ref = useRef<SVGSVGElement>(null)

  const hurry = () => {
    if (prefersReducedMotion()) return
    const turning = ref.current?.querySelectorAll('.wheel, .cabin') ?? []
    const animations = [...turning].flatMap((part) => part.getAnimations())
    animations.forEach((animation) => animation.updatePlaybackRate(7))
    window.setTimeout(() => animations.forEach((animation) => animation.updatePlaybackRate(1)), 2600)
  }

  return (
    <svg
      ref={ref}
      className="ferris-wheel"
      viewBox="0 0 600 740"
      aria-hidden="true"
      focusable="false"
      onClick={hurry}
    >
      {/* The legs behind the wheel */}
      <path d="M300 292L176 690M300 292L424 690" className="wheel-leg wheel-leg-back" />

      <g className="wheel">
        {SPOKES.map((part) => {
          const end = onCircle(RADIUS, part)
          const side = onCircle(RADIUS - 46, part + 0.5 / COUNT)
          return (
            <g key={part} className="wheel-spokes">
              <path d={`M${CENTER.x} ${CENTER.y}L${end.x.toFixed(1)} ${end.y.toFixed(1)}`} />
              <path
                d={`M${CENTER.x} ${CENTER.y}L${side.x.toFixed(1)} ${side.y.toFixed(1)}`}
                className="wheel-spoke-thin"
              />
            </g>
          )
        })}
        <circle cx={CENTER.x} cy={CENTER.y} r={RADIUS} className="wheel-rim" />
        <circle cx={CENTER.x} cy={CENTER.y} r={RADIUS - 46} className="wheel-rim wheel-rim-inner" />
        {BULBS.map((part, i) => {
          const { x, y } = onCircle(RADIUS - 23, part)
          return (
            <circle
              key={part}
              cx={x.toFixed(1)}
              cy={y.toFixed(1)}
              r="4.500"
              className={`fair-bulb fair-bulb-${i % 2}`}
            />
          )
        })}
        {SPOKES.map((part, i) => (
          <Cabin key={part} part={part} color={COLORS[i % COLORS.length]} />
        ))}
      </g>

      {/* The middle, and the legs in front */}
      <path d="M300 292L208 690M300 292L392 690" className="wheel-leg" />
      <path d="M262 456H338M236 568H364" className="wheel-leg wheel-beam" />
      <circle cx={CENTER.x} cy={CENTER.y} r="40" className="fair-red" />
      <circle cx={CENTER.x} cy={CENTER.y} r="31" className="fair-cream" />
      <path
        d="M300 268L306.500 284L324 285L310.500 296L315 313L300 303.500L285 313L289.500 296L276 285L293.500 284Z"
        className="fair-red"
      />

      {/* The ground, with flags and two stalls */}
      <path d="M0 740C60 700 150 682 300 682S540 700 600 740Z" className="fair-ground" />
      <path d="M42 596Q300 712 558 596" className="fair-string" />
      {PENNANTS.map(({ x, y }, i) => (
        <path
          key={x}
          d={`M${(x - 13).toFixed(1)} ${y.toFixed(1)}h26l-13 26z`}
          className={`fair-${COLORS[i % COLORS.length]}`}
        />
      ))}
      <path d="M42 590V706M558 590V706" className="fair-pole" />
      <circle cx="42" cy="588" r="7" className="fair-gold" />
      <circle cx="558" cy="588" r="7" className="fair-gold" />

      <g transform="translate(66 628)">
        <path d="M6 20H94V86H6Z" className="fair-cream" />
        <path d="M6 20H18V86H6ZM30 20H42V86H30ZM54 20H66V86H54ZM78 20H90V86H78Z" className="fair-red" />
        <path d="M22 34H78V62H22Z" className="stall-window" />
        <path d="M16 60H84V68H16Z" className="fair-gold" />
        <path d="M-2 22L12-6H88L102 22Z" className="fair-teal" />
        <path
          d="M-2 22h104v5a8.700 8 0 0 1-17.300 0a8.700 8 0 0 1-17.300 0a8.700 8 0 0 1-17.400 0a8.700 8 0 0 1-17.300 0a8.700 8 0 0 1-17.300 0a8.700 8 0 0 1-17.400 0z"
          className="fair-cream"
        />
      </g>
      <g transform="translate(440 624)">
        <path d="M14 36H86L78 92H22Z" className="fair-cream" />
        <path d="M14 36H26L32 92H22ZM38 36H50V92H42ZM62 36H74L68 92H58Z" className="fair-red" />
        {[
          [22, 28, 12],
          [40, 20, 14],
          [60, 18, 14],
          [78, 28, 12],
          [50, 32, 14],
          [32, 34, 10],
          [68, 34, 11],
          [50, 8, 11],
        ].map(([x, y, r]) => (
          <circle key={`${x} ${y}`} cx={x} cy={y} r={r} className="popcorn" />
        ))}
        <path d="M34 18q4-5 8-2M56 14q5-4 8 1M44 32q4-5 9-1M70 30q4-3 7 1" className="popcorn-line" />
        <path d="M30 54H70V72H30Z" className="fair-gold" />
      </g>
    </svg>
  )
}
