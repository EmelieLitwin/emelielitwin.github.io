import { EMBER, INK } from './colors'

/** One wing, from the shoulder in the origin */
const WING =
  'M0-3C8-20 20-26 31-27L33-36L37-26C56-24 74-14 86 4C74-2 66 2 62 15C55 2 46 2 40 18C33 6 24 6 17 18C12 8 6 6 0 9Z'

/** A bat, 180 wide, with its middle in the origin. The wings flap in CSS. */
export default function Bat({ color = INK }: { color?: string }) {
  return (
    <g fill={color}>
      <g transform="translate(4 0)">
        <path d={WING} className="bat-wing" />
      </g>
      <g transform="translate(-4 0) scale(-1 1)">
        <path d={WING} className="bat-wing" />
      </g>
      <path d="M-8-8L-10-25L-3-16H3L10-25L8-8L9 6L4 18L0 27L-4 18L-9 6Z" />
      <path d="M-7-10L-1.500-7L-5-5ZM7-10L1.500-7L5-5Z" fill={EMBER} />
    </g>
  )
}
