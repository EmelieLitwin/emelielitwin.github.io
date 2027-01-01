import { useSplash } from '../useSplash'
import { useTimelineRoute } from '../useTimelineRoute'

/** Bats fly out where you click. Also lets a wraith float past the lanterns beside the jobs. */
export default function HalloweenEffects() {
  useSplash('splash-bat')
  useTimelineRoute()
  return null
}
