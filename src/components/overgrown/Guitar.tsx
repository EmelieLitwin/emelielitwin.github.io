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

interface Mushroom {
  x: number
  y: number
  size: number
  lean: number
}

/** Growing out of the cracks in the wood, and in the grass. */
const MUSHROOMS: Mushroom[] = [
  { x: 446, y: 742, size: 1, lean: 50 },
  { x: 474, y: 766, size: 0.72, lean: 66 },
  { x: 418, y: 728, size: 0.62, lean: 22 },
  { x: 346, y: 640, size: 0.85, lean: 14 },
  { x: 320, y: 652, size: 0.6, lean: -20 },
  { x: 556, y: 1016, size: 1.15, lean: 8 },
  { x: 592, y: 1022, size: 0.75, lean: 20 },
  { x: 86, y: 1020, size: 0.9, lean: -12 },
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

  return { climber, low, hanging, grass }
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
  const { climber, low, hanging, grass } = drawing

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
        {MUSHROOMS.slice(0, 5).map((mushroom) => (
          <MushroomShape key={mushroom.x} {...mushroom} />
        ))}
      </g>
      <path className="guitar-wood" d={grass} />
      <IvyVine vine={low} />
      {MUSHROOMS.slice(5).map((mushroom) => (
        <MushroomShape key={mushroom.x} {...mushroom} />
      ))}
    </svg>
  )
}

function MushroomShape({ x, y, size, lean }: Mushroom) {
  return (
    <g className="mushroom" transform={`translate(${x} ${y}) rotate(${lean}) scale(${size})`}>
      <path className="mushroom-stem" d="M-8 6C-5 -14 -7 -34 -5 -50H7C6 -34 6 -14 10 6Z" />
      <path className="mushroom-cap" d="M-34 -46C-30 -76 -14 -88 2 -88C20 -88 34 -72 37 -46C16 -38 -14 -38 -34 -46Z" />
      <path className="mushroom-lines" d="M-24 -44L-6 -52M-12 -42L-2 -52M2 -41V-52M14 -42L6 -52M26 -44L10 -52" />
    </g>
  )
}
