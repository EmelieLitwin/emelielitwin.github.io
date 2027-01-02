import { useId } from 'react'

interface Look {
  color: string
  shade: string
  /** The pattern, drawn in cream or gold inside the ball */
  pattern: string
  ink: string
}

const LOOKS: Look[] = [
  {
    color: '#e0393f',
    shade: '#8a1524',
    ink: '#fff3d9',
    pattern:
      'M-50-8L-38 6L-26-8L-14 6L-2-8L10 6L22-8L34 6L46-8M-50 12L-38 26L-26 12L-14 26L-2 12L10 26L22 12L34 26L46 12',
  },
  {
    color: '#f6c453',
    shade: '#b4761c',
    ink: '#fffaf0',
    pattern: 'M0-22V22M-22 0H22M-15-15L15 15M15-15L-15 15',
  },
  {
    color: '#8fb9ee',
    shade: '#3a5f9f',
    ink: '#ffffff',
    pattern:
      'M0-28V28M-24-14L24 14M-24 14L24-14M-6-22L0-15L6-22M-6 22L0 15L6 22M-22-6L-14-8L-16-17M22 6L14 8L16 17',
  },
  {
    color: '#2f8068',
    shade: '#123f3a',
    ink: '#f6c453',
    pattern: 'M-50-14Q0 4 50-14M-50 2Q0 20 50 2M-50 18Q0 36 50 18',
  },
  {
    color: '#f3ead9',
    shade: '#b5a8c4',
    ink: '#d8343c',
    pattern: 'M0 16C-26-2-16-22 0-8C16-22 26-2 0 16Z',
  },
  {
    color: '#8c3f8f',
    shade: '#47184f',
    ink: '#f9d98a',
    pattern:
      'M-50 0H50M-36-16h.1M-18-16h.1M0-16h.1M18-16h.1M36-16h.1M-36 16h.1M-18 16h.1M0 16h.1M18 16h.1M36 16h.1',
  },
]

/** A ball for the spruce, 80 wide, with its middle in the origin. Each kind has a pattern of its own. */
export default function Bauble({ kind }: { kind: number }) {
  const id = useId()
  const { color, shade, pattern, ink } = LOOKS[kind % LOOKS.length]
  return (
    <>
      <defs>
        <radialGradient id={`${id}ball`} cx="0.36" cy="0.3" r="0.8">
          <stop stopColor={color} />
          <stop offset="0.45" stopColor={color} />
          <stop offset="1" stopColor={shade} />
        </radialGradient>
        <clipPath id={`${id}edge`}>
          <circle r="40" />
        </clipPath>
      </defs>
      <circle cy="-54" r="6" fill="none" stroke="#f6c453" strokeWidth="3" />
      <path d="M-10-50H10V-36H-10Z" fill="#f6c453" />
      <circle r="40" fill={`url(#${id}ball)`} />
      <path
        d={pattern}
        clipPath={`url(#${id}edge)`}
        fill="none"
        stroke={ink}
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M-27-12Q-22-26-9-30"
        fill="none"
        stroke="#fff"
        strokeOpacity="0.75"
        strokeWidth="5"
        strokeLinecap="round"
      />
    </>
  )
}
