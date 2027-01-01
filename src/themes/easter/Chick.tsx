/** A chick that is just a face and a tuft. The rest is hidden in the egg. */
export default function Chick() {
  return (
    <g>
      <path
        d="M-92 60C-92-30-50-74 0-74S92-30 92 60C90 100 62 134 0 134S-90 100-92 60Z"
        fill="#ffd93b"
        className="outline"
      />
      <circle cx="-34" cy="38" r="9.500" className="ink" />
      <circle cx="34" cy="38" r="9.500" className="ink" />
      <circle cx="-31" cy="34.500" r="3.200" fill="#fff" />
      <circle cx="37" cy="34.500" r="3.200" fill="#fff" />
      <ellipse cx="-58" cy="56" rx="13" ry="8" fill="#ff9f8a" />
      <ellipse cx="58" cy="56" rx="13" ry="8" fill="#ff9f8a" />
      <path d="M-15 46Q0 36 15 46Q8 64 0 64T-15 46Z" fill="#ff8a3d" className="outline thin" />
    </g>
  )
}
