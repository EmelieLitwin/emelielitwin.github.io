/** Leaves along a line, such as the ones that cover a midsummer pole. They look the same every time. */

export type Point = [x: number, y: number]

/** A number from 0 to 1 that seems random, but is the same for the same seed */
export const vary = (seed: number) => {
  const value = Math.sin(seed * 127.1 + 3.7) * 43758.5453
  return value - Math.floor(value)
}

/** Points at even distances along a line with corners */
export function walk(corners: Point[], step: number) {
  const points: { x: number; y: number; angle: number }[] = []
  let left = 0
  for (let i = 1; i < corners.length; i++) {
    const [[x1, y1], [x2, y2]] = [corners[i - 1], corners[i]]
    const length = Math.hypot(x2 - x1, y2 - y1)
    const angle = Math.atan2(y2 - y1, x2 - x1)
    for (; left < length; left += step) {
      points.push({ x: x1 + ((x2 - x1) * left) / length, y: y1 + ((y2 - y1) * left) / length, angle })
    }
    left -= length
  }
  return points
}

export const circleAt = (x: number, y: number, r: number): Point[] =>
  Array.from({ length: 33 }, (_, i) => {
    const angle = (i / 32) * 2 * Math.PI
    return [x + Math.cos(angle) * r, y + Math.sin(angle) * r]
  })

const round = (value: number) => Number(value.toFixed(1))

function leaf(x: number, y: number, angle: number, length: number) {
  const [dx, dy] = [Math.cos(angle) * length, Math.sin(angle) * length]
  const [sx, sy] = [-dy * 0.42, dx * 0.42]
  return `M${round(x)} ${round(y)}q${round(dx * 0.45 + sx)} ${round(dy * 0.45 + sy)} ${round(dx)} ${round(dy)}q${round(-dx * 0.55 - sx)} ${round(-dy * 0.55 - sy)} ${round(-dx)} ${round(-dy)}Z`
}

/** The darkest leaves come first, and the lightest are on top */
export const LEAF_COLORS = ['#3f8a46', '#5aa84e', '#86c95a']

/** Covers a line with leaves. Returns one path for each of the colors. */
export function growLeaves(corners: Point[], width: number, size = 15, step = 3) {
  return LEAF_COLORS.map((_, shade) =>
    walk(corners, step * (1 + shade * 0.35))
      .map(({ x, y, angle }, i) => {
        const seed = i * 1.37 + shade * 91 + corners[0][0] + corners[0][1] * 0.77
        const aside = (vary(seed) - 0.5) * width * (1 - shade * 0.15)
        const turn = angle + (vary(seed + 7) - 0.5) * 3.6
        return leaf(
          x - Math.sin(angle) * aside,
          y + Math.cos(angle) * aside,
          turn,
          size * (0.75 + vary(seed + 13) * 0.5),
        )
      })
      .join(''),
  )
}
