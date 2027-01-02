/** Stands for a random choice. */
export default function DiceIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <rect x="3" y="3" width="18" height="18" rx="4.500" fill="none" stroke="currentColor" strokeWidth="2" />
      <g fill="currentColor">
        <circle cx="8" cy="8" r="1.700" />
        <circle cx="16" cy="8" r="1.700" />
        <circle cx="12" cy="12" r="1.700" />
        <circle cx="8" cy="16" r="1.700" />
        <circle cx="16" cy="16" r="1.700" />
      </g>
    </svg>
  )
}
