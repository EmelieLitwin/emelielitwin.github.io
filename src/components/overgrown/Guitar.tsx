import { fern, plate, stalk, threads, type Plate } from './fungus'
import { growVine, hangingVine, randomFrom } from './ivy'
import IvyVine from './IvyVine'

const VIEW_BOX = '0 0 660 1040'

const BODY =
  'M330 462C400 450 458 488 458 555C458 610 426 625 426 665C426 715 522 730 522 838C522 946 430 988 330 988C230 988 138 946 138 838C138 730 234 715 234 665C234 625 202 610 202 555C202 488 260 450 330 462Z'
const BINDING =
  'M330 476C392 465 444 498 444 555C444 604 411 624 411 665C411 723 507 744 507 838C507 934 424 974 330 974C236 974 153 934 153 838C153 744 249 723 249 665C249 624 216 604 216 555C216 498 268 465 330 476Z'
const HEAD = 'M306 160L290 48C304 34 318 44 330 34C342 44 356 34 370 48L354 160Z'
const NECK = 'M306 150H354L358 592H302Z'
const PEGS = [66, 98, 130]
const FRETS = [182, 218, 252, 284, 314, 342, 368, 393, 416, 438, 458, 477, 495]
const STRINGS = [314, 320, 327, 334, 340, 346]
/** These two snapped long ago. */
const LOOSE = ['M320 806C318 760 300 742 280 730C258 716 262 690 284 700', 'M340 60C346 20 392 4 412 30C426 50 408 70 396 58']

const HOLE = { x: 330, y: 648 }

/** Points along the right edge of the body, where the plates break out: x, y, direction, width. */
const EDGE: [number, number, number, number][] = [
  [452, 526, -8, 44],
  [456, 562, 4, 58],
  [444, 604, 30, 50],
  [426, 646, 4, 44],
  [428, 688, -24, 56],
  [456, 726, -48, 72],
  [490, 758, -40, 64],
  [512, 796, -22, 78],
  [521, 842, 0, 66],
  [514, 884, 16, 52],
  [498, 918, 30, 38],
]

function draw() {
  const random = randomFrom(23)

  // From the grass, over the body and up along the neck
  const climber = growVine(
    Array.from({ length: 52 }, (_, i): [number, number] => {
      const up = i / 51
      const wide = up < 0.5 ? 150 - up * 250 : 25
      return [330 - wide + Math.sin(i / 2.6) * (up < 0.5 ? 22 : 32), 1016 - up * 920]
    }),
    1.25,
    random,
  )
  const low = growVine(
    Array.from({ length: 16 }, (_, i): [number, number] => [560 - i * 19, 1010 - Math.sin(i / 5) * 96 + Math.sin(i * 1.3) * 8]),
    1.2,
    random,
  )
  const hanging = [hangingVine(300, 92, 190, 0.95, random), hangingVine(362, 84, 270, 1, random), hangingVine(214, 560, 150, 0.85, random)]

  const grass = Array.from({ length: 62 }, (_, i) => {
    const x = 30 + i * 10
    const height = 46 + random() * 150 * Math.sin((i / 61) * Math.PI)
    const tip = x + (random() - 0.5) * 90
    return `M${x - 5} 1040Q${Math.round((x + tip) / 2 - 6)} ${Math.round(1040 - height * 0.6)} ${Math.round(tip)} ${Math.round(1040 - height)}Q${Math.round((x + tip) / 2 + 5)} ${Math.round(1040 - height * 0.5)} ${x + 5} 1040Z`
  }).join('')

  // Pushes up through one side of the sound hole and spreads in uneven folds, never as a neat flower
  const burst = [
    [292, 598, 236, 46], [318, 584, 282, 40], [352, 588, 300, 62], [384, 606, 330, 54],
    [400, 640, 352, 70], [396, 676, 24, 52], [376, 704, 62, 66], [346, 712, 104, 44], [404, 712, 40, 40],
    [330, 604, 262, 48], [362, 622, 316, 74], [384, 658, 10, 60], [356, 690, 84, 58],
    [340, 636, 214, 40], [366, 648, 340, 50], [350, 668, 128, 46], [374, 676, 48, 38],
  ].map(([x, y, angle, width]) => plate(x, y, angle + (random() - 0.5) * 34, width * (0.85 + random() * 0.3), random))
  const edge = EDGE.flatMap(([x, y, angle, width]) => [
    plate(x - 9, y, angle, width, random),
    plate(x - 26 - random() * 8, y + 13, angle + 12, width * 0.72, random),
  ])
  const neck = [[356, 300, -10, 32], [357, 326, 4, 42], [357, 356, 10, 30], [357, 440, 0, 36], [359, 466, 8, 28]].map(([x, y, angle, width]) =>
    plate(x - 5, y, angle, width, random),
  )
  const creep = [
    threads(HOLE.x + 16, HOLE.y, 13, 15, random),
    threads(470, 800, 8, 14, random, 120, 260),
    threads(446, 560, 6, 9, random, 130, 260),
    threads(352, 330, 5, 8, random, 60, 280),
  ]
  const stalks = [
    stalk(372, 610, -58, 150, 34),
    stalk(356, 600, -82, 118, -26),
    stalk(402, 640, -28, 118, -30),
    stalk(470, 734, -62, 136, 30),
    stalk(500, 764, -44, 104, -34),
    stalk(516, 820, -14, 92, -40),
    stalk(456, 540, -46, 96, -28),
    stalk(358, 318, -34, 84, -36),
    stalk(290, 660, 164, 70, 40),
  ]
  const ferns = [
    fern(120, 1036, -118, 230, -58),
    fern(150, 1036, -96, 270, -34),
    fern(196, 1038, -78, 170, 30),
    fern(500, 1036, -70, 210, 44),
    fern(540, 1036, -52, 250, 52),
    fern(574, 1038, -30, 170, 40),
  ]

  return { climber, low, hanging, grass, burst, edge, neck, creep, stalks, ferns }
}

let drawing: ReturnType<typeof draw> | undefined

interface GuitarProps {
  className: string
  small?: boolean
}

/** An old guitar that nature has taken back. Takes the place of the unicorn in the hidden overgrown theme. */
export default function Guitar({ className, small = false }: GuitarProps) {
  if (small) {
    return (
      <svg className={`guitar ${className}`} viewBox={VIEW_BOX} aria-hidden="true" focusable="false">
        <g transform="rotate(16 330 560)">
          <path className="guitar-wood" fillRule="evenodd" d={`${BODY}M330 580A62 62 0 1 0 330 704A62 62 0 1 0 330 580ZM236 806V842H424V806Z`} />
          <path className="guitar-wood" d="M300 470L304 150L280 40H380L356 150L360 470Z" />
        </g>
      </svg>
    )
  }

  drawing ??= draw()
  const { climber, low, hanging, grass, burst, edge, neck, creep, stalks, ferns } = drawing

  return (
    <svg className={`guitar ${className}`} viewBox={VIEW_BOX} aria-hidden="true" focusable="false">
      <g transform="rotate(7 330 1000)">
        {PEGS.map((y) => (
          <path key={y} className="guitar-wood" d={`M296 ${y - 4}H272A9 9 0 1 0 272 ${y + 6}H300ZM364 ${y - 4}H388A9 9 0 1 1 388 ${y + 6}H360Z`} />
        ))}
        <path className="guitar-wood" d={BODY + HEAD} />
        <path className="guitar-line" d={BINDING} />
        <circle className="guitar-line" cx={HOLE.x} cy={HOLE.y} r="62" />
        <circle className="guitar-line" cx={HOLE.x} cy={HOLE.y} r="54" />
        <circle className="guitar-hole" cx={HOLE.x} cy={HOLE.y} r="47" />
        <path className="guitar-wood" d={NECK} />
        <path className="guitar-line" d={`M306 160L302 592H358L354 160${FRETS.map((y) => `M305 ${y}H355`).join('')}`} />
        <path className="guitar-line" d="M250 812H410V836H250ZM196 880L232 846L226 872L268 850M470 900L446 868L452 892L420 880" />
        <path className="guitar-string" d={STRINGS.filter((_, i) => i !== 1 && i !== 4).map((x) => `M${x} 60L${x} 818`).join('') + LOOSE.join('')} />
        <IvyVine vine={climber} />
        {hanging.map((vine, i) => (
          <g key={i} className="ivy-sway" style={{ transformOrigin: `${vine.leaves[0].x}px ${vine.leaves[0].y}px`, animationDelay: `${i * -1.7}s` }}>
            <IvyVine vine={vine} />
          </g>
        ))}
        {creep.map(({ thick, thin }, i) => (
          <g key={i} className="fungus-threads">
            <path d={thin} />
            <path className="fungus-threads-thick" d={thick} />
          </g>
        ))}
        {stalks.map(({ stem, tip }) => (
          <g key={stem} className="fungus-stalk">
            <path d={stem} />
            <path className="fungus-tip" d={tip} />
          </g>
        ))}
        <Plates plates={[...edge, ...neck, ...burst]} />
      </g>
      {ferns.map((d, i) => (
        <path key={i} className={`fern fern-${i % 2}`} d={d} />
      ))}
      <path className="guitar-wood" d={grass} />
      <IvyVine vine={low} />
    </svg>
  )
}

function Plates({ plates }: { plates: Plate[] }) {
  return plates.map(({ x, y, angle, d, rim, folds, tone }) => (
    <g key={`${x} ${y}`} className={`fungus-plate fungus-tone-${tone}`} transform={`translate(${x} ${y}) rotate(${angle})`}>
      <path d={d} />
      <path className="fungus-rim" d={rim} />
      <path className="fungus-folds" d={folds} />
    </g>
  ))
}
