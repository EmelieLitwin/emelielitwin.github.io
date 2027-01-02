/** The logo in the menu: a paper star of the kind that Swedes hang in their windows in Advent. */
export default function LogoStar() {
  return (
    <svg className="logo-star" viewBox="-52 -52 104 104" aria-hidden="true" focusable="false">
      <PaperStar />
    </svg>
  )
}

const POINTS = [0, 1, 2, 3, 4, 5, 6]

function PaperStar() {
  return POINTS.map((i) => (
    <g key={i} transform={`rotate(${(i * 360) / POINTS.length})`}>
      <path d="M0-50L-12-17L0 0Z" fill="#ffd978" />
      <path d="M0-50L12-17L0 0Z" fill="#f2a53c" />
      <path
        d="M-5-26h.1M4-26h.1M-4-35h.1M3-35h.1"
        stroke="#fff6d8"
        strokeWidth="3.500"
        strokeLinecap="round"
      />
    </g>
  ))
}
