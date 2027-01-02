import { stack, type Brick } from './bricks'

/**
 * A front, seen from the street and drawn with one letter for each stud, from the top down. It is as deep as
 * --depth studs, and stands --from studs in from the back.
 */
interface Front {
  rows: string[]
  depth: number
  from?: number
}

const COLORS: Record<string, string> = {
  B: 'blue',
  D: 'door',
  G: 'glass',
  L: 'lavender',
  M: 'mint',
  N: 'black',
  P: 'blush',
  R: 'red',
  S: 'sand',
  W: 'white',
  Y: 'yellow',
}
const LONGEST = 4

/** Divides each row into bricks, and lays every second row differently so that the joints don't line up. */
function toLayers({ rows, depth, from = 0 }: Front): Brick[][] {
  const width = rows[0].length
  return rows
    .map((row, line) =>
      [...row.matchAll(/([A-Z])\1*/g)].flatMap(({ 0: run, 1: color, index }) => {
        const bricks: Brick[] = []
        for (let at = 0, size = line % 2 ? 2 : LONGEST; at < run.length; size = LONGEST) {
          const d = Math.min(size, run.length - at)
          bricks.push({ x: from, y: width - index - at - d, w: depth, d, color: COLORS[color] })
          at += d
        }
        return bricks
      }),
    )
    .reverse()
}

/** Fronts of the same height side by side, where one may stick out more than the other. */
function beside(fronts: Front[]): Brick[][] {
  const [first, ...others] = fronts.map(toLayers)
  return first.map((bricks, layer) => [...bricks, ...others.flatMap((other) => other[layer])])
}

/** Puts fronts on top of each other, the first one at the bottom. */
const pile = (...fronts: (Front | Front[])[]) =>
  stack(fronts.flatMap((front) => (Array.isArray(front) ? beside(front) : toLayers(front))))

/** What the jobs are about, in the same order as the jobs. Each front is twelve studs wide. */
export const BUILDINGS: Brick[][][] = [
  // A bank, with a gold coin in the gable
  pile(
    { rows: ['SSSSSSSSSSSS'], depth: 6 },
    { rows: ['WWWWWWWWWWWW', 'WGWGWDDWGWGW', 'WGWGWDDWGWGW', 'WGWGWDDWGWGW'], depth: 4 },
    { rows: ['....BBBB....', '..BBBYYBBB..', 'BBBBBBBBBBBB'], depth: 5 },
  ),
  // A truck. Its wheels are in JobBuilding
  pile(
    { rows: ['NNNNNNNNNNNN'], depth: 3, from: 1 },
    {
      rows: ['BBBBBBBB....', 'BWWWWWWB.YYY', 'BBBBBBBB.YGG', 'BBBBBBBB.YGG', 'BBBBBBBBNYYY', 'BBBBBBBBNYYY'],
      depth: 4,
      from: 1,
    },
  ),
  // A briefcase
  pile(
    {
      rows: ['DDDDDDDDDDDD', 'SSSSSYYSSSSS', 'DDDDDYYDDDDD', 'DDDDDDDDDDDD', 'DDDDDDDDDDDD', 'DDDDDDDDDDDD'],
      depth: 4,
      from: 1,
    },
    { rows: ['...NNNNNN...', '...N....N...', '...N....N...'], depth: 1, from: 3 },
  ),
  // A heart
  pile({
    rows: [
      '..RRR..RRR..',
      '.RPPRRRRRRR.',
      'RRPRRRRRRRRR',
      'RRRRRRRRRRRR',
      'RRRRRRRRRRRR',
      '.RRRRRRRRRR.',
      '..RRRRRRRR..',
      '...RRRRRR...',
      '....RRRR....',
      '.....RR.....',
    ],
    depth: 3,
    from: 2,
  }),
  // A pile of books
  pile(
    { rows: ['RRRRRRRRRRRR', 'RWWWWWWWWWWW', 'RRRRRRRRRRRR'], depth: 5 },
    { rows: ['.BBBBBBBBBB.', '.BWWWWWWWWW.', '.BBBBBBBBBB.'], depth: 5 },
    { rows: ['..YYYYYYYY..', '..YWWWWWWW..', '..YYYYYYYY..'], depth: 4 },
  ),
  // A ball of yarn, round on all sides. The needles are in JobBuilding
  pile(
    { rows: ['...PPLPPP...'], depth: 4, from: 1 },
    [
      { rows: ['...LPPPLP...'], depth: 6 },
      { rows: ['..P......P..'], depth: 4, from: 1 },
    ],
    [
      { rows: ['...PPLPPP...', '...PLPPPL...', '...LPPPLP...', '...PPPLPP...'], depth: 6 },
      { rows: ['.PL......LP.', '.LP......PP.', '.PP......PL.', '.PP......LP.'], depth: 4, from: 1 },
    ],
    [
      { rows: ['...PPLPPP...'], depth: 6 },
      { rows: ['..P......L..'], depth: 4, from: 1 },
    ],
    { rows: ['...PLPPPL...'], depth: 4, from: 1 },
  ),
]
