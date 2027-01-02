import { useEffect, useState } from 'react'
import './HudLines.css'

type Point = [x: number, y: number]

interface Line {
  /** Where the line turns, on a screen of 1920 × 1080, from the top of the section. Uneven on purpose. */
  points: Point[]
  /** How it moves, see HudLines.css. */
  motion: 'travel' | 'draw' | 'glide' | 'retreat'
  /** Seconds for a whole turn, and how many of them have passed when the page opens. */
  duration: number
  start: number
}

/** Few and far apart, so that they do not gather in a corner. */
const LINES = {
  hero: [
    // The top, and down between the text and the unicorn
    {
      points: [
        [-20, 215],
        [150, 215],
        [235, 130],
        [640, 130],
        [675, 165],
        [965, 165],
        [965, 610],
        [1010, 655],
        [1010, 800],
      ],
      motion: 'travel',
      duration: 66,
      start: 20,
    },
    // The right side, down past the tail of the unicorn
    {
      points: [
        [1620, -20],
        [1620, 300],
        [1755, 435],
        [1755, 560],
        [1690, 625],
        [1690, 740],
      ],
      motion: 'retreat',
      duration: 90,
      start: 24,
    },
    // The bottom left
    {
      points: [
        [-20, 850],
        [290, 850],
        [395, 955],
        [520, 955],
        [520, 875],
        [730, 875],
        [775, 920],
        [775, 1000],
      ],
      motion: 'draw',
      duration: 110,
      start: 34,
    },
    // The bottom right
    {
      points: [
        [1940, 830],
        [1560, 830],
        [1400, 990],
        [1290, 990],
        [1290, 1040],
      ],
      motion: 'glide',
      duration: 96,
      start: 52,
    },
  ],
  work: [
    {
      points: [
        [1940, 420],
        [1800, 420],
        [1690, 530],
        [1690, 860],
        [1745, 915],
        [1745, 1210],
        [1940, 1210],
      ],
      motion: 'travel',
      duration: 84,
      start: 30,
    },
    {
      points: [
        [-20, 1050],
        [120, 1050],
        [120, 1290],
        [255, 1425],
        [255, 1700],
        [190, 1765],
        [-20, 1765],
      ],
      motion: 'draw',
      duration: 100,
      start: 36,
    },
  ],
  skills: [
    {
      points: [
        [-20, 180],
        [210, 180],
        [285, 105],
        [430, 105],
        [430, 60],
      ],
      motion: 'retreat',
      duration: 80,
      start: 30,
    },
  ],
  education: [
    {
      points: [
        [1940, 75],
        [1720, 75],
        [1610, 185],
        [1400, 185],
        [1400, 130],
      ],
      motion: 'draw',
      duration: 90,
      start: 32,
    },
  ],
  contact: [
    {
      points: [
        [-20, 130],
        [105, 130],
        [105, 330],
        [155, 380],
        [155, 640],
        [-20, 640],
      ],
      motion: 'glide',
      duration: 96,
      start: 40,
    },
    {
      points: [
        [1940, 570],
        [1850, 570],
        [1770, 490],
        [1770, 250],
        [1680, 250],
      ],
      motion: 'retreat',
      duration: 88,
      start: 28,
    },
  ],
} satisfies Record<string, Line[]>

type Section = keyof typeof LINES

/**
 * Scales the drawing to the window. In the hero, which is as high as the window, its middle stays in the
 * middle. The turns land on whole pixels, so that all lines come out equally thick.
 */
function toPaths(section: Section) {
  const { innerWidth, innerHeight } = window
  const scale = Math.max(innerWidth / 1920, innerHeight / 1080)
  const left = (innerWidth - 1920 * scale) / 2
  const top = section === 'hero' ? (innerHeight - 1080 * scale) / 2 : 0
  const toPixel = (value: number) => Math.round(value) + 0.5

  return LINES[section].map(
    ({ points }) =>
      `M${points.map(([x, y]) => `${toPixel(x * scale + left)},${toPixel(y * scale + top)}`).join(' L')}`,
  )
}

/** Faint, slow lines behind a section of the light theme, each with a shape and a way to move of its own. */
export default function HudLines({ section }: { section: Section }) {
  const [paths, setPaths] = useState(() => toPaths(section))

  useEffect(() => {
    const redraw = () => setPaths(toPaths(section))
    window.addEventListener('resize', redraw)
    return () => window.removeEventListener('resize', redraw)
  }, [section])

  return (
    <svg className="hud-lines" aria-hidden="true">
      {LINES[section].map(({ motion, duration, start }, i) => (
        <path
          key={i}
          className={`hud-line hud-${motion}`}
          d={paths[i]}
          pathLength={100}
          style={{ animationDuration: `${duration}s`, animationDelay: `-${start}s` }}
        />
      ))}
    </svg>
  )
}
