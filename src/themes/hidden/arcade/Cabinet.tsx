import { useRef } from 'react'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import block from './pictures/block.svg'
import coin from './pictures/coin.svg'
import ground from './pictures/ground-grass.svg'
import hills from './pictures/hills.svg'
import runA from './pictures/unicorn-1.svg'
import runB from './pictures/unicorn-2.svg'

const BUTTONS = [
  { x: 262, y: 428, color: 'pink' },
  { x: 302, y: 420, color: 'yellow' },
  { x: 342, y: 424, color: 'mint' },
  { x: 270, y: 462, color: 'blue' },
  { x: 312, y: 454, color: 'orange' },
  { x: 354, y: 458, color: 'pink' },
]
const BULBS = Array.from({ length: 11 }, (_, i) => 52 + i * 33.6)
const STARS = [
  [104, 166],
  [150, 186],
  [214, 160],
  [262, 196],
  [318, 172],
  [338, 212],
]

/** An arcade machine, where a unicorn runs by itself and jumps over the blocks. It also jumps when you click. */
export default function Cabinet() {
  const unicorn = useRef<SVGGElement>(null)

  const jump = () => {
    if (prefersReducedMotion()) return
    unicorn.current?.animate(
      { transform: ['none', 'translateY(-52px)', 'none'] },
      { duration: 620, easing: 'cubic-bezier(0.3, 0.7, 0.7, 1)' },
    )
  }

  return (
    <svg className="cabinet" viewBox="0 0 440 730" aria-hidden="true" focusable="false" onClick={jump}>
      <defs>
        <clipPath id="arcade-screen">
          <rect x="84" y="140" width="272" height="226" rx="14" />
        </clipPath>
        <linearGradient id="arcade-sky" x2="0" y2="1">
          <stop stopColor="#2a0f6b" />
          <stop offset="0.6" stopColor="#a32f9c" />
          <stop offset="1" stopColor="#ff8a6b" />
        </linearGradient>
        <linearGradient id="arcade-sign" x2="1">
          <stop stopColor="#ff5fa8" />
          <stop offset="1" stopColor="#ff9142" />
        </linearGradient>
      </defs>

      <ellipse cx="220" cy="712" rx="210" ry="16" className="cabinet-shadow" />

      {/* The body */}
      <path
        d="M30 24H410V112L392 130V392L426 470L400 500V706H40V500L14 470L48 392V130L30 112Z"
        className="cabinet-edge"
      />
      <path
        d="M40 34H400V108L382 126V394L414 468L390 496V696H50V496L26 468L58 394V126L40 108Z"
        className="cabinet-body"
      />

      {/* The sign */}
      <rect x="48" y="40" width="344" height="66" rx="6" fill="url(#arcade-sign)" />
      <text x="220" y="92" textAnchor="middle" className="cabinet-sign">
        UNICORN RUN
      </text>
      {BULBS.map((x, i) => (
        <circle key={x} cx={x} cy="112" r="5" className={`cabinet-bulb cabinet-bulb-${i % 2}`} />
      ))}

      {/* The screen */}
      <path d="M66 126H374V386H66Z" className="cabinet-bezel" />
      <g clipPath="url(#arcade-screen)">
        <rect x="84" y="140" width="272" height="226" fill="url(#arcade-sky)" />
        <circle cx="268" cy="262" r="42" className="cabinet-sun" />
        <path d="M220 262H316M222 276H314M230 290H306" className="cabinet-sun-stripes" />
        {STARS.map(([x, y]) => (
          <rect key={x} x={x} y={y} width="4" height="4" className="cabinet-star" />
        ))}
        <g className="cabinet-hills">
          {[0, 1, 2].map((i) => (
            <image key={i} href={hills} x={84 + i * 192} y="270" width="192" height="60" />
          ))}
        </g>
        <g className="cabinet-ground">
          {[0, 1, 2, 3].map((i) => (
            <image key={i} href={ground} x={84 + i * 96} y="330" width="96" height="36" />
          ))}
        </g>
        <g className="cabinet-block">
          <image href={block} width="26" height="26" y="322" />
          <image href={coin} width="20" height="20" x="3" y="246" className="cabinet-coin" />
        </g>
        <g className="cabinet-jump">
          <g ref={unicorn}>
            <image href={runA} x="108" y="288" width="66" height="60" className="cabinet-run-a" />
            <image href={runB} x="108" y="288" width="66" height="60" className="cabinet-run-b" />
          </g>
        </g>
        <text x="96" y="162" className="cabinet-score">
          1UP 002027
        </text>
        <text x="344" y="162" textAnchor="end" className="cabinet-score cabinet-score-best">
          HI 110825
        </text>
        <path d="M84 140H196L120 366H84Z" className="cabinet-glare" />
      </g>

      {/* The panel with the joystick and the buttons */}
      <path d="M62 396H378L410 466L388 490H52L30 466Z" className="cabinet-panel" />
      <path d="M30 466L52 490H388L410 466V474L390 498H50L30 474Z" className="cabinet-panel-edge" />
      <ellipse cx="118" cy="450" rx="34" ry="13" className="cabinet-hole" />
      <path d="M118 448L126 396" className="cabinet-stick" />
      <circle cx="127" cy="388" r="20" className="cabinet-ball" />
      <circle cx="120" cy="381" r="5.500" className="cabinet-shine" />
      {BUTTONS.map(({ x, y, color }) => (
        <g key={`${x} ${y}`} className={`cabinet-button arcade-${color}`}>
          <ellipse cx={x} cy={y + 5} rx="16" ry="10" />
          <ellipse cx={x} cy={y} rx="16" ry="10" />
          <ellipse cx={x - 5} cy={y - 3} rx="5" ry="2.500" className="cabinet-shine" />
        </g>
      ))}

      {/* The front */}
      <path d="M62 510H378V684H62Z" className="cabinet-front" />
      <path d="M62 640L378 548V592L62 684ZM62 596L378 510V530L62 620Z" className="cabinet-stripe" />
      <rect x="152" y="528" width="136" height="132" rx="8" className="cabinet-door" />
      {[170, 232].map((x) => (
        <g key={x}>
          <rect x={x} y="546" width="38" height="52" rx="5" className="cabinet-slot" />
          <rect x={x + 17} y="554" width="4" height="26" rx="2" className="cabinet-light" />
          <rect x={x + 6} y="614" width="26" height="30" rx="4" className="cabinet-return" />
        </g>
      ))}
    </svg>
  )
}
