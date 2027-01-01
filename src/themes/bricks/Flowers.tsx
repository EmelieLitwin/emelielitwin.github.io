const ellipse = (x: number, y: number, rx: number, ry: number) =>
  `M${(x - rx).toFixed(1)} ${y.toFixed(1)}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0Z`

/** Six round petals, seen at an angle from above */
const PETALS = Array.from({ length: 6 }, (_, i) => {
  const angle = (i * Math.PI) / 3 + 0.5
  return ellipse(Math.cos(angle) * 9, Math.sin(angle) * 5.8, 5.6, 4)
}).join('')

const HEADS = [
  { x: 3, y: -50, isMain: true },
  { x: -19, y: -33, isMain: false },
  { x: 20, y: -29, isMain: true },
]

interface FlowersProps {
  /** Where they stand */
  x: number
  y: number
  isTurned?: boolean
  /** The color of two of them. The third gets the other color */
  color?: 'yellow' | 'sky'
}

/** Three flowers that grow from the same round brick. */
export default function Flowers({ x, y, isTurned, color = 'yellow' }: FlowersProps) {
  return (
    <g className="flowers" transform={`translate(${x} ${y})${isTurned ? ' scale(-1 1)' : ''}`}>
      <path d="M1-8Q-2-28 3-50M-5-6Q-17-12-19-33M6-6Q18-10 20-29" className="flower-stems" />
      <g className="brick-leaf">
        <path d="M-10-9V0A10 5.800 0 0 0 10 0V-9Z" className="brick-right" />
        <path d={ellipse(0, -9, 10, 5.8)} className="brick-top" />
        <path d="M-5.500-13V-9A5.500 3.200 0 0 0 5.500-9V-13Z" className="brick-right" />
        <path d={ellipse(0, -13, 5.5, 3.2)} className="brick-stud" />
      </g>
      {HEADS.map(({ x: headX, y: headY, isMain }) => {
        const isYellow = isMain === (color === 'yellow')
        return (
          <g key={headX} transform={`translate(${headX} ${headY})`}>
            <g className={`brick-${isYellow ? 'yellow' : 'sky'}`}>
              <path d={PETALS} className="brick-right" transform="translate(0 2.500)" />
              <path d={PETALS + ellipse(0, 0, 7, 4.5)} className="brick-top" />
            </g>
            <g className={`brick-${isYellow ? 'red' : 'yellow'}`}>
              <path d="M-4.800-3.500V0A4.800 2.800 0 0 0 4.800 0V-3.500Z" className="brick-right" />
              <path d={ellipse(0, -3.5, 4.8, 2.8)} className="brick-stud" />
            </g>
          </g>
        )
      })}
    </g>
  )
}
