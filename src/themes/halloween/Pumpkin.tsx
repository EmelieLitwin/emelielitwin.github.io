import { GLOW, INK, INK_LIGHT, ORANGE, ORANGE_DARK, ORANGE_LIGHT } from './colors'

const GRIN = 'M-56 18L-36 25V37H-21V29Q0 33 21 29V37H36V25L56 18Q46 62 0 62T-56 18Z'
const TRIANGLES = 'M-48-8L-31-36L-14-8ZM48-8L31-36L14-8Z'

/** Carved faces */
const FACES = [
  `${TRIANGLES}M0 2L-8 13H8Z${GRIN}`,
  'M-48-6Q-31-42-14-6Q-31-20-48-6ZM48-6Q31-42 14-6Q31-20 48-6ZM-40 16Q0 34 40 16Q34 56 0 56T-40 16Z',
  'M-31-38a13 17 0 1 0 .1 0ZM31-38a13 17 0 1 0 .1 0ZM0 14a16 20 0 1 0 .1 0Z',
  `M-50-32L-14-16Q-20-2-34-4T-50-32ZM50-32L14-16Q20-2 34-4T50-32ZM0 2L-8 13H8Z${GRIN}`,
  'M-31-36a14 14 0 1 0 .1 0ZM14-20Q31-34 48-20Q31-12 14-20ZM-44 18Q0 30 44 12Q44 52 8 54V42H-8V54Q-36 48-44 18Z',
  `${TRIANGLES}M-50 20Q0 40 50 20Q44 38 32 44L26 32L18 48Q0 54-18 48L-26 32L-32 44Q-44 38-50 20Z`,
]

interface Props {
  /** Which face, or none */
  face?: number
}

/** A pumpkin lantern, about 200 wide, with its middle in the origin. The candle is lit in CSS. */
export default function Pumpkin({ face }: Props) {
  return (
    <>
      <path d="M-10-66C-8-84-16-94-26-98L-8-110C6-102 12-88 12-66Z" fill={INK_LIGHT} />
      <path d="M-26-98L-8-110L-4-105L-20-95Z" fill="#5a4088" />
      <ellipse cx="-62" cy="2" rx="42" ry="62" fill={ORANGE_DARK} />
      <ellipse cx="62" cy="2" rx="42" ry="62" fill={ORANGE_DARK} />
      <ellipse cx="-32" cy="2" rx="44" ry="71" fill={ORANGE} />
      <ellipse cx="32" cy="2" rx="44" ry="71" fill={ORANGE} />
      <ellipse cy="2" rx="33" ry="74" fill={ORANGE_LIGHT} />
      {face !== undefined && (
        <>
          <path
            d={FACES[face % FACES.length]}
            fill={INK}
            stroke={INK}
            strokeWidth="6"
            strokeLinejoin="round"
          />
          <path
            d={FACES[face % FACES.length]}
            className="pumpkin-light"
            fill={GLOW}
            stroke={GLOW}
            strokeWidth="1"
            strokeLinejoin="round"
          />
        </>
      )}
    </>
  )
}
