import { FROND_PATHS, TRUNK_PATH } from './palmShape'

/** The palm silhouette that replaces the unicorn in the hidden sunset theme. */
export default function Palm({ className }: { className: string }) {
  return (
    <svg className={`palm ${className}`} viewBox="0 0 600 700" aria-hidden="true" focusable="false">
      <path d={TRUNK_PATH} />
      {FROND_PATHS.map((d, i) => (
        <path key={i} className="palm-frond" style={{ animationDelay: `${i * -0.7}s` }} d={d} />
      ))}
      <circle cx="293" cy="224" r="10" />
      <circle cx="309" cy="226" r="10" />
    </svg>
  )
}
