import { useSplash } from '../useSplash'
import { useTimelineRoute } from '../../../hooks/useTimelineRoute'

/** Petals fly out where you click. Also lets the bumblebee fly past the jobs. */
export default function MidsummerEffects() {
  useSplash('splash-petal')
  useTimelineRoute()
  return null
}
