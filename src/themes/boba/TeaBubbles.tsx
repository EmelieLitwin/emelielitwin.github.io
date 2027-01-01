import { useSplash } from '../useSplash'

/** Bubbles that rise through the drink behind the page: where, how large, how long it takes, when it started. */
const BUBBLES = [
  { left: 5, size: 34, seconds: 24, start: 3 },
  { left: 15, size: 16, seconds: 17, start: 11 },
  { left: 27, size: 24, seconds: 28, start: 20 },
  { left: 39, size: 12, seconds: 19, start: 6 },
  { left: 52, size: 20, seconds: 23, start: 15 },
  { left: 64, size: 14, seconds: 16, start: 2 },
  { left: 74, size: 30, seconds: 30, start: 24 },
  { left: 85, size: 18, seconds: 20, start: 9 },
  { left: 95, size: 38, seconds: 27, start: 17 },
]

/** Bubbles behind the page, and pearls where you click. */
export default function TeaBubbles() {
  useSplash('splash-pearl')

  return (
    <div className="tea-bubbles" aria-hidden="true">
      {BUBBLES.map(({ left, size, seconds, start }) => (
        <span
          key={left}
          className="tea-bubble"
          style={{
            left: `${left}%`,
            width: size,
            height: size,
            animationDuration: `${seconds}s`,
            animationDelay: `${-start}s`,
          }}
        />
      ))}
    </div>
  )
}
