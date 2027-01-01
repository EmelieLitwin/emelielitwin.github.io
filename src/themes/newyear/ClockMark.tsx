import Firework from './Firework'
import Spark from './Spark'

const HOURS = Array.from({ length: 12 }, (_, i) => i * 30)

/**
 * Marks a job with a clock. The first one shows five to twelve, and then it is a minute later for each
 * job. The first one also brings the spark that burns down the sparkler.
 */
export default function ClockMark({ index }: { index: number }) {
  const minutes = Math.min(55 + index, 60)
  return (
    <>
      <svg className="clock-mark" viewBox="-50 -50 100 100" focusable="false">
        <g className="clock-firework">
          <Firework rays={20} radius={78} colors={['#f2cf82', '#ff8fb1']} />
        </g>
        <circle className="clock-face" r="40" />
        {HOURS.map((angle) => (
          <path
            key={angle}
            className="clock-line"
            d={angle % 90 ? 'M0-32V-29' : 'M0-32V-25'}
            transform={`rotate(${angle})`}
            strokeWidth="3.5"
          />
        ))}
        <path
          className="clock-line"
          d="M0 4V-16"
          transform={`rotate(${330 + minutes / 2})`}
          strokeWidth="5.5"
        />
        <path className="clock-line" d="M0 6V-25" transform={`rotate(${minutes * 6})`} strokeWidth="3.5" />
        <circle className="clock-middle" r="4" />
      </svg>
      {index === 0 && <Spark />}
    </>
  )
}
