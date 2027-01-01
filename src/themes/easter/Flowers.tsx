interface FlowerProps {
  x: number
  y: number
  size?: number
  color?: string
}

/** A tulip that stands with its stem at the given place. */
export function Tulip({ x, y, size = 1, color = '#ff8fbd' }: FlowerProps) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      <path d="M0 0V-70" className="stem" />
      <path d="M0-4Q-30-14-32-48Q-6-38 0-4ZM0-4Q26-12 30-36Q6-30 0-4Z" className="leaf" />
      <path
        d="M-22-104L-11-94L0-110L11-94L22-104V-84Q22-62 0-62T-22-84Z"
        fill={color}
        className="outline thin"
      />
    </g>
  )
}

/** A daffodil that stands with its stem at the given place. */
export function Daffodil({ x, y, size = 1 }: FlowerProps) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      <path d="M0 0V-74" className="stem" />
      <path d="M0-2Q-22-20-20-58Q-2-38 0-2ZM0-2Q20-16 20-46Q2-34 0-2Z" className="leaf" />
      <g transform="translate(0 -88)">
        {[0, 60, 120, 180, 240, 300].map((angle) => (
          <ellipse
            key={angle}
            cy="-17"
            rx="9.500"
            ry="14"
            fill="#ffe066"
            className="outline thin"
            transform={`rotate(${angle})`}
          />
        ))}
        <circle r="11" fill="#ff9d3d" className="outline thin" />
      </g>
    </g>
  )
}
