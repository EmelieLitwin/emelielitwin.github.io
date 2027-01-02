import { useTimelineRoute } from '../../../hooks/useTimelineRoute'
import StarField from './StarField'

/** The stars. Also starts the rocket that travels along the jobs. */
export default function SpaceEffects() {
  useTimelineRoute()
  return <StarField />
}
