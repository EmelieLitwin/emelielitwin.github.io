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

export const FROND_PATHS = FRONDS.map((frond) => frondPath(...frond))

/** A slim trunk that leans slightly. */
export const TRUNK_PATH = 'M340 704C356 545 334 362 291 214L309 212C354 350 381 545 376 704Z'
