import { growLeaves, LEAF_COLORS, type Point } from './garland'

/** The crown, as lines that the leaves grow around. The outer branches hang down. */
const CROWN = [14, 42, 64, 80, 92, 102, 108, 110, 112, 112, 110, 106, 98]
const TOP = -384
const STEP = 14

const BRANCHES: [line: Point[], width: number, step: number][] = [
  ...CROWN.map((width, i): [Point[], number, number] => [
    [
      [0, TOP + i * STEP],
      [0, TOP + (i + 1) * STEP],
    ],
    width,
    1.3 - Math.min(i, 6) * 0.11,
  ]),
  [
    [
      [-38, -250],
      [-56, -150],
    ],
    22,
    2,
  ],
  [
    [
      [-16, -222],
      [-22, -138],
    ],
    20,
    2.4,
  ],
  [
    [
      [20, -222],
      [26, -130],
    ],
    20,
    2.4,
  ],
  [
    [
      [40, -252],
      [58, -160],
    ],
    22,
    2,
  ],
]

/** One path for each color, so that a whole tree is just a few shapes */
const LEAVES = BRANCHES.map(([line, width, step]) => growLeaves(line, width, 15, step)).reduce((all, part) =>
  all.map((d, shade) => d + part[shade]),
)

interface BirchProps {
  x: number
  y: number
  size?: number
  isMirrored?: boolean
}

/** A birch, the tree of midsummer. It stands at the given place and is about 390 high. */
export default function Birch({ x, y, size = 1, isMirrored }: BirchProps) {
  return (
    <g transform={`translate(${x} ${y}) scale(${isMirrored ? -size : size} ${size})`}>
      <path d="M-9 2L-3-320H3L10 2Z" fill="#fbfaf4" />
      <path d="M3 2L1-320H3L10 2Z" fill="#dfe3e6" />
      <path d="M-3-150L-34-236M2-128L32-226" className="birch-branch" />
      <path d="M-8-16h8M1-38h7M-7-60h9M0-82h6M-6-104h7M0-124h5M-5-144h6M0-164h4" className="birch-bark" />
      <path
        d="M-46-212C-68-252-52-316-22-360Q0-398 22-360C52-316 68-252 46-212Q28-184 0-198T-46-212Z"
        fill="#57a04c"
      />
      {LEAVES.map((d, shade) => (
        <path key={shade} d={d} fill={LEAF_COLORS[shade]} />
      ))}
    </g>
  )
}
