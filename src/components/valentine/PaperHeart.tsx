import { FOLDS } from './heartShape'

/** The folded heart that replaces the unicorn in the Valentine theme. */
export default function PaperHeart({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="60 110 880 810" aria-hidden="true" focusable="false">
      {FOLDS.map(({ points, color }) => (
        // The thin stroke in the same color closes the gaps between the folds
        <polygon
          key={points}
          points={points}
          fill={color}
          stroke={color}
          strokeWidth="2"
          strokeLinejoin="round"
        />
      ))}
    </svg>
  )
}
