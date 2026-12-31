import { growVine, hangingVine, randomFrom } from './ivy'
import IvyVine from './IvyVine'

function draw() {
  const random = randomFrom(11)

  // Winds up around the post, from the grass to the roof
  const climber = growVine(
    Array.from({ length: 40 }, (_, i): [number, number] => [
      330 + Math.sin(i / 2.7) * (20 + i * 0.35),
      1010 - i * 14.2,
    ]),
    1.15,
    random,
  )
  const roof = growVine(
    Array.from({ length: 13 }, (_, i): [number, number] => [150 + i * 26, 172 - Math.sin((i / 12) * Math.PI) * 74 + Math.sin(i * 1.4) * 9]),
    1.35,
    random,
  )
  const hanging = [
    hangingVine(142, 176, 330, 1.1, random),
    hangingVine(176, 184, 120, 0.9, random),
    hangingVine(506, 182, 170, 1, random),
    hangingVine(526, 176, 440, 1.1, random),
  ]

  const grass = Array.from({ length: 46 }, (_, i) => {
    const x = 60 + i * 12
    const height = 40 + random() * 120 * Math.sin((i / 45) * Math.PI)
    const tip = x + (random() - 0.5) * 80
    return `M${x - 5} 1040Q${Math.round((x + tip) / 2 - 6)} ${Math.round(1040 - height * 0.6)} ${Math.round(tip)} ${Math.round(1040 - height)}Q${Math.round((x + tip) / 2 + 5)} ${Math.round(1040 - height * 0.5)} ${x + 5} 1040Z`
  }).join('')
  return { climber, roof, hanging, grass }
}

let drawing: ReturnType<typeof draw> | undefined

const FLOWERS = [
  { x: 176, y: 838, lean: -34, size: 1 },
  { x: 236, y: 900, lean: -14, size: 0.75 },
  { x: 446, y: 812, lean: 26, size: 1.1 },
  { x: 508, y: 896, lean: 40, size: 0.8 },
]
const PETALS = [0, 45, 90, 135, 180, 225, 270, 315]

/** The iron parts: finial, roof, frame, collar and post. */
const IRON = [
  'M330 6C338 22 344 28 344 38A14 14 0 1 1 316 38C316 28 322 22 330 6ZM318 56H342V74H318Z',
  'M330 66C352 92 420 118 520 164C532 170 530 186 518 186H142C130 186 128 170 140 164C240 118 308 92 330 66Z',
  'M156 192H504L494 210H166Z',
  'M168 208H188L254 478H238ZM472 208H492L422 478H406ZM322 208H338V478H322Z',
  'M184 300H476L474 311H187Z',
  'M226 474H434L424 498H236ZM250 498H410C396 528 368 536 356 560H304C292 536 264 528 250 498ZM296 560H364V576H296Z',
  'M312 576H348L356 1040H304ZM300 742H360V758H300ZM296 940H364L372 1040H288Z',
].join('')

const GLASS = 'M176 208H484L416 478H244Z'
const CRACK = 'M484 208L404 208L420 246L398 268L430 292L416 330L452 332Z'

const SMALL =
  'M330 40L352 120C420 150 500 190 560 240V280H100V240C160 190 240 150 308 120ZM130 310H530L450 760H210ZM190 360L256 710H300V360ZM360 360V710H404L470 360ZM190 790H470V850H400V1000H260V850H190Z'

interface LanternProps {
  className: string
  small?: boolean
}

/** An overgrown street lantern. Takes the place of the unicorn in the hidden overgrown theme. */
export default function Lantern({ className, small = false }: LanternProps) {
  if (small) {
    return (
      <svg className={`lantern ${className}`} viewBox="0 0 660 1040" aria-hidden="true" focusable="false">
        <path className="lantern-iron" fillRule="evenodd" d={SMALL} />
      </svg>
    )
  }

  drawing ??= draw()
  const { climber, roof, hanging, grass } = drawing

  return (
    <svg className={`lantern ${className}`} viewBox="0 0 660 1040" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="lantern-glow">
          <stop offset="0" stopColor="#ffd77a" stopOpacity="0.95" />
          <stop offset="0.35" stopColor="#ffc65a" stopOpacity="0.4" />
          <stop offset="1" stopColor="#ffc65a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle className="lantern-light" cx="330" cy="350" r="420" fill="url(#lantern-glow)" />
      <path className="lantern-glass" d={GLASS} />
      <path className="lantern-broken" d={CRACK} />
      <path className="lantern-flame" d="M330 340C352 376 362 396 362 420A32 32 0 0 1 298 420C298 396 308 376 330 340Z" />
      <path className="lantern-iron" d={IRON} />
      <IvyVine vine={climber} />
      <IvyVine vine={roof} />
      {hanging.map((vine, i) => (
        <g key={i} className="ivy-sway" style={{ transformOrigin: vine.stem.slice(1, vine.stem.indexOf('L')).split(' ').join('px ') + 'px', animationDelay: `${i * -1.7}s` }}>
          <IvyVine vine={vine} />
        </g>
      ))}
      {FLOWERS.map(({ x, y, lean, size }, i) => (
        <g key={i} className="lantern-flower">
          <path className="ivy-stem" d={`M${x - lean} 1036Q${x - lean} ${y + 90} ${x} ${y}`} />
          <g transform={`translate(${x} ${y}) scale(${size})`}>
            {PETALS.map((angle) => (
              <ellipse key={angle} cx="0" cy="-22" rx="9" ry="19" transform={`rotate(${angle})`} />
            ))}
            <circle r="11" className="lantern-flower-eye" />
          </g>
        </g>
      ))}
      <path className="lantern-iron" d={grass} />
    </svg>
  )
}
