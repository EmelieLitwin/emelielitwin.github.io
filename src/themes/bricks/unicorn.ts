import { split, stack, type Brick, type Model } from './bricks'

const MANE = ['red', 'yellow', 'blue']

/** Three legs stand on the ground, and one is in the air */
const legs = (color: string): Brick[] =>
  [
    [2, 2],
    [5, 2],
    [5, 7],
  ].map(([x, y]) => ({ x, y, w: 1, d: 2, color }))
const raisedLeg: Brick = { x: 2, y: 7, w: 1, d: 4, color: 'white' }
const raisedHoof: Brick = { x: 2, y: 10, w: 1, d: 1, color: 'yellow' }

/** Two bricks wide and seven studs long */
const body = (layer: number): Brick[] =>
  [2, 4].flatMap((x) =>
    split(2, 9, (layer + x / 2) % 2 ? 3 : 4).map(([y, d]) => ({ x, y, w: 2, d, color: 'white' })),
  )

const neck: Brick = { x: 3, y: 7, w: 2, d: 2, color: 'white' }
const head: Brick[] = [2, 4].map((x) => ({ x, y: 7, w: 2, d: 3, color: 'white' }))
const muzzle: Brick = { x: 3, y: 10, w: 2, d: 2, color: 'white' }
const mane = (layer: number, y = 5): Brick => ({ x: 3, y, w: 3, d: 2, color: MANE[layer % 3] })
const tail = (layer: number, y: number): Brick => ({ x: 3, y, w: 2, d: 2, color: MANE[layer % 3] })
const ears: Brick[] = [2, 5].map((x) => ({ x, y: 7, w: 1, d: 1, color: 'white' }))

const layers: Brick[][] = [
  legs('yellow'),
  [...legs('white'), raisedHoof, tail(1, -1)],
  [...legs('white'), raisedLeg, tail(2, -1)],
  [...body(3), tail(3, 0)],
  [...body(4), tail(4, 0)],
  [neck, mane(5, 4)],
  [neck, mane(6)],
  [...head, muzzle, mane(7)],
  [...head, muzzle, mane(8)],
  [...head, mane(9)],
  [...ears, { ...mane(10), w: 2 }],
]

export const UNICORN: Model = {
  layers: stack(layers),
  flowerBeds: [
    [8.2, 3],
    [8.5, 7.5],
    [6.3, 10.3],
  ],
}
