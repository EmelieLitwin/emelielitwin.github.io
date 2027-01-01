const SLICES = 8
const point = (slice: number, r: number) => {
  const angle = (slice / SLICES) * Math.PI * 2
  return `${(Math.cos(angle) * r).toFixed(1)} ${(Math.sin(angle) * r).toFixed(1)}`
}

/** A parasol from above, next to the towel. The color comes from the list, see beach.css. */
export default function Parasol() {
  return (
    <svg className="parasol" viewBox="-54 -54 116 116" focusable="false">
      <circle cx="7" cy="9" r="47" className="parasol-shadow" />
      <g className="parasol-top">
        {Array.from({ length: SLICES }, (_, i) => (
          <path
            key={i}
            d={`M0 0L${point(i, 50)}Q${point(i + 0.5, 44)} ${point(i + 1, 50)}Z`}
            className={i % 2 ? 'parasol-white' : 'parasol-color'}
          />
        ))}
        <circle r="5" className="parasol-knob" />
      </g>
    </svg>
  )
}
