import { useRef, useState } from 'react'
import { prefersReducedMotion } from '../../hooks/useReducedMotion'
import Chick from './Chick'
import { Daffodil, Tulip } from './Flowers'
import PaintedEgg, { PATTERN_COUNT } from './PaintedEgg'

const OPEN = 'translateY(-104px)'

/** A chick in a painted egg. Click it, and it hides and comes back in another egg. */
export default function HatchingEgg() {
  const svg = useRef<SVGSVGElement>(null)
  const isBusy = useRef(false)
  const [pattern, setPattern] = useState(0)

  async function hide() {
    const egg = svg.current?.querySelector('.egg')
    const lid = svg.current?.querySelector('.egg-lid')
    if (!egg || !lid || isBusy.current) return
    const next = (pattern + 1) % PATTERN_COUNT
    if (prefersReducedMotion()) {
      setPattern(next)
      return
    }

    isBusy.current = true
    try {
      const close = { duration: 280, easing: 'ease-in', fill: 'forwards' } as const
      const closing = lid.animate({ transform: [OPEN, 'none'] }, close)
      await closing.finished
      setPattern(next)
      const rotate = ['0deg', '-7deg', '7deg', '-6deg', '6deg', '-3deg', '0deg']
      await egg.animate({ rotate }, { duration: 750, easing: 'ease-in-out' }).finished
      closing.cancel()
      lid.animate(
        { transform: ['none', 'translateY(-124px)', 'translateY(-98px)', OPEN] },
        { duration: 520, easing: 'ease-out' },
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
      <ellipse cx="280" cy="540" rx="250" ry="46" className="meadow" />
      <Daffodil x={92} y={536} size={1.5} />
      <Tulip x={462} y={528} size={1.45} color="#b9a2ff" />

      <g transform="translate(280 352) scale(1.34)">
        <g className="egg">
          {/* The inside of the shell, behind the chick */}
          <ellipse cy="8" rx="104" ry="22" className="egg-inside outline" />
          <g className="egg-lid">
            <g className="egg-peek">
              <Chick />
              <PaintedEgg half="top" pattern={pattern} />
            </g>
          </g>
          <PaintedEgg half="bottom" pattern={pattern} />
        </g>
      </g>

      <Tulip x={150} y={566} size={1.1} />
      <Daffodil x={416} y={570} size={1.05} />
      <path
        d="M196 572q-6-30-22-40q24 2 32 28q2-30-4-46q20 14 20 44q10-20 26-28q-8 20-8 42ZM318 574q-4-26-18-36q22 2 28 26q4-28 0-42q18 14 16 42q10-18 24-24q-8 18-8 36Z"
        className="leaf"
      />
    </svg>
  )
}
