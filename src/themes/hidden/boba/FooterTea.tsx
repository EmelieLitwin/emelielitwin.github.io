import type { CSSProperties, PointerEvent } from 'react'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'

const COLUMNS = 20
const ROWS = 3

/** Every pearl drifts at its own pace, so that they never move in step. */
const PEARLS = Array.from({ length: COLUMNS * ROWS }, (_, i) => {
  const row = i % ROWS
  const column = Math.floor(i / ROWS) - COLUMNS / 2 + (row % 2) / 2 + 0.25
  return {
    '--column': column,
    '--row': row,
    '--x': `${((i * 7) % 5) * 3 - 6}px`,
    '--y': `${-6 - ((i * 11) % 5) * 3}px`,
    animationDuration: `${4 + ((i * 13) % 7) * 0.6}s`,
    animationDelay: `${-((i * 17) % 11) * 0.7}s`,
  } as CSSProperties
})

/** A pearl hops when you touch it. */
function hop({ currentTarget }: PointerEvent<HTMLSpanElement>) {
  if (prefersReducedMotion()) return
  currentTarget.animate(
    { transform: ['none', 'translateY(-70px) scale(1.15)', 'none', 'translateY(-16px)', 'none'] },
    { duration: 1000, easing: 'ease-in-out' },
  )
}

/** The bottom of the page is the bottom of the cup, with pearls floating around. */
export default function FooterTea() {
  return (
    <div className="footer-tea" aria-hidden="true">
      {PEARLS.map((style, i) => (
        <span key={i} className="footer-pearl" style={style} onPointerEnter={hop} />
      ))}
    </div>
  )
}
