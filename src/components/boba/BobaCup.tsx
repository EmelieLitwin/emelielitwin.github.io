import { useId } from 'react'
import { UNICORN_PARTS } from '../ui/unicornShape'

const PEARL = 21

/** Rows of pearls at the bottom of the cup, fewer and lower the further up they are. */
const ROWS = [
  { y: 832, from: 212, count: 5 },
  { y: 795, from: 205, count: 5 },
  { y: 759, from: 224, count: 4 },
  { y: 724, from: 268, count: 2 },
]
const PEARLS = ROWS.flatMap(({ y, from, count }) =>
  Array.from({ length: count }, (_, i) => ({ x: from + i * 44, y: y + (i % 2 ? 5 : 0) })),
)

const CUP = 'M130 262H470L417 842Q414 868 388 868H212Q186 868 183 842Z'
const STRAW = 'M312 640L384 24L428 30L352 640Z'

/** A cup of bubble tea with the unicorn as its logo. Pearls travel up the straw. */
export default function BobaCup({ className }: { className: string }) {
  const unique = useId()
  const id = (name: string) => unique + name
  const fill = (name: string) => `url(#${id(name)})`

  const pearl = (
    <>
      <circle r={PEARL} fill={fill('pearl')} />
      <circle cx="-7" cy="-8" r="4.5" fill="#fff" opacity="0.65" />
    </>
  )

  return (
    <svg className={className} viewBox="90 0 420 890" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={id('tea')} x2="0" y2="1">
          <stop offset="0" style={{ stopColor: 'var(--foam)' }} />
          <stop offset="0.22" style={{ stopColor: 'var(--drink-1)' }} />
          <stop offset="0.6" style={{ stopColor: 'var(--drink-3)' }} />
          <stop offset="1" style={{ stopColor: 'var(--drink-4)' }} />
        </linearGradient>
        <radialGradient id={id('pearl')} cx="0.35" cy="0.3" r="0.85">
          <stop offset="0" stopColor="#75657d" />
          <stop offset="0.5" stopColor="#2f2536" />
          <stop offset="1" stopColor="#140e18" />
        </radialGradient>
        <linearGradient id={id('straw')}>
          <stop offset="0" style={{ stopColor: 'var(--straw-dark)' }} />
          <stop offset="0.35" style={{ stopColor: 'var(--straw-light)' }} />
          <stop offset="1" style={{ stopColor: 'var(--straw)' }} />
        </linearGradient>
        <clipPath id={id('inside')}>
          <path d={CUP} />
        </clipPath>
        <clipPath id={id('in-straw')}>
          <path d={STRAW} />
        </clipPath>
      </defs>

      <path d={STRAW} fill={fill('straw')} />
      <g clipPath={fill('in-straw')}>
        {[0, 1, 2].map((i) => (
          <g key={i} className="straw-pearl" style={{ animationDelay: `${i * -1.6}s` }}>
            <g transform="scale(0.8)">{pearl}</g>
          </g>
        ))}
      </g>

      <path d="M148 232C150 120 450 120 452 232Z" fill="#fff" opacity="0.38" />
      <path d="M176 214C186 168 232 150 262 147" className="cup-shine" />

      <path d={CUP} style={{ fill: 'var(--foam)' }} opacity="0.75" />
      <g clipPath={fill('inside')}>
        <path d="M100 330C160 306 214 346 276 328S410 306 500 332V880H100Z" fill={fill('tea')} />
        {/* Syrup running down the walls */}
        <path
          d="M128 300C176 372 138 430 184 512C206 560 168 600 190 690L150 700L120 300ZM474 300C420 360 462 440 420 500C396 548 436 610 410 672L450 690L484 300ZM232 330C262 396 226 440 250 506C228 470 214 396 218 330Z"
          style={{ fill: 'var(--syrup-2)' }}
          opacity="0.5"
        />
        {PEARLS.map(({ x, y }, i) => (
          <g key={i} transform={`translate(${x} ${y})`}>
            <g className="cup-pearl" style={{ animationDelay: `${(i * -0.7) % 5}s` }}>
              {pearl}
            </g>
          </g>
        ))}
      </g>

      <circle cx="300" cy="520" r="104" style={{ fill: 'var(--foam)' }} />
      <g transform="translate(206 432) scale(0.19)">
        {UNICORN_PARTS.map(({ points, color }) => (
          <polygon key={points} points={points} className={`logo-part-${color}`} />
        ))}
      </g>

      <path d="M158 318L196 760" className="cup-shine" />
      <rect x="112" y="226" width="376" height="42" rx="21" style={{ fill: 'var(--foam)' }} />
      <rect x="112" y="250" width="376" height="18" rx="9" style={{ fill: 'var(--drink-2)' }} />
    </svg>
  )
}
