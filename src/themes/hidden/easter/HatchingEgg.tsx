import { useId, useRef, useState } from 'react'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import Chick from './Chick'
import { Daffodil, GrapeHyacinth, Pansy, Tulip } from './Flowers'
import PaintedEgg, { PATTERN_COUNT } from './PaintedEgg'

/** The chick can only be seen above the crack, and inside the shell */
const VISIBLE =
  'M-300-400H300V0H107C110 15 110 28 110 40C110 110 60 150 0 150S-110 110-110 40C-110 28-110 15-107 0H-300Z'

const HIDDEN = 'translateY(230px)'

/** A chick in a painted egg. Click it, and it hides and comes back in another egg. */
export default function HatchingEgg() {
  const clip = useId()
  const svg = useRef<SVGSVGElement>(null)
  const isBusy = useRef(false)
  const [pattern, setPattern] = useState(0)

  async function hide() {
    const egg = svg.current?.querySelector('.egg')
    const chick = svg.current?.querySelector('.egg-chick')
    if (!egg || !chick || isBusy.current) return
    const next = (pattern + 1) % PATTERN_COUNT
    if (prefersReducedMotion()) {
      setPattern(next)
      return
    }

    isBusy.current = true
    try {
      const diving = chick.animate(
        { transform: ['none', 'translateY(-16px)', HIDDEN] },
        { duration: 380, easing: 'ease-in', fill: 'forwards' },
      )
      await diving.finished
      const rotate = ['0deg', '-7deg', '7deg', '-6deg', '6deg', '-3deg', '0deg']
      const wobble = egg.animate({ rotate }, { duration: 750, easing: 'ease-in-out' })
      setPattern(next)
      await wobble.finished
      diving.cancel()
      chick.animate(
        { transform: [HIDDEN, 'translateY(-26px)', 'translateY(8px)', 'none'] },
        { duration: 560, easing: 'ease-out' },
      )
    } catch {
      // The theme changed in the meantime
    }
    isBusy.current = false
  }

  return (
    <svg
      ref={svg}
      className="egg-scene"
      viewBox="0 0 560 600"
      aria-hidden="true"
      focusable="false"
      onClick={() => void hide()}
    >
      <clipPath id={clip}>
        <path d={VISIBLE} />
      </clipPath>
      <ellipse cx="280" cy="546" rx="250" ry="46" className="meadow" />
      <Daffodil x={58} y={544} size={1.4} />
      <Tulip x={108} y={556} size={1.25} color="#ffb02e" />
      <Daffodil x={500} y={540} size={1.45} />
      <GrapeHyacinth x={458} y={560} size={1.3} />

      <g transform="translate(280 322) scale(1.54)">
        <g className="egg">
          {/* The inside of the shell, behind the chick */}
          <ellipse cy="8" rx="104" ry="22" className="egg-inside" />
          <g clipPath={`url(#${clip})`}>
            <g className="egg-chick">
              <g className="egg-peek">
                <g transform="translate(0 34) scale(1.62)">
                  <Chick
                    isHatching
                    hat={
                      <g transform="translate(0 -97) rotate(2) scale(0.44 0.3)">
                        <PaintedEgg half="top" pattern={pattern} />
                      </g>
                    }
                  />
                </g>
              </g>
            </g>
          </g>
          <PaintedEgg half="bottom" pattern={pattern} />
        </g>
      </g>

      <GrapeHyacinth x={80} y={576} size={1} />
      <Pansy x={142} y={586} size={1.15} />
      <Tulip x={424} y={578} size={0.95} color="#b9a2ff" />
      <Pansy x={492} y={584} size={1.1} color="#a8327f" />
      <path
        d="M196 572q-6-30-22-40q24 2 32 28q2-30-4-46q20 14 20 44q10-20 26-28q-8 20-8 42ZM318 574q-4-26-18-36q22 2 28 26q4-28 0-42q18 14 16 42q10-18 24-24q-8 18-8 36Z"
        className="leaf"
      />
    </svg>
  )
}
