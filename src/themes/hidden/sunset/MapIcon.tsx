import { FOLDED_ICONS } from '../../../components/pictures/icons'
import { JOBS } from '../../../components/sections/jobs'

/** Marks a job like a place on the map in the game. The first job comes first here. */
export default function MapIcon({ index }: { index: number }) {
  const { icon } = JOBS[JOBS.length - 1 - index]
  return (
    <svg className="timeline-icon map-icon" viewBox="0 0 24 24">
      {FOLDED_ICONS[icon].map((points) => (
        <polygon key={points} points={points} />
      ))}
    </svg>
  )
}
