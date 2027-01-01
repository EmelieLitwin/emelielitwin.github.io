import { useId, type MouseEvent, type ReactNode } from 'react'
import { prefersReducedMotion } from '../../hooks/useReducedMotion'

const CONE = 'M132 420H388L276 742Q260 768 244 742Z'

/** Where the sprinkles are on the top scoop, and how they are turned. */
const SPRINKLES = [
  [200, 62, 20],
  [236, 34, -40],
  [282, 30, 60],
  [322, 62, -20],
  [178, 104, 80],
  [346, 106, 30],
  [262, 62, 10],
]

interface ScoopProps {
  y: number
  r: number
  flavour: string
  /** Mouth and eyes, drawn around the middle of the scoop. */
  children: ReactNode
}

function Scoop({ y, r, flavour, children }: ScoopProps) {
  return (
    <g className={`scoop scoop-${flavour}`}>
      <g transform={`translate(260 ${y})`}>
        <circle r={r} />
        {/* The uneven edge where the scoop was pressed down */}
        {[-0.86, -0.56, -0.2, 0.18, 0.54, 0.86].map((x, i) => (
          <circle key={x} cx={x * r} cy={r * (0.62 + (i % 2) * 0.1)} r={r * 0.25} />
        ))}
        <path
          d={`M${-r * 0.72} ${-r * 0.28}A${r * 0.78} ${r * 0.78} 0 0 1 ${-r * 0.3} ${-r * 0.72}`}
          className="scoop-shine"
        />
        {children}
        <circle cx={-r * 0.56} cy={r * 0.34} r={r * 0.11} className="scoop-cheek" />
        <circle cx={r * 0.56} cy={r * 0.34} r={r * 0.11} className="scoop-cheek" />
      </g>
    </g>
  )
}

/** The scoops lose their balance, the top one the most. */
function wobble({ currentTarget }: MouseEvent<SVGSVGElement>) {
  if (prefersReducedMotion()) return
  currentTarget.querySelectorAll('.scoop').forEach((scoop, i) => {
    const far = (i + 1) * 16
    scoop.animate(
      { translate: ['0', `${-far}px`, `${far}px`, `${-far / 2}px`, `${far / 3}px`, '0'] },
      { duration: 1000, delay: i * 50, easing: 'ease-in-out' },
    )
  })
}

/** Three happy scoops in a cone. */
export default function HappyCone() {
  const clip = useId()

  return (
    <svg
      className="cone-scene"
      viewBox="60 -24 400 786"
      aria-hidden="true"
      focusable="false"
      onClick={wobble}
    >
      <clipPath id={clip}>
        <path d={CONE} />
      </clipPath>
      <path d={CONE} className="cone" />
      <g clipPath={`url(#${clip})`} className="cone-lines">
        {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
          <path
            key={i}
            d={`M${20 + i * 46} 400L${220 + i * 46} 770M${500 - i * 46} 400L${300 - i * 46} 770`}
          />
        ))}
      </g>

      <Scoop y={370} r={126} flavour="blueberry">
        <g className="scoop-eyes">
          <circle cx="-40" cy="14" r="12" />
          <circle cx="40" cy="14" r="12" />
        </g>
        <path d="M-22 34Q0 58 22 34" className="scoop-mouth" />
      </Scoop>

      <Scoop y={226} r={114} flavour="mint">
        <g className="scoop-eyes">
          <circle cx="-36" cy="10" r="11" />
        </g>
        <path d="M24 12Q36 0 48 12M-20 28Q0 50 20 28" className="scoop-mouth" />
      </Scoop>

      <Scoop y={92} r={102} flavour="strawberry">
        <g className="scoop-eyes">
          <circle cx="-34" cy="18" r="11" />
          <circle cx="34" cy="18" r="11" />
        </g>
        <path d="M-14 34H14Q14 54 0 54T-14 34Z" className="scoop-open-mouth" />
        <g transform="translate(-260 -92)">
          {SPRINKLES.map(([x, y, turn], i) => (
            <rect
              key={i}
              x={-11}
              y={-4}
              width="22"
              height="8"
              rx="4"
              transform={`translate(${x} ${y}) rotate(${turn})`}
              className={`sprinkle-${i % 4}`}
            />
          ))}
        </g>
      </Scoop>
    </svg>
  )
}
