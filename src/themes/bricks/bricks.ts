/** Draws bricks with studs at an angle from above. One stud is one unit, and so is a layer. */

export interface Brick {
  x: number
  y: number
  /** How many studs long it is in each direction */
  w: number
  d: number
  color: string
  /** Part of a full brick, for thin plates */
  height?: number
}

const UNIT = 22
const LAYER = 1.2 * UNIT
const RX = 7.6
const RY = 4.4
const STUD = 4.6

const point = (x: number, y: number, z: number) =>
  `${((x - y) * 0.866 * UNIT).toFixed(1)} ${((x + y) * 0.5 * UNIT - z * LAYER).toFixed(1)}`

const face = (...points: string[]) => `M${points.join('L')}Z`

/** The shapes of a brick that stands on layer z, in the order they are painted. */
export function brickPaths({ x, y, w, d, height = 1 }: Brick, z: number) {
  const top = z + height
  const centers = Array.from({ length: w * d }, (_, i) =>
    point(x + (i % w) + 0.5, y + Math.floor(i / w) + 0.5, top),
  )

  return {
    left: face(point(x, y + d, top), point(x + w, y + d, top), point(x + w, y + d, z), point(x, y + d, z)),
    right: face(point(x + w, y, top), point(x + w, y + d, top), point(x + w, y + d, z), point(x + w, y, z)),
    top: face(point(x, y, top), point(x + w, y, top), point(x + w, y + d, top), point(x, y + d, top)),
    studSides: centers
      .map((c) => `M${c}m${-RX} ${-STUD}v${STUD}a${RX} ${RY} 0 0 0 ${2 * RX} 0v${-STUD}Z`)
      .join(''),
    studTops: centers
      .map((c) => `M${c}m${-RX} ${-STUD}a${RX} ${RY} 0 1 0 ${2 * RX} 0a${RX} ${RY} 0 1 0 ${-2 * RX} 0Z`)
      .join(''),
  }
}

/** Divides a stretch into bricks. The first one varies, so that the joints don't line up. */
export function split(from: number, to: number, first: number): [start: number, length: number][] {
  const parts: [number, number][] = []
  for (let at = from, size = first; at < to; size = 4) {
    const length = Math.min(size, to - at)
    parts.push([at, length])
    at += length
  }
  return parts
}
