import type { MouseEvent } from 'react'
import { prefersReducedMotion } from '../../hooks/useReducedMotion'

function sail({ currentTarget }: MouseEvent<SVGSVGElement>) {
  if (prefersReducedMotion()) return
  currentTarget.animate(
    {
      transform: ['none', 'translate(40px, -26px) rotate(-12deg)', 'translate(90px, 0) rotate(9deg)', 'none'],
    },
    { duration: 2600, easing: 'ease-in-out' },
  )
}

/** The page ends where it began, in the sea. A small boat is on its way home. */
export default function FooterSea() {
  return (
    <div className="footer-sea" aria-hidden="true">
      <div className="sea-wave sea-wave-foam" />
      <div className="sea-wave sea-wave-back" />
      <svg className="boat" viewBox="0 0 120 120" focusable="false" onClick={sail}>
        <path d="M62 8V88" className="boat-mast" />
        <path d="M68 12C96 32 104 56 104 76H68Z" fill="#fff" />
        <path d="M56 24C42 40 30 60 26 76H56Z" className="boat-sail" />
        <path d="M12 84H110C106 102 96 112 82 112H38C24 112 14 102 12 84Z" className="float-ink" />
      </svg>
      <div className="sea-wave sea-wave-front" />
    </div>
  )
}
