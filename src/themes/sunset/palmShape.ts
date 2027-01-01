export const VIEW_BOX = '0 0 700 1040'
export const CROWN = { x: 372, y: 350 }

/** Start direction in degrees (0 = right, -90 = up), length, and how far the frond bends towards the ground. */
const FRONDS: [number, number, number][] = [
  [-112, 296, -46],
  [-90, 236, 40],
  [-64, 338, 26],
  [-41, 286, 74],
  [-143, 300, -72],
  [-165, 342, -76],
  [-19, 350, 74],
  [174, 296, -62],
  [4, 318, 70],
  [148, 238, -44],
  [36, 272, 42],
]

const RAD = Math.PI / 180
const f = (n: number) => n.toFixed(1)

/** Deterministic, so the palm looks the same every time. */
function seeded(seed: number) {
  let state = seed
  return () => {
    state = (state * 16807) % 2147483647
    return state / 2147483647
  }
}

/**
 * A frond is a bending spine with narrow leaflets. Gravity pulls the leaflets down,
 * so level fronds hang like a curtain while upright ones stay feathery.
 */
function frondPath(
  [angle, length, bend]: [number, number, number],
  leaflets: number,
  blade: number,
  seed: number,
): string {
  const random = seeded(seed)
  const step = length / leaflets
  let { x, y } = CROWN
  const spine = [{ x, y, a: angle }]
  for (let i = 1; i <= leaflets; i++) {
    const a = angle + bend * (i / leaflets) ** 1.35
    x += Math.cos(a * RAD) * step
    y += Math.sin(a * RAD) * step
    spine.push({ x, y, a })
  }

  const edge = (side: number) =>
    spine.map((p, i) => {
      const half = side * (4.2 * (1 - i / leaflets) + 0.5)
      return `${f(p.x - Math.sin(p.a * RAD) * half)} ${f(p.y + Math.cos(p.a * RAD) * half)}`
    })
  // Same winding direction as the leaflets, otherwise the overlaps turn into holes
  let path = `M${edge(-1).join('L')}L${edge(1).reverse().join('L')}Z`

  for (let i = 2; i <= leaflets; i++) {
    const t = i / leaflets
    const { x: px, y: py, a } = spine[i]
    const ux = Math.cos(a * RAD)
    const uy = Math.sin(a * RAD)
    const level = Math.abs(ux)
    const reach = 98 * Math.sin(Math.PI * Math.min(1, 0.14 + t * 0.8)) ** 0.8 + 10

    for (const side of [-1, 1]) {
      const size = reach * (0.78 + random() * 0.34)
      const spread = 0.86 - t * 0.42 + (random() - 0.5) * 0.16
      const nx = -uy * side
      const ny = ux * side
      // Leaflets on the upper side of a level frond fold over and hang down
      const fold = ny < 0 ? 1 - level * 0.78 : 1
      let dx = ux * (0.62 + t * 0.5) + nx * spread * fold
      let dy = uy * (0.62 + t * 0.5) + ny * spread * fold + level * 0.42
      const norm = Math.hypot(dx, dy)
      dx /= norm
      dy /= norm
      const sag = size * (0.2 + level * 0.2)
      const mx = px + dx * size * 0.55
      const my = py + dy * size * 0.55
      const ex = px + dx * size * 0.94
      const ey = py + dy * size * 0.94 + sag
      const wx = -dy * blade
      const wy = dx * blade
      path += `M${f(px - wx)} ${f(py - wy)}Q${f(mx - wx)} ${f(my - wy)} ${f(ex)} ${f(ey)}Q${f(mx + wx)} ${f(my + wy)} ${f(px + wx)} ${f(py + wy)}Z`
    }
  }
  return path
}

/** A slim leaning trunk with slightly uneven edges from old leaf scars. */
function trunkPath(widen: number): string {
  const random = seeded(11)
  const left: string[] = []
  const right: string[] = []
  const steps = 26
  for (let i = 0; i <= steps; i++) {
    const t = i / steps
    const center = CROWN.x + 4 - 92 * t ** 1.5
    const y = CROWN.y - 14 + t * 706
    const half = (8 + 7.5 * t + (t > 0.9 ? (t - 0.9) * 50 : 0)) * widen
    left.push(`${f(center - half - random() * 2)} ${f(y)}`)
    right.push(`${f(center + half + random() * 2)} ${f(y)}`)
  }
  return `M${left.join('L')}L${right.reverse().join('L')}Z`
}

function buildPalm(leaflets: number, blade: number, widen: number) {
  return {
    trunk: trunkPath(widen),
    fronds: FRONDS.map((frond, i) => frondPath(frond, leaflets, blade, 101 + i * 37)),
  }
}

type PalmShape = ReturnType<typeof buildPalm>
const cache: { large?: PalmShape; small?: PalmShape } = {}

/** Built on first use. The small one has fewer and thicker leaflets, for the logo and the browser tab. */
export function getPalm(size: 'large' | 'small'): PalmShape {
  return (cache[size] ??= size === 'large' ? buildPalm(40, 2.5, 1) : buildPalm(13, 6.5, 1.9))
}
