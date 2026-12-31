/** Where the fireflies are in the hero, in percent, and how large. The first ones are close enough to see. */
const FIREFLIES = [
  { x: 60, y: 34, size: 46, turn: -18 },
  { x: 90, y: 58, size: 38, turn: 24 },
  { x: 72, y: 16, size: 28, turn: 12 },
  { x: 54, y: 62, size: 8 },
  { x: 83, y: 30, size: 9 },
  { x: 94, y: 36, size: 7 },
  { x: 64, y: 72, size: 10 },
  { x: 86, y: 78, size: 8 },
  { x: 45, y: 24, size: 6 },
  { x: 6, y: 93, size: 7 },
  { x: 36, y: 91, size: 9 },
  { x: 47, y: 46, size: 6 },
]

/** A real little beetle in flight, seen from the side, with a glowing tail. */
function Beetle() {
  return (
    <svg viewBox="0 0 60 44">
      <path className="firefly-wing" d="M34 19C32 6 22 -2 12 0C13 11 22 19 34 22Z" />
      <path className="firefly-tail" d="M20 21C12 21 5 25 2 31C8 36 16 35 23 31Z" />
      <path d="M20 21C28 16 38 16 44 19V27C38 31 30 32 23 31Z" />
      <path d="M40 18C36 6 29 -2 22 -5C22 6 28 15 38 21Z" />
      <path className="firefly-shield" d="M42 17C48 15 53 18 54 23C51 28 46 29 42 28Z" />
      <path className="firefly-lines" d="M53 20C56 15 58 13 62 12M54 22C58 19 61 19 64 20M29 31L26 37L29 41M36 30L35 37L39 40M42 28L44 34L48 36" />
    </svg>
  )
}

export default function Fireflies() {
  return (
    <div className="fireflies">
      {FIREFLIES.map(({ x, y, size, turn }, i) => (
        <span
          key={i}
          className={turn === undefined ? 'firefly' : 'firefly firefly-near'}
          style={{ position: 'absolute', left: `${x}%`, top: `${y}%`, width: size, height: size, animationDelay: `${i * -2.3}s`, animationDuration: `${11 + (i % 4) * 3}s` }}
        >
          <span className="firefly-glow" style={{ animationDelay: `${i * -0.9}s` }} />
          {turn !== undefined && (
            <span className="firefly-body" style={{ transform: `rotate(${turn}deg)` }}>
              <Beetle />
            </span>
          )}
        </span>
      ))}
    </div>
  )
}
