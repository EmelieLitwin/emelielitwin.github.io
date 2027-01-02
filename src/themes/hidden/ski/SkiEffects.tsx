import type { CSSProperties } from 'react'
import { useSplash } from '../useSplash'
import { useTimelineRoute } from '../../../hooks/useTimelineRoute'

const COUNT = 34

/** Spread out, so that no two flakes fall alike. */
const FLAKES = Array.from({ length: COUNT }, (_, i) => {
  const size = 5 + ((i * 7) % 5) * 2
  const seconds = 12 + ((i * 11) % 9) * 1.6
  return {
    left: `${((i * 37) % 100) + 0.5}%`,
    width: size,
    height: size,
    '--drift': `${((i * 13) % 7) * 14 - 42}px`,
    animationDuration: `${seconds}s`,
    animationDelay: `${-((i * 17) % 23)}s`,
  } as CSSProperties
})

/** Snow falls behind the page, and flies up where you click. Also starts the skier beside the jobs. */
export default function SkiEffects() {
  useSplash('splash-snow')
  useTimelineRoute()

  return (
    <div className="snowfall" aria-hidden="true">
      {FLAKES.map((style, i) => (
        <i key={i} className="flake" style={style} />
      ))}
    </div>
  )
}
