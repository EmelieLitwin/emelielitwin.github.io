import { GLOW, INK, INK_LIGHT, LILAC, PINK } from './colors'

/** The head, about 100 wide, with its middle in the origin. */
export function CatHead() {
  return (
    <>
      <path d="M-45-2L-46-52Q-44-58-38-54L-8-30ZM45-2L46-52Q44-58 38-54L8-30Z" fill={INK} />
      <path d="M-38-20L-39-42L-22-29ZM38-20L39-42L22-29Z" fill="#7d4f9c" />
      <ellipse cy="2" rx="48" ry="37" fill={INK} />
      <g className="cat-eyes">
        <ellipse cx="-20" cy="0" rx="12" ry="13" fill={GLOW} />
        <ellipse cx="20" cy="0" rx="12" ry="13" fill={GLOW} />
        <ellipse cx="-20" cy="0" rx="3.500" ry="10" fill={INK} />
        <ellipse cx="20" cy="0" rx="3.500" ry="10" fill={INK} />
      </g>
      <path d="M-5 14H5L0 20Z" fill={PINK} />
      <path
        d="M0 20Q-4 28-11 24M0 20Q4 28 11 24M-34 16L-62 12M-34 22L-60 26M34 16L62 12M34 22L60 26"
        fill="none"
        stroke={LILAC}
        strokeWidth="2.500"
        strokeLinecap="round"
      />
    </>
  )
}

/** A black cat that sits down, about 190 tall, with the ground in the origin. */
export function SittingCat() {
  return (
    <>
      <path
        d="M30-10C92 0 108-46 84-72C70-86 54-70 66-58"
        className="cat-tail"
        fill="none"
        stroke={INK}
        strokeWidth="17"
        strokeLinecap="round"
      />
      <path d="M-46 0C-60-44-44-92-26-112H26C44-92 60-44 46 0Z" fill={INK} />
      <path
        d="M-15-52Q-20-24-17-4M15-52Q20-24 17-4"
        fill="none"
        stroke={INK_LIGHT}
        strokeWidth="4"
        strokeLinecap="round"
      />
      <ellipse cx="-19" cy="-4" rx="18" ry="9" fill={INK} />
      <ellipse cx="19" cy="-4" rx="18" ry="9" fill={INK} />
      <g transform="translate(0 -134)">
        <CatHead />
      </g>
    </>
  )
}
