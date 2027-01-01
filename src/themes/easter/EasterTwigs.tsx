const FEATHER = 'M0 4C10 10 13 26 9 38L5 36L6 44C4 50 2 54 0 58C-3 54-5 50-7 43L-3 42L-9 35C-12 24-9 10 0 4Z'
const COLORS = ['#ff8fbd', '#ffc21c', '#b9a2ff', '#ff9f5a', '#fff']

/** Where the twigs end, when they start at 0, 0 */
const TIPS = [
  [-252, -300],
  [-216, -404],
  [-140, -492],
  [-50, -530],
  [50, -522],
  [142, -496],
  [220, -400],
  [256, -292],
]

function Feather({ x, y, index, size }: { x: number; y: number; index: number; size: number }) {
  const tilt = x / 9 + (index % 2 ? 6 : -6)
  return (
    <g transform={`translate(${x} ${y}) rotate(${-tilt}) scale(${size})`}>
      <path d={FEATHER} fill={COLORS[index % COLORS.length]} />
      <path d="M0-3V45" className="feather-quill" />
    </g>
  )
}

interface EasterTwigsProps {
  x: number
  y: number
  size?: number
  /** Without a vase they stand behind something, which hides the ones in the middle */
  hasVase?: boolean
}

/** Birch twigs with feathers, which Swedes bring inside before Easter. */
export default function EasterTwigs({ x, y, size = 1, hasVase }: EasterTwigsProps) {
  const tips = hasVase ? TIPS : TIPS.filter(([tipX]) => Math.abs(tipX) > 100)
  const feather = hasVase ? 1.9 : 1.3

  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      {tips.map(([tipX, tipY], i) => {
        const side = i % 2 ? 1 : -1
        // A shoot that leaves the twig a bit below the top
        const fork = { x: tipX * 0.66, y: tipY * 0.76 }
        const shoot = { x: fork.x + side * 44, y: fork.y - 50 }
        return (
          <g key={tipX}>
            <path
              d={`M${tipX * 0.05} 0Q${tipX * 0.35} ${tipY * 0.55} ${tipX} ${tipY}M${fork.x} ${fork.y}Q${fork.x + side * 14} ${fork.y - 34} ${shoot.x} ${shoot.y}`}
              className="twig"
            />
            <ellipse
              rx="5"
              ry="10"
              className="leaf"
              transform={`translate(${tipX * 0.84 + side * 9} ${tipY * 0.88}) rotate(${side * 35})`}
            />
            <Feather x={tipX} y={tipY} index={i} size={feather} />
            <Feather x={shoot.x} y={shoot.y} index={i + 2} size={feather} />
          </g>
        )
      })}
      {hasVase && (
        <>
          <path
            d="M-62-120H62C52-84 92-62 92-10C92 30 62 46 0 46S-92 30-92-10C-92-62-52-84-62-120Z"
            fill="#86d9ee"
          />
          <path d="M-90-22Q-60-40-30-22T30-22T90-22" fill="none" stroke="#fff" strokeWidth="13" />
        </>
      )}
    </g>
  )
}
