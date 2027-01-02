/** One toy for each job, in the same order as the jobs. Every letter is a stud in one color. */
const TOYS = [
  // A bank
  ['....B....', '..BBBBB..', 'BBBBBBBBB', 'BWBWBWBWB', 'BWBWBWBWB', 'BBBBBBBBB'],
  // A truck
  ['BBBBBB.....', 'BBBBBB.YYY.', 'BBBBBB.YGG.', 'BBBBBBNYYYY', 'NNNNNNNYYYY', '.O..O...O..'],
  // A briefcase
  ['...NNN...', '...N.N...', 'NNNNNNNNN', 'NNNNYNNNN', 'NNNNNNNNN', 'NNNNNNNNN'],
  // A heart
  ['.RR...RR.', 'RPRR.RRRR', 'RRRRRRRRR', '.RRRRRRR.', '..RRRRR..', '....R....'],
  // Two books with white pages
  ['..YYYYYYY.', '..YWWWWWW.', '..YYYYYYY.', 'BBBBBBBBBB', 'BWWWWWWWWW', 'BBBBBBBBBB'],
  // A ball of yarn with knitting needles
  ['N.......N', '.N.RRR.N.', '..RRYRR..', '.RRYRRYR.', '.RYRRYRR.', '..RYRRR..'],
]

const COLORS: Record<string, string> = {
  B: 'blue',
  G: 'glass',
  N: 'black',
  P: 'blush',
  R: 'red',
  W: 'white',
  Y: 'yellow',
}

const SIZE = 10
const LONGEST = 3

/** Joins studs in the same color to longer bricks. */
function toBricks(rows: string[]) {
  return rows.flatMap((row, y) =>
    [...row.matchAll(/([A-NP-Z])\1*/g)].flatMap(({ 0: run, 1: color, index }) =>
      Array.from({ length: Math.ceil(run.length / LONGEST) }, (_, i) => ({
        x: index + i * LONGEST,
        y,
        length: Math.min(LONGEST, run.length - i * LONGEST),
        color: COLORS[color],
      })),
    ),
  )
}

function Mosaic({ rows }: { rows: string[] }) {
  const isOpen = (x: number, y: number) => (rows[y - 1]?.[x] ?? '.') === '.'

  return (
    <>
      {toBricks(rows).map(({ x, y, length, color }) => (
        <g key={`${x} ${y}`} className={`brick-${color}`} transform={`translate(${x * SIZE} ${y * SIZE})`}>
          {Array.from({ length }, (_, i) => i)
            .filter((i) => isOpen(x + i, y))
            .map((i) => (
              <rect key={i} x={i * SIZE + 2} y="-3" width="6" height="5" rx="1" className="brick-right" />
            ))}
          <rect width={length * SIZE - 0.5} height={SIZE - 0.5} rx="1" className="brick-top" />
          <rect y={SIZE - 2.5} width={length * SIZE - 0.5} height="2" rx="1" className="brick-right" />
        </g>
      ))}
      {[...rows[rows.length - 1].matchAll(/O/g)].map(({ index: x }) => (
        <g key={x} transform={`translate(${x * SIZE + 5} 53)`} className="brick-black">
          <circle r="7" className="brick-top" />
          <circle r="3" fill="#bdd2f2" />
        </g>
      ))}
    </>
  )
}

/** Something built of bricks that has to do with the job. It stands on top of the card. */
export default function JobToy({ index }: { index: number }) {
  return (
    <svg className="job-toy" viewBox="0 -4 110 64" focusable="false">
      <Mosaic rows={TOYS[index % TOYS.length]} />
    </svg>
  )
}
