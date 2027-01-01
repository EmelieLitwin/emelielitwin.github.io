import { useEffect, useId, useRef, useState, type MouseEvent } from 'react'
import { prefersReducedMotion } from '../../hooks/useReducedMotion'
import { UNICORN_PARTS } from '../ui/unicornShape'

const CUP = 'M42 214H258L240 440Q238 464 212 464H88Q62 464 60 440Z'

/** Rows of pearls, every other one shifted half a step. */
const PEARLS = [388, 420, 452].flatMap((y, row) =>
  Array.from({ length: 7 }, (_, i) => ({ x: 24 + i * 42 + (row % 2) * 21, y })),
)

/** Give the cup a shake when somebody pokes it. */
function shake({ currentTarget }: MouseEvent<SVGSVGElement>) {
  if (prefersReducedMotion()) return
  const rotate = ['0deg', '-9deg', '8deg', '-6deg', '4deg', '0deg']
  currentTarget.animate({ rotate }, { duration: 700, easing: 'ease-in-out' })
}

interface BobaCupProps {
  className: string
  flavour?: 'matcha' | 'taro'
  /** Put the unicorn on top of the lid. */
  unicorn?: boolean
}

/** A happy cup of bubble tea. It fills up the first time you scroll to it. */
export default function BobaCup({ className, flavour = 'matcha', unicorn = false }: BobaCupProps) {
  const ref = useRef<SVGSVGElement>(null)
  const clip = useId()
  const [full, setFull] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setFull(true)
        observer.disconnect()
      },
      { threshold: 0.6 },
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <svg
      ref={ref}
      className={`cup cup-${flavour} ${full ? 'is-full' : ''} ${className}`}
      viewBox="24 0 252 468"
      aria-hidden="true"
      focusable="false"
      onClick={shake}
    >
      <clipPath id={clip}>
        <path d={CUP} />
      </clipPath>

      <path d="M178 120L200 24" className="cup-straw" />
      <ellipse
        cx="200.500"
        cy="21"
        rx="11"
        ry="6"
        transform="rotate(13 200.500 21)"
        className="cup-straw-hole"
      />

      <path d={CUP} className="cup-empty" />
      <g clipPath={`url(#${clip})`}>
        <g className="cup-drink">
          <rect y="206" width="300" height="270" className="cup-tea" />
          <path
            d="M-100 350Q-75 374-50 350T0 350T50 350T100 350T150 350T200 350T250 350T300 350T350 350V480H-100Z"
            className="cup-base"
          />
          {PEARLS.map(({ x, y }) => (
            <circle key={`${x} ${y}`} cx={x} cy={y} r="11" className="cup-pearl" />
          ))}
        </g>
      </g>

      <path d="M46 196C46 104 92 72 150 72S254 104 254 196Z" className="cup-lid" />
      <rect x="32" y="180" width="236" height="40" rx="20" className="cup-lid" />
      <path
        d="M32 200A20 20 0 0 0 52 220H248A20 20 0 0 0 268 200Q268 208 248 208H52Q32 208 32 200Z"
        className="cup-lid-edge"
      />
      <path d="M74 158C80 124 98 106 120 98M62 240L70 340" className="cup-shine" />

      <g className="cup-eyes">
        <circle cx="108" cy="276" r="14" />
        <circle cx="192" cy="276" r="14" />
        <circle cx="103" cy="271" r="4.500" fill="#fff" />
        <circle cx="187" cy="271" r="4.500" fill="#fff" />
      </g>
      <path d="M130 296Q150 320 170 296" className="cup-smile" />
      <circle cx="82" cy="304" r="12" className="cup-cheek" />
      <circle cx="218" cy="304" r="12" className="cup-cheek" />

      {unicorn && (
        <g transform="translate(70 2) scale(0.1)">
          {UNICORN_PARTS.map(({ points, color }) => (
            <polygon key={points} points={points} className={`logo-part-${color}`} />
          ))}
        </g>
      )}
    </svg>
  )
}
