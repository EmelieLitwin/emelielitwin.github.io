import { BONE, INK, PINK, SHADE } from './colors'

interface Props {
  /** Says boo with its arms in the air */
  isScary?: boolean
}

/** A ghost, about 120 wide and 155 tall, with its middle in the origin. */
export default function Ghost({ isScary = false }: Props) {
  const arm = isScary
    ? 'M50-14C58-44 84-46 82-30C80-10 66 8 50 12Z'
    : 'M50 0C74-6 86 10 76 19C68 26 58 24 50 24Z'
  return (
    <>
      <path d={arm} fill={SHADE} />
      <path d={arm} fill={BONE} transform="scale(-1 1)" />
      <path
        d="M0-80C38-80 56-50 56-10V60Q46 80 34 64Q23 50 12 66Q0 82-12 66Q-23 50-34 64Q-46 80-56 60V-10C-56-50-38-80 0-80Z"
        fill={BONE}
      />
      <path d="M24-73C46-64 56-40 56-10V60Q48 77 38 68C48 20 48-38 24-73Z" fill={SHADE} />
      <ellipse cx="-19" cy="-26" rx="7.500" ry="11" fill={INK} />
      <ellipse cx="17" cy="-26" rx="7.500" ry="11" fill={INK} />
      <circle cx="-17" cy="-30" r="2.500" fill="#fff" />
      <circle cx="19" cy="-30" r="2.500" fill="#fff" />
      <ellipse cx="-33" cy="-9" rx="8" ry="5" fill={PINK} />
      <ellipse cx="31" cy="-9" rx="8" ry="5" fill={PINK} />
      {isScary ? (
        <ellipse cx="-1" cy="1" rx="10" ry="13" fill={INK} />
      ) : (
        <path d="M-9-8Q-1 2 7-8" fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      )}
    </>
  )
}
