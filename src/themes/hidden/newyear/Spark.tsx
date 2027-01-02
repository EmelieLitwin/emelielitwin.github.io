const LAYERS = [0, 1, 2]
const EMBERS = Array.from({ length: 14 }, (_, i) => i)

/** The burning end of the sparkler. It follows --route, see useTimelineRoute. */
export default function Spark() {
  return (
    <span className="spark">
      {/* They take turns, so that it never looks the same */}
      {LAYERS.map((i) => (
        <span
          key={i}
          className="spark-rays"
          style={{ rotate: `${i * 37}deg`, animationDelay: `${i * -0.13}s` }}
        />
      ))}
      {EMBERS.map((i) => (
        <span
          key={i}
          className="spark-ember"
          style={{ rotate: `${i * 137}deg`, animationDelay: `${i * -0.23}s` }}
        />
      ))}
    </span>
  )
}
