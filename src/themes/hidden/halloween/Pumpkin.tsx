import { useId } from 'react'
import { FACES } from './faces'

interface Props {
  /** Which face, or none */
  face?: number
}

/** A pumpkin lantern, about 200 wide, with its middle in the origin. The candle is lit in CSS. */
export default function Pumpkin({ face }: Props) {
  const id = useId()
  const carved = face === undefined ? undefined : FACES[face % FACES.length]
  return (
    <>
      <defs>
        <radialGradient id={`${id}skin`} gradientUnits="userSpaceOnUse" cx="0" cy="6" r="108">
          <stop stopColor="#f0801f" />
          <stop offset="0.55" stopColor="#b84c0c" />
          <stop offset="1" stopColor="#3d1404" />
        </radialGradient>
        <radialGradient id={`${id}light`} gradientUnits="userSpaceOnUse" cx="0" cy="26" r="80">
          <stop stopColor="#fff3b0" />
          <stop offset="0.45" stopColor="#ffbe38" />
          <stop offset="1" stopColor="#f0600a" />
        </radialGradient>
      </defs>
      <path d="M-13-62C-10-82-22-92-40-94L-34-108C-8-108 10-92 15-62Z" fill="#14100c" />
      <path d="M-40-94L-34-108L-26-104L-31-91Z" fill="#4a4436" />
      <g fill={`url(#${id}skin)`} stroke="#3d1404" strokeWidth="2.500">
        <ellipse cx="-63" cy="4" rx="41" ry="60" />
        <ellipse cx="63" cy="4" rx="41" ry="60" />
        <ellipse cx="-34" cy="3" rx="43" ry="70" />
        <ellipse cx="34" cy="3" rx="43" ry="70" />
        <ellipse cy="3" rx="31" ry="74" />
      </g>
      {carved && (
        <>
          {/* The thick edge of the hole, and the light that comes out of it */}
          <path d={carved} fill="#1f0802" stroke="#1f0802" strokeWidth="8" />
          <path
            d={carved}
            className="pumpkin-light"
            fill={`url(#${id}light)`}
            transform="translate(0 1.500)"
          />
        </>
      )}
    </>
  )
}
