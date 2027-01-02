import './NeonHand.css'

const HAND =
  'M24 58C17 51 13 43 10 35C8 30 13 27 16 31L21 39L14 20C12 15 18 13 20 17L27 33L23 13C22 8 28 7 29 12L34 31V12C34 7 40 7 40 12L41 33L46 20C48 15 54 17 52 22L47 42C45 51 42 54 40 58'
const WAVES = 'M53 6C56 7 59 10 60 13M3 44C4 48 6 51 9 54'

/** The waving hand of the dark theme, bent out of a tube. */
export default function NeonHand() {
  return (
    <svg className="wave-icon neon-hand" width="36" height="36" viewBox="0 0 64 64" aria-hidden="true">
      <path className="neon-hand-gas" d={HAND + WAVES} />
      <path className="neon-hand-light" d={HAND + WAVES} />
    </svg>
  )
}
