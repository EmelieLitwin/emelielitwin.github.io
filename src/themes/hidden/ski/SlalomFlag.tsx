/** Marks a job with a flag in the snow, beside the tracks. It has the color of its card. */
export default function SlalomFlag({ index }: { index: number }) {
  return (
    <svg className={`slalom-flag slalom-flag-${(index % 3) + 1}`} viewBox="0 0 48 92" focusable="false">
      <path d="M8 10Q18 4 27 10T46 10L41 23L46 36Q36 42 27 36T8 36Z" className="flag-cloth" />
      <path d="M8 6V84" className="flag-pole" />
      <path d="M-4 90Q-2 79 8 79T20 90Z" fill="#fff" />
    </svg>
  )
}
