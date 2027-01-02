import { useSplash } from '../useSplash'
import { useTimelineRoute } from '../../../hooks/useTimelineRoute'

/** Small bricks fly out where you click. Also drives the train beside the jobs. */
export default function BrickEffects() {
  useSplash('splash-brick')
  useTimelineRoute()
  return null
}
