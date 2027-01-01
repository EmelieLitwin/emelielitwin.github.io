import { useEffect } from 'react'
import { prefersReducedMotion } from '../../hooks/useReducedMotion'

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

const SPLASH = 6

/** Pearls jump out from where you click and fall down again. */
function usePearlSplash() {
  useEffect(() => {
    const onClick = ({ clientX, clientY, detail }: MouseEvent) => {
      // detail is 0 when a key or a screen reader did the click
      if (!detail || prefersReducedMotion()) return
      // Inside an open dialog, which is on top of everything else
      const parent = document.querySelector('dialog[open]') ?? document.body
      for (let i = 0; i < SPLASH; i++) {
        const pearl = document.createElement('span')
        pearl.className = 'splash-pearl'
        pearl.setAttribute('aria-hidden', 'true')
        pearl.style.left = `${clientX}px`
        pearl.style.top = `${clientY}px`
        parent.append(pearl)
        const x = (i - (SPLASH - 1) / 2) * 26 + Math.random() * 16
        const up = -50 - Math.random() * 60
        pearl
          .animate(
            [
              { translate: '0 0', easing: 'ease-out' },
              { translate: `${x * 0.5}px ${up}px`, easing: 'ease-in', opacity: 1 },
              { translate: `${x}px 160px`, opacity: 0 },
            ],
            900,
          )
          .finished.finally(() => pearl.remove())
      }
    }
    window.addEventListener('click', onClick)
    return () => window.removeEventListener('click', onClick)
  }, [])
}

/** Bubbles behind the page, and pearls where you click. */
export default function TeaBubbles() {
  usePearlSplash()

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
