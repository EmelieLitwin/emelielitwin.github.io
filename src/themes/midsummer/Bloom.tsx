import { BLOOMS, type BloomName } from './blooms'

interface BloomProps {
  name: BloomName
  x?: number
  y?: number
  size?: number
  turn?: number
}

/** A flower without its stem. */
export default function Bloom({ name, x = 0, y = 0, size = 1, turn = 0 }: BloomProps) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${size})`}>
      {BLOOMS[name].map(({ d, fill }) => (
        <path key={d} d={d} fill={fill} />
      ))}
    </g>
  )
}
