import { split, type Brick } from './bricks'

const WIDTH = 8
const DEPTH = 6

/** One lap around the house. Each opening replaces the wall with its own color. */
function walls(layer: number): Brick[] {
  const first = layer % 2 ? 2 : 4
  const isDoor = layer < 3
  const isWindow = layer === 2 || layer === 3

  const along = (from: number, to: number, y: number): Brick[] =>
    split(from, to, first).map(([x, w]) => ({ x, y, w, d: 1, color: 'yellow' }))
  const across = (from: number, to: number, x: number): Brick[] =>
    split(from, to, first).map(([y, d]) => ({ x, y, w: 1, d, color: 'yellow' }))

  const front = [
    ...(isDoor
      ? [...along(0, 2, 5), { x: 2, y: 5, w: 2, d: 1, color: 'blue' }, ...along(4, isWindow ? 5 : WIDTH, 5)]
      : along(0, isWindow ? 5 : WIDTH, 5)),
    ...(isWindow ? [{ x: 5, y: 5, w: 2, d: 1, color: 'glass' }, ...along(7, WIDTH, 5)] : []),
  ]
  const side = isWindow
    ? [...across(0, 2, 7), { x: 7, y: 2, w: 1, d: 2, color: 'glass' }, ...across(4, 5, 7)]
    : across(0, 5, 7)

  return [...along(0, 7, 0), ...across(1, 5, 0), ...front, ...side]
}

/** The roof gets two studs narrower for each layer. */
function roof(step: number): Brick[] {
  const rows = DEPTH / 2 + 1 - step
  return Array.from({ length: rows }, (_, row) =>
    split(0, WIDTH, (step + row) % 2 ? 2 : 4).map(([x, w]) => ({
      x,
      y: step - 1 + row * 2,
      w,
      d: 2,
      color: 'coral',
    })),
  ).flat()
}

const chimney: Brick = { x: 1, y: 2, w: 2, d: 2, color: 'white' }
const trunk: Brick = { x: 0, y: 8, w: 1, d: 1, color: 'white' }
const crown = (isTurned: boolean): Brick[] =>
  isTurned
    ? [
        { x: -1, y: 7, w: 1, d: 3, color: 'pink' },
        { x: 0, y: 7, w: 2, d: 3, color: 'pink' },
      ]
    : [
        { x: -1, y: 7, w: 3, d: 2, color: 'pink' },
        { x: -1, y: 9, w: 3, d: 1, color: 'pink' },
      ]

const garden: Brick[] = [
  { x: 2, y: 6, w: 2, d: 5, color: 'orange', height: 0.35 },
  ...[
    [5, 8, 'pink'],
    [7, 7, 'yellow'],
    [8, 9, 'coral'],
    [9, 4, 'pink'],
    [9, 1, 'yellow'],
  ].map(([x, y, color]) => ({ x, y, w: 1, d: 1, color, height: 0.5 }) as Brick),
]

const layers: Brick[][] = [
  [...walls(0), trunk, ...garden],
  [...walls(1), trunk],
  [...walls(2), ...crown(false)],
  [...walls(3), ...crown(true)],
  [...walls(4), { ...trunk, color: 'pink' }],
  roof(0),
  roof(1),
  roof(2),
  roof(3),
  [chimney],
  [chimney],
]

/** From the ground up, with the bricks furthest away first. */
export const HOUSE = layers.map((bricks) => [...bricks].sort((a, b) => depth(a) - depth(b)))

function depth({ x, y, w, d }: Brick) {
  return x + w / 2 + y + d / 2
}

export const GROUND: Brick = { x: -2, y: -1, w: 12, d: 12, color: 'ground', height: 0.4 }
