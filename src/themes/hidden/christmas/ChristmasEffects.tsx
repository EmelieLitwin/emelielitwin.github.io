import { useSplash } from '../useSplash'
import { useTimelineRoute } from '../../../hooks/useTimelineRoute'

/** Snow behind the whole page, and flakes from where you click. Also turns on the lights beside the jobs. */
export default function ChristmasEffects() {
  useSplash('splash-flake')
  useTimelineRoute()
  return <div className="snowfall is-background" aria-hidden="true" />
}
