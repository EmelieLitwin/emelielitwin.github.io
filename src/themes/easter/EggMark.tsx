/** Marks a job with a painted egg, which the hare has hidden in the grass. */
export default function EggMark({ index }: { index: number }) {
  return (
    <svg className={`egg-mark egg-mark-${(index % 3) + 1}`} viewBox="0 0 60 66" focusable="false">
      <path
        d="M30 4C42 4 51 22 51 37C51 51 42 59 30 59S9 51 9 37C9 22 18 4 30 4Z"
        className="egg-shell outline thin"
      />
      <path d="M12 33L18 27L24 33L30 27L36 33L42 27L48 33M14 44H46" className="egg-paint" />
      <path
        d="M2 64Q4 50 0 44Q9 48 11 56Q14 46 11 40Q20 46 20 58Q25 50 31 47Q28 54 30 60Q35 50 43 48Q39 54 41 60Q47 52 56 49Q51 56 54 64Z"
        className="leaf"
      />
    </svg>
  )
}
