import { EMBER, INK } from './colors'

const WING = 'M2-8C10-22 22-26 32-40C36-32 48-28 74-28C62-16 58-2 62 16C52 6 42 6 37 20C29 8 18 8 12 22L0 10Z'

/** A bat, 148 wide, with its middle in the origin. */
export default function Bat({ color = INK }: { color?: string }) {
  return (
    <>
      <path d={WING} className="bat-wing" fill={color} />
      <g transform="scale(-1 1)">
        <path d={WING} className="bat-wing" fill={color} />
      </g>
      <path d="M-10-12L-12-32L-3-20H3L12-32L10-12L13 4L5 20L0 34L-5 20L-13 4Z" fill={color} />
      <path d="M-9-13L-2-8L-7-6ZM9-13L2-8L7-6Z" fill={EMBER} />
    </>
  )
}
