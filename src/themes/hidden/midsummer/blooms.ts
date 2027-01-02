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

/** The small bunches that make up a cow parsley */
const around = (count: number, r: number, turn = 0) =>
  Array.from({ length: count }, (_, i) => {
    const angle = ((i + turn) / count) * 2 * Math.PI
    return [Math.sin(angle) * r, Math.cos(angle) * r]
  })
const CLUSTERS = [...around(7, 16), ...around(3, 6, 0.3)]
const DOTS = [[0, 0], ...around(5, 5.2)]

/** The five that matter the most come first */
export const BLOOMS = {
  daisy: [
    // A shade behind the petals, so that they can be seen on white
    { d: ring(13, CURVE, SLIM, 0, 1.1), fill: '#c3d3ea' },
    { d: ring(13, CURVE, SLIM), fill: '#fff' },
    { d: circle(7.5), fill: '#ffc928' },
    { d: circle(4, 1, 1), fill: '#f2a91a' },
  ],
  geranium: [
    { d: ring(5, CURVE, ROUND), fill: '#9d73e6' },
    { d: ring(5, CURVE, SLIM, 0, 0.55), fill: '#c9b0fa' },
    { d: circle(3.5), fill: '#fff' },
  ],
  bluebell: [
    { d: 'M-2-26H2V-14H-2Z', fill: '#4f9a4a' },
    { d: 'M0-18C-12-18-14-6-14 3L-20 14L-9 11L0 20L9 11L20 14L14 3C14-6 12-18 0-18Z', fill: '#6d8cf2' },
    { d: 'M0-18C-5-14-6 0-5 12L0 20L5 12C6 0 5-14 0-18Z', fill: '#93acff' },
    { d: 'M-9-15L-3-20H3L9-15L0-12Z', fill: '#4f9a4a' },
  ],
  cowParsley: [
    { d: ring(7, 'MpLpLpZ', [-0.9, 0, 0.9, 0, 0, -17]), fill: '#7fb85a' },
    { d: CLUSTERS.map(([x, y]) => circle(8, x, y)).join(''), fill: '#cfe0c0' },
    {
      d: CLUSTERS.flatMap(([x, y]) => DOTS.map(([dx, dy]) => circle(2.9, round(x + dx), round(y + dy)))).join(
        '',
      ),
      fill: '#fff',
    },
  ],
  buttercup: [
    { d: ring(5, CURVE, ROUND, 0, 0.88), fill: '#ffd52e' },
    { d: circle(6), fill: '#eda814' },
  ],
  clover: [
    { d: ring(14, CURVE, POINTED, 0, 0.95), fill: '#d85f9c' },
    { d: ring(11, CURVE, POINTED, 0.5, 0.7), fill: '#ee86b6' },
    { d: ring(7, CURVE, POINTED, 0.2, 0.42), fill: '#ffc3dc' },
  ],
  cornflower: [
    {
      d: ring(9, 'MpLpLpLpLpLpZ', [0, 0, -7, -20, -3.5, -17, 0, -23, 3.5, -17, 7, -20]),
      fill: '#3f66e0',
    },
    { d: ring(8, CURVE, POINTED, 0.5, 0.6), fill: '#2a45ae' },
    { d: circle(3.5), fill: '#8a6be0' },
  ],
} satisfies Record<string, Shape[]>

export type BloomName = keyof typeof BLOOMS

/** Seven kinds, as many as you put under your pillow on Midsummer night */
export const BLOOM_NAMES = Object.keys(BLOOMS) as BloomName[]

/** A mix for meadows, with more of the important ones. Takes any number. */
const MIX: BloomName[] = [
  'daisy',
  'cowParsley',
  'geranium',
  'buttercup',
  'bluebell',
  'daisy',
  'cowParsley',
  'clover',
  'geranium',
  'bluebell',
  'buttercup',
  'cornflower',
]
export const pickBloom = (number: number) => MIX[Math.floor(number) % MIX.length]
