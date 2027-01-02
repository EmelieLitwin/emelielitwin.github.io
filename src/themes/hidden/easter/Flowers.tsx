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

/** A pansy, which is low and has a face. The color is for its upper petals. */
export function Pansy({ x, y, size = 1, color = '#7b4fd0' }: FlowerProps) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      <path d="M0 0V-34" className="stem" />
      <path d="M0 0Q-30 2-36-20Q-14-24 0 0ZM0 0Q30 2 36-20Q14-24 0 0Z" className="leaf" />
      <g transform="translate(0 -50)">
        <path d="M0 0C-26 4-34-22-18-29C-6-34 2-22 0 0ZM0 0C26 4 34-22 18-29C6-34-2-22 0 0Z" fill={color} />
        <path d="M0-2C-16-16-36-8-32 7C-28 20-8 18 0 2ZM0-2C16-16 36-8 32 7C28 20 8 18 0 2Z" fill="#c3a6ff" />
        <path d="M0-2C-20 6-20 28-6 27Q-2 27 0 23Q2 27 6 27C20 28 20 6 0-2Z" fill="#ffdd4a" />
        <path
          d="M-4 1Q-14-4-20 2Q-12 7-4 4ZM4 1Q14-4 20 2Q12 7 4 4ZM-3 4Q-7 12-3 17L0 12L3 17Q7 12 3 4Z"
          className="ink"
        />
        <circle cy="1" r="3.600" fill="#ff9d3d" />
      </g>
    </g>
  )
}

/** How many bells there are on each level of a grape hyacinth, from the top down */
const BELLS = [1, 2, 3, 3, 4, 3, 4, 3]

/** A grape hyacinth that stands with its stem at the given place. */
export function GrapeHyacinth({ x, y, size = 1, color = '#4f6fe0' }: FlowerProps) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      <path d="M0 0V-60" className="stem" />
      <path d="M0 0Q-20-20-30-64Q-8-40 0 0ZM0 0Q18-16 30-50Q8-34 0 0Z" className="leaf" />
      {BELLS.map((count, level) =>
        Array.from({ length: count }, (_, i) => (
          <ellipse
            key={`${level} ${i}`}
            cx={(i - (count - 1) / 2) * 10}
            cy={level * 8 - 104}
            rx="6"
            ry="6.600"
            fill={level < 2 ? '#a9bbff' : color}
            className="bell"
          />
        )),
      )}
    </g>
  )
}
