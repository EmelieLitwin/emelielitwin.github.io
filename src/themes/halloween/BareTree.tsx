import { INK } from './colors'

interface Branch {
  x: number
  y: number
  angle: number
  length: number
  width: number
}

/** The same number between 0 and 1 every time, so that the trees do not change */
const vary = (seed: number) => {
  const number = Math.sin(seed * 127.1 + 11.7) * 43758.5453
  return number - Math.floor(number)
}

const THINNEST = 1.4

/** Keeps the branches from hanging down to the ground */
const reachUp = (angle: number) => Math.min(Math.max(angle, -Math.PI - 0.15), 0.15)

/** Grows a crooked tree where every branch splits into thinner ones. One path for each width. */
function growTree(seed: number) {
  const paths = new Map<number, string>()
  let count = seed

  const grow = ({ x, y, angle, length, width }: Branch) => {
    const bend = (vary(count++) - 0.5) * 0.9
    const [midX, midY] = [
      x + Math.cos(angle + bend) * length * 0.5,
      y + Math.sin(angle + bend) * length * 0.5,
    ]
    const [endX, endY] = [x + Math.cos(angle) * length, y + Math.sin(angle) * length]
    const key = Math.round(width * 2) / 2
    paths.set(
      key,
      `${paths.get(key) ?? ''}M${x.toFixed(0)} ${y.toFixed(0)}Q${midX.toFixed(0)} ${midY.toFixed(0)} ${endX.toFixed(0)} ${endY.toFixed(0)}`,
    )
    if (width < THINNEST) return
    const splits = width > 8 ? 3 : 2
    for (let i = 0; i < splits; i++) {
      const spread = (i - (splits - 1) / 2) * (1.05 + vary(count++) * 0.35)
      grow({
        x: endX,
        y: endY,
        angle: reachUp(angle + spread + (vary(count++) - 0.5) * 0.4),
        length: length * (0.68 + vary(count++) * 0.18),
        width: width * 0.62,
      })
    }
  }

  grow({ x: 0, y: 0, angle: -Math.PI / 2, length: 84, width: 18 })
  return [...paths]
}

const TREES = [growTree(3), growTree(40), growTree(91)]

interface Props {
  x: number
  y: number
  size: number
  kind: number
}

/** A tree that has lost its leaves, about 300 tall, with its foot in x and y. */
export default function BareTree({ x, y, size, kind }: Props) {
  return (
    <g
      transform={`translate(${x} ${y}) scale(${size})`}
      fill="none"
      stroke={INK}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {TREES[kind % TREES.length].map(([width, d]) => (
        <path key={width} d={d} strokeWidth={width} />
      ))}
      <path d="M0-30Q-4 0-26 12H26Q4 0 0-30Z" fill={INK} strokeWidth="10" />
    </g>
  )
}
