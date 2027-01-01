import Bloom from './Bloom'
import { BLOOM_NAMES } from './blooms'

const SIDES = [1, -1]

/** A frog with a wreath of flowers, which stands at 0, 0 and is about 80 high. */
export default function Frog({ index = 0 }: { index?: number }) {
  return (
    <g>
      {SIDES.map((side) => (
        <g key={side} transform={`scale(${side} 1)`}>
          <path d="M14-22C34-26 40-6 28 0H6L12-8Z" className="frog-dark" />
          <path d="M8-2H30Q38-2 38 3H8Z" className="frog-dark" />
          <path d="M14-32Q32-32 40-48" className="frog-arm" />
        </g>
      ))}
      <ellipse cy="-20" rx="22" ry="21" className="frog-body" />
      <ellipse cy="-16" rx="14.500" ry="15" fill="#e3f3b4" />
      <circle cx="-16" cy="-63" r="10" className="frog-body" />
      <circle cx="16" cy="-63" r="10" className="frog-body" />
      <ellipse cy="-48" rx="30" ry="18.500" className="frog-body" />
      {SIDES.map((side) => (
        <g key={side}>
          <circle cx={side * 16} cy="-63" r="6.800" fill="#fff" />
          <circle cx={side * 15.5} cy="-62.500" r="4.600" className="ink" />
          <circle cx={side * 15.5 + 1.6} cy="-64.300" r="1.500" fill="#fff" />
          <ellipse cx={side * 21} cy="-45" rx="5" ry="3.300" fill="#ff9d8a" />
        </g>
      ))}
      <path d="M-13-45Q0-35 13-45" className="frog-smile" />
      {[-18, -9, 0, 9, 18].map((x, i) => (
        <Bloom
          key={x}
          name={BLOOM_NAMES[(i + index) % BLOOM_NAMES.length]}
          x={x * 1.15}
          y={-74 + Math.abs(x) * 0.12}
          size={0.29}
          turn={i * 40}
        />
      ))}
    </g>
  )
}
