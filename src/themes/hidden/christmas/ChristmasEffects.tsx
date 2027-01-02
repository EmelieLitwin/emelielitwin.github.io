import { useTimelineRoute } from '../../../hooks/useTimelineRoute'

/** Snow behind the whole page. Also turns on the lights beside the jobs. */
export default function ChristmasEffects() {
  useTimelineRoute()
  return <div className="snowfall is-background" aria-hidden="true" />
}
