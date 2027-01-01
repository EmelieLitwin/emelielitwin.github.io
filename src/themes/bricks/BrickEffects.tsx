import { useSplash } from '../useSplash'
import { useTimelineRoute } from '../useTimelineRoute'

/** Small bricks fly out where you click. Also builds the tower beside the jobs, see bricks.css. */
export default function BrickEffects() {
  useSplash('splash-brick')
  useTimelineRoute()
  return null
}
