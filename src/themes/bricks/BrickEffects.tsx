import { useSplash } from '../useSplash'
import { useTimelineRoute } from '../useTimelineRoute'

/** Small bricks fly out where you click. Also drives the train beside the jobs. */
export default function BrickEffects() {
  useSplash('splash-brick')
  useTimelineRoute()
  return null
}
