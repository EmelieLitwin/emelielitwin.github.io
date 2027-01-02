import { HEART } from './heartShape'

/** The hearts that drift up behind the page: where, how large, how long it takes, and when it started. */
const DRIFTING = [
  { left: 4, size: 46, seconds: 26, start: 4, tilt: -16 },
  { left: 13, size: 22, seconds: 19, start: 12, tilt: 12 },
  { left: 23, size: 34, seconds: 31, start: 21, tilt: 8 },
  { left: 34, size: 18, seconds: 22, start: 7, tilt: -10 },
  { left: 45, size: 28, seconds: 28, start: 16, tilt: 18 },
  { left: 56, size: 20, seconds: 20, start: 2, tilt: -14 },
  { left: 66, size: 40, seconds: 33, start: 26, tilt: 10 },
  { left: 76, size: 24, seconds: 23, start: 10, tilt: -8 },
  { left: 86, size: 52, seconds: 29, start: 18, tilt: 14 },
  { left: 94, size: 20, seconds: 18, start: 6, tilt: -18 },
]

/** Hearts behind the page. */
export default function DriftingHearts() {
  return (
    <div className="drifting-hearts" aria-hidden="true">
      {DRIFTING.map(({ left, size, seconds, start, tilt }) => (
        <svg
          key={left}
          className="drifting-heart"
          viewBox="0 0 48 48"
          style={{
            left: `${left}%`,
            width: size,
            rotate: `${tilt}deg`,
            animationDuration: `${seconds}s`,
            animationDelay: `${-start}s`,
          }}
        >
          <path d={HEART} />
        </svg>
      ))}
    </div>
  )
}
