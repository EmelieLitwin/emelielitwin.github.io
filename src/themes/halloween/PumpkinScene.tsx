import { useRef } from 'react'
import { prefersReducedMotion } from '../../hooks/useReducedMotion'
import BareTree from './BareTree'
import Bat from './Bat'
import { AngryCat } from './Cat'
import Fog from './Fog'
import Ghost from './Ghost'
import Pumpkin from './Pumpkin'
import { BoneHand } from './Skeleton'
import WitchHat from './WitchHat'

const BATS = [
  { x: 186, y: 142, size: 0.7 },
  { x: 372, y: 84, size: 0.46 },
  { x: 250, y: 74, size: 0.3 },
]

/**
 * A lantern in a witch hat below a red moon, with something coming up through the ground beside it.
 * Click, and the candle goes out for a moment.
 */
export default function PumpkinScene() {
  const svg = useRef<SVGSVGElement>(null)

  function scare() {
    if (prefersReducedMotion()) return
    const animateAll = (selector: string, keyframes: Keyframe[], duration: number, delay = 0) =>
      svg.current?.querySelectorAll(selector).forEach((part, i) => {
        part.animate(keyframes, { duration, delay: delay * i })
      })

    animateAll(
      '.pumpkin-light',
      [
        { opacity: 1 },
        { opacity: 0, offset: 0.08 },
        { opacity: 0, offset: 0.6 },
        { opacity: 1, offset: 0.68 },
        { opacity: 1 },
      ],
      2200,
    )
    // It has come closer when the light is back
    animateAll(
      '.scene-ghost',
      [
        { scale: 1 },
        { scale: 1, offset: 0.3 },
        { scale: 1.75, translate: '40px 10px', offset: 0.6 },
        { scale: 1.75, translate: '40px 10px', offset: 0.78 },
        { scale: 1 },
      ],
      2200,
    )
    animateAll(
      '.scene-bat',
      [
        { translate: '0 0' },
        { translate: '260px -200px', opacity: 0, offset: 0.4 },
        { translate: '-260px -60px', opacity: 0, offset: 0.42 },
        { translate: '0 0', opacity: 1 },
      ],
      3200,
      130,
    )
  }

  return (
    <svg
      ref={svg}
      className="pumpkin-scene"
      viewBox="0 0 620 640"
      aria-hidden="true"
      focusable="false"
      onClick={scare}
    >
      <defs>
        <radialGradient id="red-moon" cx="0.42" cy="0.38">
          <stop stopColor="#ffb04a" />
          <stop offset="0.6" stopColor="#f07a22" />
          <stop offset="1" stopColor="#b93a12" />
        </radialGradient>
        <radialGradient id="moon-haze">
          <stop offset="0.55" stopColor="#c2410c" stopOpacity="0.5" />
          <stop offset="1" stopColor="#c2410c" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="candle-light">
          <stop stopColor="#ff8a1f" stopOpacity="0.55" />
          <stop offset="1" stopColor="#ff8a1f" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="318" cy="250" r="330" fill="url(#moon-haze)" />
      <circle cx="318" cy="250" r="222" fill="url(#red-moon)" />
      <path
        d="M206 92a30 30 0 1 0 .1 0ZM464 190a42 42 0 1 0 .1 0ZM402 62a17 17 0 1 0 .1 0ZM140 250a22 22 0 1 0 .1 0ZM300 120a12 12 0 1 0 .1 0ZM420 120a9 9 0 1 0 .1 0Z"
        fill="#a8330f"
        opacity="0.35"
      />

      <BareTree x={566} y={586} size={1.34} kind={0} />
      <BareTree x={40} y={592} size={0.6} kind={1} />
      {BATS.map(({ x, y, size }, i) => (
        <g key={x} transform={`translate(${x} ${y}) scale(${size})`}>
          <g className="scene-bat" style={{ animationDelay: `${i * -0.7}s` }}>
            <Bat />
          </g>
        </g>
      ))}

      <path
        d="M-20 606Q30 582 90 576Q310 546 540 576Q600 584 640 606Q560 656 310 656T-20 606Z"
        className="hill"
      />

      <g transform="translate(92 352) scale(1.050)">
        <g className="scene-ghost">
          <Ghost isScary />
        </g>
      </g>

      {/* The cat stands on a grave */}
      <g transform="translate(486 588) rotate(3)">
        <path d="M-64 10V-112Q-64-156 0-156T64-112V10Z" className="grave" />
        <path d="M30-150L18-122L34-104L26-84" className="grave-crack" />
        <path d="M-34-104H-4M-34-84H14M-34-64H2" className="grave-text" />
      </g>
      <g transform="translate(488 436) scale(.9)">
        <AngryCat />
      </g>

      <ellipse cx="276" cy="500" rx="300" ry="150" fill="url(#candle-light)" />
      <g transform="translate(276 474) scale(1.600)">
        <Pumpkin face={0} />
      </g>
      <g transform="translate(262 372) rotate(-9) scale(1.200)">
        <WitchHat />
      </g>

      <g transform="translate(96 578) scale(.92)">
        <g className="rising-hand">
          <BoneHand arm={34} />
        </g>
      </g>
      <path d="M-20 606Q40 588 96 586Q310 572 640 606Q560 656 310 656T-20 606Z" className="hill-front" />
      <g transform="translate(310 0)">
        <Fog y={588} width={760} height={120} />
      </g>
    </svg>
  )
}
