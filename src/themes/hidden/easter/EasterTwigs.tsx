import { TWIGS } from './twigs'

/** Where the strings of the eggs are tied */
const EGGS = [
  [-286, -320],
  [-186, -424],
  [-120, -262],
  [-44, -500],
  [14, -330],
  [96, -470],
  [150, -276],
  [222, -400],
  [290, -290],
]

/** The color of an egg, and of the paint on it */
const EGG_COLORS = [
  ['#ffd23f', '#ff8fbd'],
  ['#35bfe8', '#fff'],
  ['#ff5fa2', '#ffe066'],
  ['#b08cf5', '#fff'],
  ['#ff9a3d', '#ffe9a8'],
  ['#7ccf3a', '#fff'],
  ['#ffb3d1', '#b08cf5'],
]

const PAINT = [
  // Marbled
  <path d="M-27-2Q-12-16 2-8T27-8Q31 2 32 8Q16 0 4 8T-32 8ZM-31 22Q-14 14 0 24T28 26Q20 40 8 45Q0 34-12 34T-31 22Z" />,
  // Dots
  <path
    d="M-15-8h.1M0-15h.1M15-8h.1M-21 10h.1M-7 8h.1M7 8h.1M21 10h.1M-14 27h.1M0 25h.1M14 27h.1"
    className="egg-lines egg-dots"
  />,
  // Zigzag
  <path
    d="M-29 2L-19-8L-9 2L0-8L9 2L19-8L29 2M-31 20L-20 10L-10 20L0 10L10 20L20 10L31 20"
    className="egg-lines"
  />,
]

const PLUME =
  'M3 -10Q-2 -10 -7 -12Q-11 -18 -12 -26Q-8 -24 -6 -21Q-10 -28 -10 -35Q-7 -34 -5 -31Q-9 -37 -10 -45Q-6 -43 -4 -40Q-7 -47 -7 -54Q-4 -52 -2 -49Q-5 -56 -5 -63Q-2 -62 -1 -59Q-4 -65 -4 -73Q-1 -71 0 -68Q-4 -74 -4 -82Q-1 -80 1 -77Q-2 -84 -3 -91Q0 -90 2 -87Q-1 -93 -1 -101Q1 -102 2 -102Q6 -102 9 -101Q10 -94 9 -87Q11 -90 14 -91Q15 -84 13 -77Q16 -80 19 -82Q19 -75 16 -68Q18 -71 21 -73Q21 -65 19 -59Q20 -62 23 -63Q23 -56 20 -49Q22 -52 25 -54Q24 -46 20 -40Q22 -43 26 -45Q24 -37 19 -31Q22 -34 25 -35Q23 -27 17 -21Q19 -24 22 -26Q19 -18 14 -12Z'

const FEATHER_COLORS = ['#ff3d9a', '#ffd23f', '#35bfe8', '#7ccf3a', '#ffffff', '#b08cf5', '#ffa3cf']

/** Where the feathers are tied, and which way they point, in degrees */
const FEATHERS = [
  [-250, -262, -96],
  [-236, -380, -46],
  [-150, -490, -30],
  [-90, -400, -62],
  [-8, -560, 14],
  [52, -420, 38],
  [66, -560, -24],
  [156, -490, 36],
  [176, -350, 70],
  [272, -360, 48],
  [214, -226, 112],
  [-60, -300, -140],
  [70, -262, 158],
]

function Feather({ color }: { color: string }) {
  return (
    <>
      <path d={PLUME} fill={color} />
      <path d="M0 4Q12-40 5-92" className="feather-quill" />
    </>
  )
}

function PaintedEgg({ index }: { index: number }) {
  const [shell, paint] = EGG_COLORS[index % EGG_COLORS.length]
  return (
    <>
      <path d="M0-34C20-34 33-8 33 12S18 46 0 46S-33 32-33 12S-20-34 0-34Z" fill={shell} />
      <g fill={paint} stroke={paint} strokeWidth="0">
        {PAINT[index % PAINT.length]}
      </g>
    </>
  )
}

interface EasterTwigsProps {
  x: number
  y: number
  size: number
  /** Another number gives other colors in other places */
  variant: number
}

/** Birch twigs in a vase, with feathers and painted eggs, which Swedes bring inside before Easter. */
export default function EasterTwigs({ x, y, size, variant }: EasterTwigsProps) {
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

      {FEATHERS.map(([featherX, featherY, angle], i) => (
        <g key={featherX} transform={`translate(${featherX} ${featherY}) rotate(${angle}) scale(1.9 1.4)`}>
          <Feather color={FEATHER_COLORS[(i * 3 + variant) % FEATHER_COLORS.length]} />
        </g>
      ))}
      {EGGS.map(([eggX, eggY], i) => (
        <g key={eggX} transform={`translate(${eggX} ${eggY})`}>
          <path d="M0 0L-4 46M0 0L4 46" className="twig-string" />
          <g transform="translate(0 78)">
            <PaintedEgg index={i + variant * 2} />
          </g>
        </g>
      ))}
    </g>
  )
}
