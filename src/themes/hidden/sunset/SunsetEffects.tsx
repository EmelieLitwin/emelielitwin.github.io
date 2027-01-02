import { useTimelineRoute } from '../../../hooks/useTimelineRoute'
import SunsetHud from './SunsetHud'

/** The map and the stars in the corners. Also starts the arrow that drives along the jobs. */
export default function SunsetEffects() {
  useTimelineRoute()
  return <SunsetHud />
}
