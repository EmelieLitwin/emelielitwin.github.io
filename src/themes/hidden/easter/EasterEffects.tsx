import { useSplash } from '../useSplash'
import { useTimelineRoute } from '../../../hooks/useTimelineRoute'

/** Feathers fly out where you click. Also makes the hare jump past the jobs. */
export default function EasterEffects() {
  useSplash('splash-feather')
  useTimelineRoute()
  return null
}
