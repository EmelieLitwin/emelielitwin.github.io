import { UNICORN_PARTS } from './unicornShape'

interface UnicornProps {
  className: string
  /** Line art with one animated piece at a time, for the hero. Otherwise filled, for the logo. */
  outlined?: boolean
}

export default function Unicorn({ className, outlined = false }: UnicornProps) {
  return (
    <svg className={className} viewBox="0 0 1000 1000" aria-hidden="true" focusable="false">
      {UNICORN_PARTS.map(({ points, color }, i) => (
        <polygon
          key={points}
          points={points}
          className={outlined ? `unicorn-part unicorn-part-${color}` : `logo-part-${color}`}
          strokeLinejoin="round"
          style={outlined ? { animationDelay: `${i / 10}s` } : undefined}
        />
      ))}
    </svg>
  )
}
