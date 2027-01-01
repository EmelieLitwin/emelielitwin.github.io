import { useEffect } from 'react'
import '@fontsource-variable/dynapuff'
import '@fontsource-variable/outfit'
import { useFavicon } from '../../hooks/useFavicon'
import { prefersReducedMotion } from '../../hooks/useReducedMotion'
import { useTranslation } from '../../hooks/useTranslation'
import { HEART } from './heartShape'
import '../../styles/theme-variants/flat.css'
import './valentine.css'

const ICON = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><path d="${HEART}" fill="#e3175f"/></svg>`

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

const BURST = 7

/** A few hearts fly out from where you click. */
function useHeartBurst() {
  useEffect(() => {
    const onClick = ({ clientX, clientY, detail }: MouseEvent) => {
      // detail is 0 when a key or a screen reader did the click
      if (!detail || prefersReducedMotion()) return
      for (let i = 0; i < BURST; i++) {
        const heart = document.createElement('span')
        heart.className = 'burst-heart'
        heart.setAttribute('aria-hidden', 'true')
        const angle = (i / BURST) * Math.PI * 2 + Math.random()
        const distance = 40 + Math.random() * 50
        heart.style.left = `${clientX}px`
        heart.style.top = `${clientY}px`
        heart.style.setProperty('--x', `${Math.cos(angle) * distance}px`)
        heart.style.setProperty('--y', `${Math.sin(angle) * distance - 40}px`)
        heart.addEventListener('animationend', () => heart.remove())
        // Inside an open dialog, which is on top of everything else
        const parent = document.querySelector('dialog[open]') ?? document.body
        parent.append(heart)
      }
    }
    window.addEventListener('click', onClick)
    return () => window.removeEventListener('click', onClick)
  }, [])
}

/** Pink and full of hearts. Comes out by itself on 14 February, see index.html. */
export default function ValentineTheme({ announce }: { announce: boolean }) {
  const { t } = useTranslation()
  useFavicon(ICON)
  useHeartBurst()

  return (
    <>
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
      {announce && (
        <p className="visually-hidden" role="status">
          {t.valentine.unlocked}
        </p>
      )}
    </>
  )
}
