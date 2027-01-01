interface Props {
  rays?: number
  radius?: number
  /** Every other ray has the second color */
  colors: [string, string]
  width?: number
}

const round = (n: number) => Math.round(n * 10) / 10

/** A drawn firework with its middle in the origin. The ones in the hero are on a canvas, see fireworks.ts. */
export default function Firework({ rays = 16, radius = 50, colors, width = 3 }: Props) {
  return Array.from({ length: rays }, (_, i) => {
    const angle = (i / rays) * Math.PI * 2
    const length = radius * (i % 2 ? 0.78 : 1)
    const x = Math.cos(angle)
    const y = Math.sin(angle)
    return (
      <path
        key={i}
        d={`M${round(x * length * 0.3)} ${round(y * length * 0.3)}L${round(x * length)} ${round(y * length)}`}
        stroke={colors[i % 2]}
        strokeWidth={width}
        strokeLinecap="round"
      />
    )
  })
}
