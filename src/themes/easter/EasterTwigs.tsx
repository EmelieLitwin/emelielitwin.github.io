import { TWIGS } from './twigs'

/** Eggs that hang in strings, with where the string is tied and which way the egg is painted */
const EGGS = [
  { x: -292, y: -330, isYellow: false },
  { x: -196, y: -440, isYellow: true },
  { x: -150, y: -268, isYellow: true },
  { x: -62, y: -520, isYellow: false },
  { x: 8, y: -360, isYellow: false },
  { x: 84, y: -500, isYellow: true },
  { x: 168, y: -290, isYellow: false },
  { x: 214, y: -430, isYellow: true },
  { x: 300, y: -310, isYellow: true },
]

/** An egg with marbled paint */
function MarbledEgg({ isYellow }: { isYellow: boolean }) {
  return (
    <>
      <path
        d="M0-34C20-34 33-8 33 12S18 46 0 46S-33 32-33 12S-20-34 0-34Z"
        fill={isYellow ? '#ffd23f' : '#ffc4dc'}
      />
      <path
        d="M-27-2Q-12-16 2-8T27-8Q31 2 32 8Q16 0 4 8T-32 8ZM-31 22Q-14 14 0 24T28 26Q20 40 8 45Q0 34-12 34T-31 22Z"
        fill={isYellow ? '#ffc4dc' : '#ffd23f'}
      />
      <path d="M-14-24Q-2-30 10-22Q2-16-14-24Z" fill="#fff" />
    </>
  )
}

interface EasterTwigsProps {
  x: number
  y: number
  size: number
}

/** Birch twigs in a vase, with painted eggs, which Swedes bring inside before Easter. */
export default function EasterTwigs({ x, y, size }: EasterTwigsProps) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      <path
        d="M-30-150L34-8M-14-150L-44-14M4-150L4-6M20-150L-20-4M34-150L50-20M-40-150L14-10"
        className="twig"
      />
      <path d={TWIGS.shoot} className="twig twig-shoot" />
      <path d={TWIGS.branch} className="twig twig-branch" />
      <path d={TWIGS.stem} className="twig" />
      <path d={TWIGS.buds} className="twig-buds" />

      {/* A glass vase with water */}
      <path d="M-82-92H82V-8Q82 12 62 12H-62Q-82 12-82-8Z" fill="#8fd3e8" opacity="0.55" />
      <path
        d="M-58-168H58Q50-152 52-140Q82-126 82-98V-8Q82 12 62 12H-62Q-82 12-82-8V-98Q-82-126-52-140Q-50-152-58-168Z"
        fill="#fff"
        opacity="0.45"
      />
      <path d="M-64-92V-14" stroke="#fff" strokeWidth="9" strokeLinecap="round" opacity="0.8" />

      {EGGS.map(({ x: eggX, y: eggY, isYellow }) => (
        <g key={eggX} transform={`translate(${eggX} ${eggY})`}>
          <path d="M0 0L-4 46M0 0L4 46" className="twig-string" />
          <g transform="translate(0 78)">
            <MarbledEgg isYellow={isYellow} />
          </g>
        </g>
      ))}
    </g>
  )
}
