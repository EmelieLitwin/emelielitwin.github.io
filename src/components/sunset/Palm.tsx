import { CROWN, getPalm, VIEW_BOX } from './palmShape'

interface PalmProps {
  className: string
  small?: boolean
}

/** The palm silhouette that replaces the unicorn in the hidden sunset theme. */
export default function Palm({ className, small = false }: PalmProps) {
  const { trunk, fronds } = getPalm(small ? 'small' : 'large')

  return (
    <svg className={`palm ${className}`} viewBox={VIEW_BOX} aria-hidden="true" focusable="false">
      <path d={trunk} />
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
