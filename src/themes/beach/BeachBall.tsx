/** The logo in the menu. */
export default function BeachBall() {
  return (
    <svg className="logo-ball" viewBox="-24 -24 48 48" aria-hidden="true" focusable="false">
      <circle r="22" fill="#fff" />
      <path d="M0-22A22 22 0 0 1 19-11L0-2Z" className="float-pink" />
      <path d="M19 11A22 22 0 0 1 0 22V-2Z" className="ball-yellow" />
      <path d="M-19 11A22 22 0 0 1-19-11L0-2Z" className="ball-blue" />
      <circle cy="-2" r="3.500" fill="#fff" />
    </svg>
  )
}
