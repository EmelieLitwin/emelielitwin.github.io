interface PalmProps {
  className?: string
}

type Point = [number, number]

const CROWN: Point = [300, 215]

/** Angle in degrees (0 = right, -90 = up), length, and how much the tip hangs down. */
const FRONDS: [number, number, number][] = [
  [-168, 235, 150],
  [-12, 235, 150],
  [-146, 250, 95],
  [-34, 250, 95],
  [172, 175, 165],
  [8, 175, 165],
  [-118, 225, 55],
  [-62, 225, 55],
  [-90, 190, 20],
]

const f = (n: number) => n.toFixed(1)

/** One frond: a curved spine with leaflets that get shorter towards the tip. */
function frondPath(angle: number, length: number, droop: number): string {
  const rad = (angle * Math.PI) / 180
  const [x0, y0] = CROWN
  const end: Point = [x0 + Math.cos(rad) * length, y0 + Math.sin(rad) * length + droop]
  const mid: Point = [x0 + Math.cos(rad) * length * 0.6, y0 + Math.sin(rad) * length * 0.6 - droop * 0.22]
  const at = (t: number): Point => [
    (1 - t) ** 2 * x0 + 2 * (1 - t) * t * mid[0] + t * t * end[0],
    (1 - t) ** 2 * y0 + 2 * (1 - t) * t * mid[1] + t * t * end[1],
  ]
  let path = `M${f(x0)} ${f(y0)}Q${f(mid[0])} ${f(mid[1])} ${f(end[0])} ${f(end[1])}Q${f(mid[0])} ${f(mid[1] + 11)} ${f(x0)} ${f(y0 + 9)}Z`
  const steps = 15
  for (let i = 1; i < steps; i++) {
    const t = i / steps
    const [x, y] = at(t)
    const [nx, ny] = at(Math.min(1, t + 0.05))
    const dir = Math.atan2(ny - y, nx - x)
    const size = 74 * Math.sin(Math.PI * (0.2 + t * 0.72))
    for (const side of [-1, 1]) {
      const a = dir + side * 0.85
      const tip: Point = [x + Math.cos(a) * size, y + Math.sin(a) * size + size * 0.28]
      path += `M${f(x)} ${f(y)}Q${f(x + Math.cos(a) * size * 0.5 + 5)} ${f(y + Math.sin(a) * size * 0.4)} ${f(tip[0])} ${f(tip[1])}Q${f(x + Math.cos(a) * size * 0.4)} ${f(y + Math.sin(a) * size * 0.5 + 6)} ${f(nx)} ${f(ny)}Z`
    }
  }
  return path
}

const FROND_PATHS = FRONDS.map((frond) => frondPath(...frond))

const TRUNK = 'M283 690C292 560 262 380 290 215L312 215C296 380 330 560 335 690Z'
const RINGS = Array.from({ length: 15 }, (_, i) => 250 + i * 29)

/** The palm that replaces the unicorn in the hidden sunset theme. */
export default function Palm({ className = '' }: PalmProps) {
  return (
    <svg className={`palm ${className}`} viewBox="0 0 600 700" aria-hidden="true" focusable="false">
      <g className="palm-tree">
        <path className="palm-trunk" d={TRUNK} />
        {RINGS.map((y) => (
          <path key={y} className="palm-ring" d={`M284 ${y}Q302 ${y + 11} 322 ${y - 1}`} />
        ))}
        {FROND_PATHS.map((d, i) => (
          <path key={d.slice(0, 40)} className={`palm-frond palm-frond-${i % 3}`} style={{ animationDelay: `${i * -0.45}s` }} d={d} />
        ))}
        <circle className="palm-coconut" cx="290" cy="226" r="12" />
        <circle className="palm-coconut" cx="311" cy="229" r="12" />
        <circle className="palm-coconut" cx="300" cy="240" r="11" />
      </g>
    </svg>
  )
}
