const HEADS = [
  { x: 2, y: -56, tilt: 0, color: 'yellow' },
  { x: -21, y: -37, tilt: -16, color: 'sky' },
  { x: 22, y: -33, tilt: 16, color: 'yellow' },
]

/** The same flowers as in the garden, but in profile. They stand on a stud of the wall. */
export default function FlowersFromSide({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M0-16Q-3-34 2-56M-4-15Q-17-20-21-36M4-15Q18-19 22-32" className="flower-stems" />
      <g className="brick-leaf">
        <rect x="-6" y="-21" width="12" height="8" rx="2" className="brick-right" />
        <rect x="-13" y="-16" width="26" height="16" rx="2.500" className="brick-top" />
        <rect x="-13" y="-4" width="26" height="4" rx="2" className="brick-right" />
      </g>
      {HEADS.map(({ x: headX, y: headY, tilt, color }) => (
        <g key={headX} transform={`translate(${headX} ${headY}) rotate(${tilt})`}>
          <rect x="-5" y="-9" width="10" height="7" rx="2" className="brick-leaf brick-top" />
          <g className={`brick-${color}`}>
            <path
              d="M-17 0Q-17-4.500-12-4.500H12Q17-4.500 17 0Q17 4 12 4Q9 4 7 2.500Q4 5.500 0 5.500T-7 2.500Q-9 4-12 4Q-17 4-17 0Z"
              className="brick-right"
            />
            <path
              d="M-17 0Q-17-4.500-12-4.500H12Q17-4.500 17 0Q13 2 7 1Q0 4-7 1Q-13 2-17 0Z"
              className="brick-top"
            />
          </g>
        </g>
      ))}
    </g>
  )
}
