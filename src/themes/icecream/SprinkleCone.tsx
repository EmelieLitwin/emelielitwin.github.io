import { useId, type MouseEvent } from 'react'
import { prefersReducedMotion } from '../../hooks/useReducedMotion'

const CONE = 'M122 262H398L278 640Q260 672 242 640Z'

/** The uneven edge where the scoop was pressed down: middle and size of each bump. */
const EDGE = [
  [128, 268, 34],
  [172, 284, 36],
  [222, 276, 34],
  [272, 290, 38],
  [324, 276, 34],
  [366, 284, 32],
  [396, 264, 30],
]

/** Where the sprinkles are, and how they are turned. */
const SPRINKLES = [
  [262, 48, -35],
  [318, 70, 65],
  [232, 104, 10],
  [290, 110, 140],
  [352, 118, 20],
  [146, 172, 45],
  [200, 158, 150],
  [256, 160, 75],
  [316, 168, 0],
  [374, 180, 110],
  [170, 222, 15],
  [226, 216, 60],
  [284, 226, 165],
  [340, 226, 40],
]

/** The scoop gives way a little when somebody pokes it. */
function wobble({ currentTarget }: MouseEvent<SVGSVGElement>) {
  if (prefersReducedMotion()) return
  currentTarget
    .querySelector('.scoop')
    ?.animate(
      { transform: ['none', 'scale(1.06, 0.92)', 'scale(0.96, 1.05)', 'scale(1.02, 0.98)', 'none'] },
      { duration: 700, easing: 'ease-in-out' },
    )
}

/** One scoop of strawberry ice cream with sprinkles. */
export default function SprinkleCone() {
  const clip = useId()

  return (
    <svg className="cone-scene" viewBox="80 10 360 660" aria-hidden="true" focusable="false" onClick={wobble}>
      <clipPath id={clip}>
        <path d={CONE} />
      </clipPath>
      <path d={CONE} className="cone" />
      <g clipPath={`url(#${clip})`} className="cone-lines">
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <path
            key={i}
            d={`M${20 + i * 50} 240L${220 + i * 50} 660M${500 - i * 50} 240L${300 - i * 50} 660`}
          />
        ))}
      </g>

      <g className="scoop">
        <circle cx="260" cy="168" r="146" />
        {EDGE.map(([x, y, r]) => (
          <circle key={x} cx={x} cy={y} r={r} />
        ))}
        <path d="M148 130A122 122 0 0 1 206 62" className="scoop-shine" />
        {SPRINKLES.map(([x, y, turn], i) => (
          <rect
            key={i}
            x="-15"
            y="-5.500"
            width="30"
            height="11"
            rx="5.500"
            transform={`translate(${x} ${y}) rotate(${turn})`}
            className={`sprinkle-${i % 4}`}
          />
        ))}
      </g>
    </svg>
  )
}
