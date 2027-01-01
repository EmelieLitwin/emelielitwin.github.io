import { GLOW, INK_LIGHT, ORANGE, ORANGE_DARK, ORANGE_LIGHT } from './colors'

const EVIL_EYES = 'M-68-36L-12-10L-17 5Q-46 10-68-36ZM68-36L12-10L17 5Q46 10 68-36Z'
const NARROW_EYES = 'M-64-18L-18-22L-12-5Q-38 4-64-18ZM64-18L18-22L12-5Q38 4 64-18Z'
const NOSE = 'M-7 9L0-6L7 9L2 15L0 10L-2 15Z'
const JAWS =
  'M-74 8L-55 22L-47 15L-37 33L-27 24L-15 40L-5 28L0 32L5 28L15 40L27 24L37 33L47 15L55 22L74 8Q68 40 49 56L41 45L31 65L20 52L9 70L0 56L-9 70L-20 52L-31 65L-41 45L-49 56Q-68 40-74 8Z'
const STITCHES =
  'M-66 10Q0 44 66 10L56 31L47 25L38 45L27 34L17 53L7 39L0 50L-7 39L-17 53L-27 34L-38 45L-47 25L-56 31Z'

/** Carved faces */
const FACES = [
  EVIL_EYES + NOSE + JAWS,
  NARROW_EYES + NOSE + STITCHES,
  'M-58-6L-44-46L-14-12Q-34 0-58-6ZM58-6L44-46L14-12Q34 0 58-6ZM-24 10L-11 20L0 8L11 20L24 10Q33 44 21 67L10 55L0 69L-10 55L-21 67Q-33 44-24 10Z',
  `M-66-30L-14-12Q-34 6-66-30ZM66-44L12-12Q34 8 66-44Z${NOSE}M-60 30L-42 23L-33 39L-19 28L-7 44L8 28L22 39L34 20L50 27L72 0Q68 40 42 57L31 46L19 64L5 51L-10 64L-24 49L-37 55Q-54 46-60 30Z`,
  NARROW_EYES + NOSE + JAWS,
  EVIL_EYES + STITCHES,
]

interface Props {
  /** Which face, or none */
  face?: number
}

/** A pumpkin lantern, about 200 wide, with its middle in the origin. The candle is lit in CSS. */
export default function Pumpkin({ face }: Props) {
  return (
    <>
      <path d="M-13-62C-10-82-22-92-40-94L-34-108C-8-108 10-92 15-62Z" fill={INK_LIGHT} />
      <path d="M-40-94L-34-108L-26-104L-31-91Z" fill="#3d2a5c" />
      <ellipse cx="-63" cy="4" rx="41" ry="60" fill={ORANGE_DARK} />
      <ellipse cx="63" cy="4" rx="41" ry="60" fill={ORANGE_DARK} />
      <ellipse cx="-34" cy="3" rx="43" ry="70" fill={ORANGE} />
      <ellipse cx="34" cy="3" rx="43" ry="70" fill={ORANGE} />
      <ellipse cy="3" rx="31" ry="74" fill={ORANGE_LIGHT} />
      <path
        d="M-58-50C-78-22-78 32-58 56M58-50C78-22 78 32 58 56M-24-60C-34-20-34 36-22 70M24-60C34-20 34 36 22 70"
        fill="none"
        stroke={ORANGE_DARK}
        strokeWidth="3"
        strokeLinecap="round"
      />
      {face !== undefined && (
        <>
          {/* The thick edge of the hole, and the light that comes out of it */}
          <path d={FACES[face % FACES.length]} fill="#3a1004" stroke="#3a1004" strokeWidth="7" />
          <path
            d={FACES[face % FACES.length]}
            className="pumpkin-light"
            fill={GLOW}
            transform="translate(0 1.500)"
          />
        </>
      )}
    </>
  )
}
