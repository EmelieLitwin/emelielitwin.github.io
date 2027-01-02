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

/** Puts fronts on top of each other, the first one at the bottom. */
const pile = (...fronts: Front[]) => stack(fronts.flatMap(toLayers))

/** Where the jobs are, in the same order as the jobs. Each front is twelve studs wide. */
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
  // An office, with a briefcase on the roof
  pile(
    {
      rows: [
        '.LLLLLLLLLL.',
        '.LGGLGGLGGL.',
        '.LGGLGGLGGL.',
        '.LLLLLLLLLL.',
        '.LGGLDDLGGL.',
        '.LGGLDDLGGL.',
        '.LLLLDDLLLL.',
      ],
      depth: 4,
    },
    { rows: ['.....NN.....', '...NNNNNN...', '...NNYYNN...', '...NNNNNN...'], depth: 2, from: 1 },
  ),
  // A clinic with a heart
  pile(
    { rows: ['.WWWWWWWWWW.', '.WGGWDDWGGW.', '.WGGWDDWGGW.', '.MMMMDDMMMM.'], depth: 4 },
    { rows: ['.MMMMMMMMMM.'], depth: 5 },
    {
      rows: ['...RR..RR...', '..RRRRRRRR..', '...RRRRRR...', '....RRRR....', '.....RR.....'],
      depth: 2,
      from: 1,
    },
  ),
  // A pile of books
  pile(
    { rows: ['RRRRRRRRRRRR', 'RWWWWWWWWWWW', 'RRRRRRRRRRRR'], depth: 5 },
    { rows: ['.BBBBBBBBBB.', '.BWWWWWWWWW.', '.BBBBBBBBBB.'], depth: 5 },
    { rows: ['..YYYYYYYY..', '..YWWWWWWW..', '..YYYYYYYY..'], depth: 4 },
  ),
  // A yarn shop. The needles are in JobBuilding
  pile(
    { rows: ['MGGGGMMDDMMM', 'MGGGGMMDDMMM', 'MMMMMMMDDMMM'], depth: 4 },
    { rows: ['RWRWRWRWRWRW'], depth: 5 },
    { rows: ['MMMMMMMMMMMM'], depth: 4 },
    { rows: ['....PPPP....', '...PPLPPL...', '...PLPPLP...', '...LPPLPP...', '....PPPP....'], depth: 3 },
  ),
]
