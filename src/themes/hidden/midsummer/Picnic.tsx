import type { MouseEvent } from 'react'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import Strawberry from './Strawberry'

/** The berries on the cake, from the back to the front: place and turn */
const TOPPING = [
  [-52, -82, -14],
  [-18, -88, 8],
  [18, -88, -8],
  [52, -82, 14],
  [-34, -76, 6],
  [0, -78, -4],
  [34, -76, 12],
]
const BOWL = [
  [-22, -34, -20],
  [2, -40, 10],
  [24, -33, 24],
  [-10, -28, 4],
  [14, -27, -10],
]

/** The strawberries on the cake jump. */
function toss({ currentTarget }: MouseEvent<SVGGElement>) {
  if (prefersReducedMotion()) return
  currentTarget.querySelectorAll('.cake-berry').forEach((berry, i) => {
    berry.animate(
      { translate: ['0', `0 -${34 + (i % 3) * 14}px`, '0', '0 -8px', '0'] },
      { duration: 800, delay: i * 50, easing: 'ease-in-out' },
    )
  })
}

/** A blanket on the grass with a strawberry cake, a bowl of strawberries and coffee. */
export default function Picnic({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`} className="picnic" onClick={toss}>
      <path d="M-150-24H150L196 34H-196Z" fill="#fffdf5" />
      <path
        d="M-157-15H157L164-6H-164ZM-173 5H173L181 15H-181ZM-191 27H191L196 34H-196Z"
        fill="#2c5fc9"
        opacity="0.55"
      />
      <path
        d="M-128-24H-104L-136 34H-168ZM-78-24H-54L-72 34H-104ZM-28-24H-4L-5 34H-37ZM22-24H46L61 34H29ZM72-24H96L128 34H96ZM122-24H146L191 34H160Z"
        fill="#2c5fc9"
        opacity="0.55"
      />

      {/* The cake on its plate */}
      <ellipse cy="8" rx="102" ry="15" fill="#d9e6f4" />
      <ellipse cy="5" rx="98" ry="13" fill="#fff" />
      <path d="M-80-58V-2Q-80 11 0 11T80-2V-58Z" fill="#fff" />
      <path d="M-80-38Q-80-26 0-26T80-38V-28Q80-16 0-16T-80-28Z" fill="#f4cd86" />
      <path d="M-80-16Q-80-4 0-4T80-16V-6Q80 6 0 6T-80-6Z" fill="#f4cd86" />
      <path d="M-80-25Q-80-13 0-13T80-25V-20Q80-8 0-8T-80-20Z" fill="#e5303c" />
      <ellipse cy="-58" rx="80" ry="17" fill="#fff" />
      <path
        d="M-80-58Q-78-46-68-46T-54-42T-38-38T-20-36T0-35T20-36T38-38T54-42T68-46T80-58Q60-46 0-46T-80-58Z"
        fill="#e4edf7"
      />
      {TOPPING.map(([berryX, berryY, turn]) => (
        <g key={berryX} className="cake-berry">
          <ellipse cx={berryX} cy={berryY + 15} rx="17" ry="8" fill="#fff" />
          <Strawberry x={berryX} y={berryY} size={0.78} turn={180 + turn} />
        </g>
      ))}

      {/* A bowl of strawberries */}
      <g transform="translate(-142 14)">
        {BOWL.map(([berryX, berryY, turn]) => (
          <Strawberry key={berryX} x={berryX} y={berryY} size={0.66} turn={turn} />
        ))}
        <path d="M-40-26H40Q36 4 14 6H-14Q-36 4-40-26Z" fill="#8fc2e6" />
        <path d="M-37-15Q0-4 37-15" fill="none" stroke="#fff" strokeWidth="5" />
      </g>

      {/* Coffee */}
      <g transform="translate(140 16)">
        <ellipse cy="2" rx="36" ry="7" fill="#d9e6f4" />
        <path d="M22-24Q40-26 38-13T18-4" fill="none" stroke="#fffdf5" strokeWidth="6" />
        <path d="M-25-32H25Q24 2 8 2H-8Q-24 2-25-32Z" fill="#fff" />
        <path d="M-24-20Q0-12 24-20" fill="none" stroke="#2c5fc9" strokeWidth="4" />
        <ellipse cy="-32" rx="25" ry="6" fill="#6b4632" />
      </g>
    </g>
  )
}
