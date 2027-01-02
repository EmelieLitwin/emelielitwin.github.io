import type { ReactNode } from 'react'

const RICE = <rect x="8" y="25" width="48" height="18" rx="9" className="su-rice" />

/** One kind of sushi per drawing, on 64 x 48. The colors are in sushi.css. */
const PIECES: ReactNode[] = [
  // Salmon nigiri
  <>
    {RICE}
    <path
      d="M5 26C3 14 12 8 24 8H42C54 8 61 14 59 26C58 32 52 30 46 28Q32 24 18 28C12 30 6 32 5 26Z"
      className="su-salmon"
    />
    <path d="M19 9Q14 17 17 27M32 8Q27 16 30 25M45 8.500Q40 16 43 26" className="su-stripe" />
  </>,
  // Maki
  <>
    <circle cx="32" cy="25" r="20" className="su-nori" />
    <circle cx="32" cy="25" r="16" className="su-rice" />
    <rect x="23" y="16.500" width="9.500" height="10.500" rx="3" className="su-salmon" />
    <rect x="34" y="17.500" width="7" height="9.500" rx="3" className="su-avocado" />
    <rect x="25" y="28.500" width="14" height="5.500" rx="2.500" className="su-tamago" />
  </>,
  // Tamago nigiri
  <>
    {RICE}
    <rect x="5" y="9" width="54" height="19" rx="7" className="su-tamago" />
    <path d="M10 16H54M10 22H54" className="su-layer" />
    <path d="M27 8H37V43.500H27Z" className="su-nori" />
  </>,
  // Avocado nigiri
  <>
    {RICE}
    <path
      d="M5 26C3 14 12 8 24 8H42C54 8 61 14 59 26C58 32 52 30 46 28Q32 24 18 28C12 30 6 32 5 26Z"
      className="su-avocado"
    />
    <path d="M12 14Q32 5 52 14" className="su-peel" />
    <path d="M18 11V26M46 11V27" className="su-stripe" />
    <path d="M27 7H37V43.500H27Z" className="su-nori" />
  </>,
  // Onigiri
  <>
    <path d="M25 8Q32 0 39 8L56 33Q61 43 50 44H14Q3 43 8 33Z" className="su-rice" />
    <path d="M22 28H42V44H22Z" className="su-nori" />
    <circle cx="27" cy="18" r="1.500" className="su-nori" />
    <circle cx="36" cy="14" r="1.500" className="su-nori" />
    <circle cx="39" cy="22" r="1.500" className="su-nori" />
  </>,
  // Shrimp nigiri
  <>
    {RICE}
    <path d="M46 20L60 9Q64 15 59 20Q64 23 60 30L46 24Z" className="su-tuna" />
    <path
      d="M4 25C4 13 14 8 26 9C38 10 46 15 50 21C51 27 46 29 40 28Q24 24 14 29C8 32 4 31 4 25Z"
      className="su-shrimp"
    />
    <path d="M15 11Q12 18 15 28M25 9Q22 16 25 25.500M35 11.500Q32 17 35 26.500" className="su-stripe" />
  </>,
  // Tuna nigiri
  <>
    {RICE}
    <path
      d="M5 26C3 14 12 8 24 8H42C54 8 61 14 59 26C58 32 52 30 46 28Q32 24 18 28C12 30 6 32 5 26Z"
      className="su-tuna"
    />
    <path d="M19 9Q14 17 17 27M32 8Q27 16 30 25M45 8.500Q40 16 43 26" className="su-stripe" />
  </>,
]

interface SushiPieceProps {
  index: number
  className: string
}

/** A piece of sushi. There are seven kinds, and then they start over. */
export default function SushiPiece({ index, className }: SushiPieceProps) {
  return (
    <svg className={className} viewBox="0 0 64 48" aria-hidden="true" focusable="false">
      {PIECES[index % PIECES.length]}
    </svg>
  )
}
