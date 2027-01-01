/** The flowers of midsummer, seen from above. Each is about 44 wide with its middle at 0, 0. */

export interface Shape {
  d: string
  fill: string
}

const round = (value: number) => Number(value.toFixed(1))

/** Repeats a petal around the middle. It is drawn pointing up, as a list of coordinates. */
function ring(count: number, commands: string, points: number[], turn = 0, scale = 1) {
  return Array.from({ length: count }, (_, i) => {
    const angle = ((i + turn) / count) * 2 * Math.PI
    const [sin, cos] = [Math.sin(angle) * scale, Math.cos(angle) * scale]
    let at = 0
    return commands.replace(/p/g, () => {
      const [x, y] = [points[at++], points[at++]]
      return `${round(x * cos - y * sin)} ${round(x * sin + y * cos)} `
    })
  }).join('')
}

const circle = (r: number, x = 0, y = 0) =>
  `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`

const SLIM = [0, 0, -6, -8, -5.5, -22, 0, -22, 5.5, -22, 6, -8, 0, 0]
const ROUND = [0, 0, -15, -6, -15, -23, 0, -21, 15, -23, 15, -6, 0, 0]
const POINTED = [0, 0, -7, -8, -4, -18, 0, -22, 4, -18, 7, -8, 0, 0]
const CURVE = 'MpCpppCpppZ'

export const BLOOMS = {
  daisy: [
    // A shade behind the petals, so that they can be seen on white
    { d: ring(13, CURVE, SLIM, 0, 1.1), fill: '#c3d3ea' },
    { d: ring(13, CURVE, SLIM), fill: '#fff' },
    { d: circle(7.5), fill: '#ffc928' },
    { d: circle(4, 1, 1), fill: '#f2a91a' },
  ],
  cornflower: [
    {
      d: ring(9, 'MpLpLpLpLpLpZ', [0, 0, -7, -20, -3.5, -17, 0, -23, 3.5, -17, 7, -20]),
      fill: '#3f66e0',
    },
    { d: ring(8, CURVE, POINTED, 0.5, 0.6), fill: '#2a45ae' },
    { d: circle(3.5), fill: '#8a6be0' },
  ],
  clover: [
    { d: ring(14, CURVE, POINTED, 0, 0.95), fill: '#d85f9c' },
    { d: ring(11, CURVE, POINTED, 0.5, 0.7), fill: '#ee86b6' },
    { d: ring(7, CURVE, POINTED, 0.2, 0.42), fill: '#ffc3dc' },
  ],
  buttercup: [
    { d: ring(5, CURVE, ROUND, 0, 0.88), fill: '#ffd52e' },
    { d: circle(6), fill: '#eda814' },
  ],
  poppy: [
    { d: ring(4, CURVE, [0, 0, -24, -4, -22, -26, 0, -23, 22, -26, 24, -4, 0, 0]), fill: '#f2503b' },
    { d: ring(4, CURVE, ROUND, 0.5, 0.62), fill: '#d6352a' },
    { d: circle(5.5), fill: '#2b2140' },
  ],
  geranium: [
    { d: ring(5, CURVE, ROUND), fill: '#9d73e6' },
    { d: ring(5, CURVE, SLIM, 0, 0.55), fill: '#c9b0fa' },
    { d: circle(3.5), fill: '#fff' },
  ],
  rose: [
    { d: ring(6, CURVE, ROUND, 0, 0.95), fill: '#ffb7a8' },
    { d: ring(5, CURVE, ROUND, 0.4, 0.68), fill: '#ffcfbf' },
    { d: ring(4, CURVE, ROUND, 0.1, 0.4), fill: '#ff9f8f' },
  ],
} satisfies Record<string, Shape[]>

export type BloomName = keyof typeof BLOOMS

/** Seven kinds, as many as you put under your pillow on Midsummer night */
export const BLOOM_NAMES = Object.keys(BLOOMS) as BloomName[]
