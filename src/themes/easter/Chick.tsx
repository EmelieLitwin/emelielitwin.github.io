import type { ReactNode } from 'react'

/** Eyes, beak and cheeks, in the same place on every chick */
function Face() {
  return (
    <>
      {[-20, 20].map((x) => (
        <g key={x} transform={`translate(${x} -60)`}>
          <ellipse rx="6.800" ry="8" className="ink" />
          <circle cx="2.200" cy="-3" r="2.700" fill="#fff" />
          <circle cx="-2" cy="3.200" r="1.300" fill="#fff" />
        </g>
      ))}
      <ellipse cx="-36" cy="-46" rx="7.500" ry="4.800" fill="#ff9f8a" />
      <ellipse cx="36" cy="-46" rx="7.500" ry="4.800" fill="#ff9f8a" />
      <path d="M-9.500-48Q0-57 9.500-48Q0-44-9.500-48Z" fill="#ff9d3d" className="outline fine" />
      <path d="M-7-46.500Q0-43.500 7-46.500Q4-38 0-38T-7-46.500Z" fill="#f0743a" className="outline fine" />
    </>
  )
}

interface ChickProps {
  /** Something to wear on the head. Without it there is a tuft. */
  hat?: ReactNode
  /** Waves with the wings instead of letting them hang */
  isWaving?: boolean
}

/** A round chick that stands at 0, 0 and is about 110 high. */
export default function Chick({ hat, isWaving }: ChickProps) {
  const wing = isWaving
    ? 'M45-44C58-46 72-58 80-76C88-64 86-50 78-42C80-36 76-28 68-26C60-20 50-22 45-26Z'
    : 'M50-54C64-46 70-30 64-14C60-14 57-16 55-19C50-16 46-20 44-26Z'

  return (
    <g>
      <path
        d="M-16-2V9M-16 9L-25 13M-16 9V15M-16 9L-7 13M16-2V9M16 9L25 13M16 9V15M16 9L7 13"
        className="chick-leg"
      />
      <path d={wing} className="chick-wing outline fine" />
      <path d={wing} className="chick-wing outline fine" transform="scale(-1 1)" />
      {!hat && (
        <path
          d="M-5-100C-16-112-10-120-2-112C-4-126 8-126 6-112C14-118 18-110 7-100Z"
          className="chick-body outline fine"
        />
      )}
      <path
        d="M0-106C34-106 54-82 54-52C54-20 34 0 0 0S-54-20-54-52C-54-82-34-106 0-106Z"
        className="chick-body outline fine"
      />
      <path d="M0-3C-22-3-36-13-40-27Q-20-36 0-36T40-27C36-13 22-3 0-3Z" fill="#ffef9f" />
      <Face />
      {hat}
    </g>
  )
}
