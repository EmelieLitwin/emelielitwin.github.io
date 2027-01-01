/** The logo in the menu: a midsummer pole. */
export default function LogoPole() {
  return (
    <svg className="logo-pole" viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <path d="M24 4L7 17M24 4L41 17" stroke="#86c95a" strokeWidth="2.600" strokeLinecap="round" />
      <path d="M24 3V46M6 17H42" stroke="#4b9a4a" strokeWidth="5.500" strokeLinecap="round" />
      <g fill="none" strokeWidth="5">
        <circle cx="10.500" cy="27" r="6.500" stroke="#4b9a4a" />
        <circle cx="37.500" cy="27" r="6.500" stroke="#4b9a4a" />
      </g>
      <g strokeWidth="5" strokeLinecap="round">
        <path d="M10.500 33.500h.1M4 26h.1M44 26h.1M24 24h.1" stroke="#ffd52e" />
        <path d="M37.500 33.500h.1M15 31.500h.1M17 26h.1M24 9h.1M24 38h.1" stroke="#fff" />
        <path d="M5.500 31.500h.1M31 26h.1M24 31h.1M15.500 10.500h.1" stroke="#3f66e0" />
        <path d="M42.500 31.500h.1M24 17h.1M32.500 10.500h.1" stroke="#ee6fa6" />
      </g>
    </svg>
  )
}
