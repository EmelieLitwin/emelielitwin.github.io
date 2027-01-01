/** Marks a job with a brick of the same color as its card, on the tower beside the jobs. */
export default function JobBrick({ index }: { index: number }) {
  return (
    <svg className={`job-brick job-brick-${(index % 3) + 1}`} viewBox="0 0 64 44" focusable="false">
      <path
        d="M10 10V3Q10 0 13 0H25Q28 0 28 3V10ZM36 10V3Q36 0 39 0H51Q54 0 54 3V10Z"
        className="brick-right"
      />
      <rect y="8" width="64" height="36" rx="4" className="brick-top" />
      <path d="M0 36H64V40Q64 44 60 44H4Q0 44 0 40Z" className="brick-right" />
    </svg>
  )
}
