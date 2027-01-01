/** The logo in the menu: the cable car without its cable. */
export default function LogoGondola() {
  return (
    <svg className="logo-gondola" viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <path d="M10 5L38 1M24 3V13" className="logo-cable" />
      <rect x="6" y="12" width="36" height="31" rx="8" className="cabin-body" />
      <path d="M6 32H42V35Q42 43 34 43H14Q6 43 6 35Z" className="cabin-dark" />
      <path
        d="M11 20Q11 18 13 18H22.500V29H11ZM25.500 18H35Q37 18 37 20V29H25.500Z"
        className="cabin-window"
      />
      <path
        d="M4 14Q3.500 9 9 10Q13 5.500 18 8.500Q24 5.500 30 8.500Q35 5.500 39 10Q44.500 9 44 14Q40 17.500 36 14.500Q30 18.500 24 14.500Q18 18.500 12 14.500Q8 17.500 4 14Z"
        fill="#fff"
      />
    </svg>
  )
}
