/** A signal beside the track, where a job is. */
export default function StarMark() {
  return (
    <svg className="star-mark" viewBox="0 0 48 48" focusable="false">
      <circle cx="24" cy="24" r="22" className="star-mark-ring" />
      <circle cx="24" cy="24" r="17" className="star-mark-body" />
      <path
        d="M24 12L27.600 20L36 21L29.500 26.700L31.500 35L24 30.600L16.500 35L18.500 26.700L12 21L20.400 20Z"
        className="fair-cream"
      />
    </svg>
  )
}
