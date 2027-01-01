import { GLOW, INK } from './colors'

const WING = 'M0-4C14-26 40-32 70-20C58-12 55 0 58 13C46 4 34 7 29 18C22 8 10 10 0 20Z'

/** A bat, 140 wide, with its middle in the origin. */
export default function Bat({ color = INK }: { color?: string }) {
  return (
    <>
      <path d={WING} className="bat-wing" fill={color} />
      <g transform="scale(-1 1)">
        <path d={WING} className="bat-wing" fill={color} />
      </g>
      <path
        d="M-12-12L-11-27L-3-19H3L11-27L12-12C16 0 10 18 0 24C-10 18-16 0-12-12Z"
        fill={color}
        stroke={color}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <circle cx="-5" cy="-7" r="3" fill={GLOW} />
      <circle cx="5" cy="-7" r="3" fill={GLOW} />
    </>
  )
}
