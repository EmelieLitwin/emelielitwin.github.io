import type { MouseEvent } from 'react'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import SushiPiece, { PIECE_COUNT } from './SushiPiece'

/** Enough plates to cover a wide screen. They are there twice, so that the belt can start over unnoticed. */
const PLATES = PIECE_COUNT * 2

function hop({ currentTarget }: MouseEvent<HTMLSpanElement>) {
  if (prefersReducedMotion()) return
  currentTarget
    .querySelector('.belt-piece')
    ?.animate(
      { transform: ['none', 'translateY(-46px) rotate(-14deg)', 'none', 'translateY(-10px)', 'none'] },
      { duration: 900, easing: 'ease-in-out' },
    )
}

/** Sushi that goes by at the bottom of the page. Touch a piece and it hops. */
export default function SushiBelt() {
  return (
    <div className="sushi-belt" aria-hidden="true">
      <div className="belt-plates">
        {Array.from({ length: PLATES * 2 }, (_, i) => (
          <span key={i} className="belt-plate" onClick={hop}>
            <SushiPiece index={i} className="belt-piece" />
          </span>
        ))}
      </div>
    </div>
  )
}
