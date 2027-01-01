import { useRef } from 'react'
import { prefersReducedMotion } from '../../hooks/useReducedMotion'
import BareTree from './BareTree'
import Bat from './Bat'
import { SittingCat } from './Cat'
import Ghost from './Ghost'
import Pumpkin from './Pumpkin'
import WitchHat from './WitchHat'

const BATS = [
  { x: 190, y: 150, size: 0.62 },
  { x: 404, y: 108, size: 0.44 },
  { x: 452, y: 178, size: 0.3 },
]

/** A pumpkin in a witch hat and a black cat in front of the full moon. Click, and the bats take off. */
export default function PumpkinScene() {
  const svg = useRef<SVGSVGElement>(null)

  function scare() {
    if (prefersReducedMotion()) return
    svg.current?.querySelectorAll('.scene-bat').forEach((bat, i) => {
      const side = i ? 1 : -1
      bat.animate(
        [
          { translate: '0 0', easing: 'ease-in' },
          { translate: `${side * 260}px -190px`, opacity: 0, offset: 0.4 },
          { translate: `${side * -240}px -60px`, opacity: 0, offset: 0.42 },
          { translate: '0 0', opacity: 1, easing: 'ease-out' },
        ],
        { duration: 3200, delay: i * 130 },
      )
    })
    svg.current?.querySelectorAll('.scene-ghost').forEach((ghost) => {
      ghost.animate({ scale: [1, 1.35, 0.94, 1] }, { duration: 900, easing: 'ease-in-out' })
    })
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
      <circle cx="318" cy="258" r="232" fill="#ffcf70" />
      <path
        d="M196 92a30 30 0 1 0 .1 0ZM470 214a42 42 0 1 0 .1 0ZM402 62a17 17 0 1 0 .1 0ZM128 262a22 22 0 1 0 .1 0ZM352 128a12 12 0 1 0 .1 0Z"
        fill="#f9bb56"
      />

      <BareTree x={556} y={582} size={1.28} kind={0} />
      <BareTree x={56} y={592} size={0.56} kind={1} />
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
      <path d="M-20 606Q310 572 640 606Q560 656 310 656T-20 606Z" className="hill-front" />

      <g transform="translate(96 372) scale(.82)">
        <g className="scene-ghost">
          <Ghost isScary />
        </g>
      </g>

      <g transform="translate(282 462) scale(1.62)">
        <Pumpkin face={0} />
      </g>
      <g transform="translate(272 356) rotate(-9) scale(1.22)">
        <WitchHat />
      </g>

      <g transform="translate(480 598) scale(1.02)">
        <SittingCat />
      </g>
      <g transform="translate(106 572) scale(.52)">
        <Pumpkin face={2} />
      </g>
    </svg>
  )
}
