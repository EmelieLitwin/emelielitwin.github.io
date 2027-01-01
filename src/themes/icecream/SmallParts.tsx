/** The stick of the ice lolly that each job is. */
export const LollyStick = () => <span className="lolly-stick" />

/** The logo in the menu: a cone. */
export const LogoCone = () => (
  <svg className="logo-cone" viewBox="0 0 40 52" aria-hidden="true" focusable="false">
    <path d="M9 24H31L21.500 49Q20 52 18.500 49Z" className="cone" />
    <path d="M13 26L23 44M20 26L26 36M27 26L17 44M20 26L14 36" className="cone-lines" />
    <circle cx="20" cy="15" r="13" className="logo-scoop" />
    <path d="M6 20Q8 27 12 23Q15 29 20 24Q25 30 28 23Q33 27 34 20Z" className="logo-scoop" />
    <path d="M13 11L16 9M22 6L24 9M26 14L29 13M18 15L20 17" className="logo-sprinkles" />
  </svg>
)
