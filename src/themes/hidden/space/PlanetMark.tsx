import type { ReactNode } from 'react'

const BASE = <circle cx="24" cy="24" r="18" className="mark-body" />

/** A planet per job. The color comes from the list, see space.css. Drawn on 48 x 48. */
const PLANETS: ReactNode[] = [
  // Earth, more or less
  <>
    {BASE}
    <path
      d="M12 11C18 8 24 9 24 14S17 17 18 22S10 26 7 22C7 18 9 13 12 11ZM29 21C34 18 40 20 42 24C41 32 36 38 32 38C28 35 31 31 28 28S26 23 29 21Z"
      className="space-teal"
    />
  </>,
  // With a ring
  <>
    <path d="M3 31A22 7 -20 0 1 45 17" className="mark-ring" />
    {BASE}
    <path d="M3 31A22 7 -20 0 0 45 17" className="mark-ring" />
  </>,
  // With stripes
  <>
    {BASE}
    <path d="M9 14H39L41 19H7ZM6.500 27H41.500L40 32H8Z" className="mark-light" />
  </>,
  // With craters
  <>
    {BASE}
    <circle cx="18" cy="18" r="5" className="mark-dark" />
    <circle cx="31" cy="27" r="6.500" className="mark-dark" />
    <circle cx="18" cy="33" r="3" className="mark-dark" />
    <circle cx="30" cy="13" r="2.500" className="mark-dark" />
  </>,
  // With a swirl
  <>
    {BASE}
    <path
      d="M6.500 22C14 16 18 26 26 20S38 16 41 18M8 32C15 28 20 36 28 31S38 29 40 30"
      className="mark-swirl"
    />
  </>,
  // With a moon
  <>
    {BASE}
    <path d="M6 22A18 18 0 0 1 24 6A26 26 0 0 0 6 22Z" className="mark-light" />
    <circle cx="41" cy="9" r="5" className="space-cream" />
  </>,
]

/** Marks a job in the list with a planet for the rocket to pass. */
export default function PlanetMark({ index }: { index: number }) {
  return (
    <svg className="planet-mark" viewBox="0 0 48 48" focusable="false">
      {PLANETS[index % PLANETS.length]}
    </svg>
  )
}
