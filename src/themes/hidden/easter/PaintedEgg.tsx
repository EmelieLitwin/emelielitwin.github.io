import { useId } from 'react'

const TOP = 'C-110-30-70-130 0-130S110-30 107-2'
const ZIGZAG = 'L80 22L54-6L27 22L0-6L-27 22L-54-6L-80 22L-107-2'

/** The egg is 220 wide and 280 high, with the crack in the middle */
const SHAPES = {
  top: `M-107-2${TOP}${ZIGZAG}Z`,
  bottom: `M107-2${ZIGZAG}C-110 15-110 28-110 40C-110 110-60 150 0 150S110 110 110 40C110 28 110 15 107-2Z`,
}

const waves = (y: number) => `M-120 ${y}${Array.from({ length: 6 }, () => 'q10-18 20 0t20 0').join('')}`
const zigzag = (y: number) => `M-120 ${y}${Array.from({ length: 6 }, () => 'l20-20l20 20').join('')}`
const dots = (y: number) =>
  Array.from({ length: 7 }, (_, i) => <circle key={`${y} ${i}`} cx={i * 34 - 102} cy={y} r="8" />)

const PATTERNS = [
  {
    shell: '#ff9cc4',
    paint: (
      <>
        <path d="M-120-62H120V-34H-120ZM-120 62H120V92H-120Z" fill="#ffe066" />
        <g fill="#fff">
          {dots(-84)}
          {dots(114)}
        </g>
        <path d={`${waves(-48)}${waves(77)}`} className="paint" stroke="#ff7a59" />
      </>
    ),
  },
  {
    shell: '#b9a2ff',
    paint: (
      <>
        <path d={`${zigzag(-36)}${zigzag(74)}`} className="paint" stroke="#fff" />
        <path d={`${zigzag(-60)}${zigzag(98)}`} className="paint" stroke="#ffe066" />
        <g fill="#ff8fbd">
          {dots(-94)}
          {dots(122)}
        </g>
      </>
    ),
  },
  {
    shell: '#86d9ee',
    paint: (
      <>
        <path d="M-120-66H120V-36H-120ZM-120 58H120V96H-120Z" fill="#fff" />
        <g fill="#ff8fbd">
          {dots(-51)}
          {dots(77)}
        </g>
        <path d={`${waves(-84)}${waves(116)}`} className="paint" stroke="#ffe066" />
      </>
    ),
  },
]

export const PATTERN_COUNT = PATTERNS.length

/** Half an egg shell, painted for Easter. */
export default function PaintedEgg({ half, pattern }: { half: keyof typeof SHAPES; pattern: number }) {
  const clip = useId()
  const { shell, paint } = PATTERNS[pattern]
  const shape = SHAPES[half]

  return (
    <>
      <clipPath id={clip}>
        <path d={shape} />
      </clipPath>
      <path d={shape} fill={shell} />
      <g clipPath={`url(#${clip})`}>
        {paint}
        <path d="M70-120Q120-20 96 70Q80 130 10 156H140V-120Z" fill="#4a1f5c" opacity="0.07" />
      </g>
      {half === 'top' && <path d="M-74-40Q-64-82-36-102" className="egg-shine" />}
      {half === 'bottom' && (
        <path d="M-80 22L-74 34L-80 46M27 22L21 38L30 50M24 44L16 54M80 22L86 32" className="crack" />
      )}
    </>
  )
}
