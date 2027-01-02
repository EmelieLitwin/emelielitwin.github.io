import { useSplash } from '../useSplash'
import { useTimelineRoute } from '../../../hooks/useTimelineRoute'

/** Confetti from where you click. Also burns down the sparkler beside the jobs. */
export default function NewYearEffects() {
  useSplash('splash-confetti')
  useTimelineRoute()
  return null
}
