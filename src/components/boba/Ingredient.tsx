import type { ReactNode } from 'react'

const SEGMENT = 'M0-3.500L5.800-13.600A14.500 14.500 0 0 0-5.800-13.600Z'
const turns = (count: number) => Array.from({ length: count }, (_, i) => (360 / count) * i)

const GRAPES = [
  [12, 18],
  [24, 17],
  [36, 18],
  [18, 28],
  [30, 28],
  [24, 38],
]

/** What goes into the cup, one thing per job. Drawn on 48 x 48. */
const INGREDIENTS: ReactNode[] = [
  // Tea leaves
  <>
    <path d="M22 42C4 38 2 20 8 8C22 12 30 26 22 42Z" className="in-matcha" />
    <path d="M22 42C20 28 30 17 44 17C46 31 38 42 22 42Z" className="in-matcha-dark" />
    <path d="M12 16Q18 28 22 41Q29 30 38 23" className="in-line" />
  </>,
  // Grapes
  <>
    <path d="M24 12Q24 7 28 4" className="in-stem" />
    <path d="M25 12C27 5 35 3 42 6C40 13 33 16 25 12Z" className="in-matcha-dark" />
    {GRAPES.map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r="7" className={i % 2 ? 'in-taro' : 'in-plum'} />
    ))}
    <path d="M10 16.500L11.500 15M22 16L23.500 14.500M16 26.500L17.500 25" className="in-line" />
  </>,
  // A slice of lime
  <>
    <circle cx="24" cy="24" r="20" className="in-matcha-dark" />
    <circle cx="24" cy="24" r="17" className="in-cream" />
    {turns(7).map((angle) => (
      <path key={angle} d={SEGMENT} transform={`translate(24 24) rotate(${angle})`} className="in-matcha" />
    ))}
  </>,
  // A strawberry
  <>
    <path
      d="M24 44C12 38 5 26 8 17C11 10 19 11 24 14C29 11 37 10 40 17C43 26 36 38 24 44Z"
      className="in-pink"
    />
    <path d="M24 17L13 15L18 9L15 4L24 7L33 4L30 9L35 15Z" className="in-matcha-dark in-round" />
    <path d="M16 23V25M24 23V25M32 23V25M20 30V32M28 30V32M24 37V38.500" className="in-line" />
  </>,
  // Ice cubes
  <>
    <rect x="17" y="5" width="25" height="25" rx="6" transform="rotate(14 29 17)" className="in-taro" />
    <rect
      x="6"
      y="18"
      width="25"
      height="25"
      rx="6"
      transform="rotate(-10 18 30)"
      className="in-taro-light"
    />
    <path d="M12 32L11 26Q11 24 13 23.500L17 23M31 11L36 12.500" className="in-line" />
  </>,
  // A star of jelly
  <>
    <path
      d="M24 7L29 18.500L41 19.500L32 28L35 40L24 33.500L13 40L16 28L7 19.500L19 18.500Z"
      className="in-matcha in-round"
    />
    <path d="M17 23L21.500 22.500L23 18.500" className="in-line" />
  </>,
]

/** Marks a job in the list with something from the drink. */
export default function Ingredient({ index }: { index: number }) {
  return (
    <svg className="ingredient" viewBox="0 0 48 48" focusable="false">
      {INGREDIENTS[index % INGREDIENTS.length]}
    </svg>
  )
}
