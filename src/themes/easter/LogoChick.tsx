/** The logo in the menu: a chick that looks up from its egg. */
export default function LogoChick() {
  return (
    <svg className="logo-chick" viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <path d="M8 28C8 12 15 4 24 4S40 12 40 28V34H8Z" fill="#ffd93b" className="outline" />
      <circle cx="18" cy="19" r="2.200" className="ink" />
      <circle cx="30" cy="19" r="2.200" className="ink" />
      <path d="M20.500 21.500Q24 19 27.500 21.500Q26 25.500 24 25.500T20.500 21.500Z" fill="#ff8a3d" />
      <path
        d="M6 27L12 32L18 27L24 32L30 27L36 32L42 27C43 38 35 45 24 45S5 38 6 27Z"
        fill="#ff9cc4"
        className="outline"
      />
      <path d="M8 38H40" stroke="#fff" strokeWidth="3" strokeDasharray="0.100 6.300" strokeLinecap="round" />
    </svg>
  )
}
