import { useSplash } from '../useSplash'
import { useTimelineRoute } from '../../../hooks/useTimelineRoute'
import Bats from './Bats'

/**
 * Bats behind everything on the page, and more of them from where you click. Also lets a bat fly past
 * the jobs, and light the lanterns there.
 */
export default function HalloweenEffects() {
  useSplash('splash-bat')
  useTimelineRoute()
  return <Bats count={5} seed={150} isBackground />
}
