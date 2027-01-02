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

/** Something to build, from the ground up */
export interface Model {
  layers: Brick[][]
  /** The studs where flowers grow */
  flowerBeds: [x: number, y: number][]
}

const UNIT = 22
const LAYER = 1.2 * UNIT
const RX = 7.6
const RY = 4.4
const STUD = 4.6

/** How far everything is turned. At 45 degrees both sides show as much, here the right one shows more */
const TURN = (69 * Math.PI) / 180
const ACROSS = 1.2247 * UNIT
const DOWN = 0.7071 * UNIT
const X_AXIS = { x: ACROSS * Math.cos(TURN), y: DOWN * Math.sin(TURN) }
const Y_AXIS = { x: -ACROSS * Math.sin(TURN), y: DOWN * Math.cos(TURN) }

/** Where something at this place ends up in the picture */
export const project = (x: number, y: number, z: number) => ({
  x: x * X_AXIS.x + y * Y_AXIS.x,
  y: x * X_AXIS.y + y * Y_AXIS.y - z * LAYER,
})

const point = (...place: Parameters<typeof project>) => {
  const { x, y } = project(...place)
  return `${x.toFixed(1)} ${y.toFixed(1)}`
}

/** Lets a drawing lie flat on the right side of a brick, with studs as its unit and up as up */
export const side = (...place: Parameters<typeof project>) => {
  const { x, y } = project(...place)
  return `matrix(${Y_AXIS.x} ${Y_AXIS.y} 0 ${-UNIT} ${x} ${y})`
}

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
    /** The light catches the edges along the top */
    shine: `M${point(x, y + d, top)}L${point(x + w, y + d, top)}L${point(x + w, y, top)}`,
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

/** Sorts each layer with the bricks furthest away first, which is the order to paint them in. */
export function stack(layers: Brick[][]) {
  return layers.map((bricks) => [...bricks].sort((a, b) => depth(a) - depth(b)))
}

function depth({ x, y, w, d }: Brick) {
  return x + w / 2 + y + d / 2
}
