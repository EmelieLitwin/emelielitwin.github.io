import { useSplash } from '../useSplash'
import { useTimelineRoute } from '../useTimelineRoute'

/** Bats and candy fly out where you click. Also lets a ghost float past the lanterns beside the jobs. */
export default function HalloweenEffects() {
  useSplash('splash-treat')
  useTimelineRoute()
  return null
}
