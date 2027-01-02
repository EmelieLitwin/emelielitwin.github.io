import { CROWN, getPalm, VIEW_BOX } from './palmShape'

/** A low island for the large palm to stand on. */
const MOUND = 'M40 1032C150 1010 200 984 290 984C400 984 470 1012 620 1032C430 1060 200 1060 40 1032Z'

interface PalmProps {
  className: string
  small?: boolean
}

/** The palm silhouette. */
function Palm({ className, small = false }: PalmProps) {
  const { trunk, fronds } = getPalm(small ? 'small' : 'large')

  return (
    <svg className={`palm ${className}`} viewBox={VIEW_BOX} aria-hidden="true" focusable="false">
      <path d={trunk} />
      {!small && <path d={MOUND} />}
      {fronds.map((d, i) => (
        <path
          key={i}
          className="palm-frond"
          style={{ transformOrigin: `${CROWN.x}px ${CROWN.y}px`, animationDelay: `${i * -0.9}s` }}
          d={d}
        />
      ))}
    </svg>
  )
}

/** The large one, on its island. */
export const HeroPalm = () => <Palm className="palm-hero" />

/** The small one in the menu. */
export const LogoPalm = () => <Palm className="palm-logo" small />
