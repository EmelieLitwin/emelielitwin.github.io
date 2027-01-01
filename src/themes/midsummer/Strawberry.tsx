interface StrawberryProps {
  x: number
  y: number
  size?: number
  turn?: number
}

/** A strawberry, about 40 wide with its middle at the given place. */
export default function Strawberry({ x, y, size = 1, turn = 0 }: StrawberryProps) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${size})`}>
      <path d="M0-16C14-24 24-12 20 2C16 15 6 24 0 25C-6 24-16 15-20 2C-24-12-14-24 0-16Z" fill="#e5303c" />
      <path d="M6-17C18-20 23-10 20 2C16 15 6 24 0 25C14 14 18-4 6-17Z" fill="#c51f30" />
      <path
        d="M-11-5v.1M0-4v.1M11-5v.1M-6 5v.1M6 5v.1M0 14v.1"
        stroke="#ffe08a"
        strokeWidth="3.400"
        strokeLinecap="round"
      />
      <path
        d="M0-13Q-8-7-15-11Q-11-16-6-17Q-10-21-9-25Q-3-24 0-19Q3-24 9-25Q10-21 6-17Q11-16 15-11Q8-7 0-13Z"
        fill="#4f9a4a"
      />
    </g>
  )
}
