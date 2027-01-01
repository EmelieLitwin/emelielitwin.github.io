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
      <path d="M-22-104L-11-94L0-110L11-94L22-104V-84Q22-62 0-62T-22-84Z" fill={color} />
    </g>
  )
}

/** A daffodil that stands with its stem at the given place. */
export function Daffodil({ x, y, size = 1, color = '#ffdd4a' }: FlowerProps) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      <path d="M0 0V-82" className="stem" />
      <path d="M-2 0Q-22-26-17-70Q-4-44-2 0ZM2 0Q22-20 20-56Q5-36 2 0Z" className="leaf" />
      <g transform="translate(0 -92)">
        {[0, 60, 120, 180, 240, 300].map((angle) => (
          <path
            key={angle}
            d="M0 0C-15-9-13-25 0-36C13-25 15-9 0 0Z"
            fill={color}
            transform={`rotate(${angle})`}
          />
        ))}
        {/* The trumpet has a frilly edge */}
        <path
          d="M0-16Q5-19 8-14Q14-14 14-8Q19-5 16 0Q19 5 14 8Q14 14 8 14Q5 19 0 16Q-5 19-8 14Q-14 14-14 8Q-19 5-16 0Q-19-5-14-8Q-14-14-8-14Q-5-19 0-16Z"
          fill="#ff9d3d"
        />
        <circle r="8" fill="#e8762a" />
      </g>
    </g>
  )
}
