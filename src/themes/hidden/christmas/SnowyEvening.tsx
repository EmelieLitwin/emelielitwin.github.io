import { useRef, useState } from 'react'
import { useSkyBehindHeader } from '../useSkyBehindHeader'
import { LIGHTS, SPRUCE } from './lights'
import evening from './pictures/evening.webp'

const GROUPS = [0, 1, 2]
const COLORS = ['#ff6b5e', '#ffd36a', '#7cc4ff', '#8ee08a', '#ff9fd0']

/** A snowy evening with a red cottage and a spruce. Click to change between white and colored lights. */
export default function SnowyEvening() {
  const scene = useRef<HTMLDivElement>(null)
  const [isColorful, setColorful] = useState(false)
  useSkyBehindHeader(scene)

  return (
    <div ref={scene} className="snowy-evening" aria-hidden="true" onClick={() => setColorful(!isColorful)}>
      <img src={evening} alt="" width="1600" height="900" className="evening-layer" />
      {/* They twinkle a few at a time, and each group is a layer of its own to keep it smooth */}
      {GROUPS.map((group) => (
        <svg
          key={group}
          className="evening-layer bulbs"
          viewBox="0 0 1600 900"
          preserveAspectRatio="xMidYMid slice"
          focusable="false"
          style={{ animationDelay: `${group * -1.5}s` }}
        >
          {LIGHTS.map(({ x, y, size }, i) => {
            if (i % GROUPS.length !== group) return null
            const color = isColorful ? COLORS[i % COLORS.length] : '#ffe2a0'
            return (
              <g key={i}>
                <circle cx={x} cy={y} r={size * 2.4} fill={color} opacity="0.35" />
                <circle cx={x} cy={y} r={size} fill={color} />
                <circle cx={x} cy={y} r={size * 0.5} fill="#fff" opacity="0.85" />
              </g>
            )
          })}
        </svg>
      ))}
      <svg
        className="evening-layer"
        viewBox="0 0 1600 900"
        preserveAspectRatio="xMidYMid slice"
        focusable="false"
      >
        <defs>
          <radialGradient id="star-glow">
            <stop stopColor="#ffe9a8" stopOpacity="0.9" />
            <stop offset="0.35" stopColor="#ffc65c" stopOpacity="0.35" />
            <stop offset="1" stopColor="#ffc65c" stopOpacity="0" />
          </radialGradient>
        </defs>
        <g transform={`translate(${SPRUCE.x} ${SPRUCE.y - SPRUCE.height - 8})`}>
          <circle r="90" fill="url(#star-glow)" />
          <path
            d="M0-32L8-10L31-10L13 4L20 27L0 13L-20 27L-13 4L-31-10L-8-10Z"
            fill="#ffe08a"
            stroke="#fff6d8"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </g>
      </svg>
      <div className="snowfall" />
      <div className="snowfall is-close" />
    </div>
  )
}
