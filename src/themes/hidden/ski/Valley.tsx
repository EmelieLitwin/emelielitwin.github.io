import type { MouseEvent } from 'react'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'

const PINE = 'M0-92L26-52H14L36-22H20L46 12H6V28H-6V12H-46L-20-22H-36L-14-52H-26Z'
const PINES = [
  [-560, 118, 1],
  [-500, 130, 0.72],
  [-300, 104, 0.85],
  [-236, 112, 1.1],
  [330, 106, 1.05],
  [392, 118, 0.75],
  [590, 128, 1.1],
]

function jump({ currentTarget }: MouseEvent<SVGGElement>) {
  if (prefersReducedMotion()) return
  currentTarget.animate(
    { transform: ['none', 'translateY(-34px) rotate(-6deg)', 'none', 'translateY(-10px)', 'none'] },
    { duration: 900, easing: 'ease-in-out' },
  )
}

/** The bottom of the slope, with pines and a snowman. */
export default function Valley() {
  return (
    <div className="valley" aria-hidden="true">
      <svg viewBox="-720 0 1440 240" preserveAspectRatio="xMidYMax slice" focusable="false">
        <path d="M-1600 130Q-1000 40-420 110T560 96T1600 130V250H-1600Z" className="valley-back" />
        {PINES.map(([x, y, size]) => (
          <g key={x} transform={`translate(${x} ${y}) scale(${size})`}>
            <path d={PINE} className="pine" />
            <path
              d="M0-92L26-52L14-58L0-48L-14-58L-26-52ZM-36-22L-18-30L0-16L18-30L36-22L20-42H-20Z"
              fill="#fff"
            />
          </g>
        ))}
        <path d="M-1600 176Q-900 120-300 160T700 150T1600 180V250H-1600Z" fill="#fff" />

        <g className="snowman" onClick={jump}>
          <g transform="translate(40 168)">
            <circle cy="-20" r="36" className="snowball" />
            <circle cy="-72" r="26" className="snowball" />
            <path d="M-34-46L-64-62M-54-57L-58-70M34-46L64-66M54-60L60-72" className="snowman-arm" />
            <path d="M-25-56Q0-42 25-56L24-46Q0-32-24-46ZM8-44L20-46L24-20L12-18Z" className="stripe-pink" />
            <circle cx="-8" cy="-78" r="3" className="snowman-eye" />
            <circle cx="10" cy="-78" r="3" className="snowman-eye" />
            <path d="M1-73L24-68L1-66Z" className="stripe-orange" />
          </g>
        </g>
      </svg>
    </div>
  )
}
