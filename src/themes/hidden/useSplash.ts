import { useEffect } from 'react'
import { prefersReducedMotion } from '../../hooks/useReducedMotion'

const COUNT = 6

/** Small things jump out from where you click and fall down again. The class decides what they look like. */
export function useSplash(className: string) {
  useEffect(() => {
    const onClick = ({ clientX, clientY, detail }: MouseEvent) => {
      // detail is 0 when a key or a screen reader did the click
      if (!detail || prefersReducedMotion()) return
      // Inside an open dialog, which is on top of everything else
      const parent = document.querySelector('dialog[open]') ?? document.body
      for (let i = 0; i < COUNT; i++) {
        const drop = document.createElement('span')
        drop.className = className
        drop.setAttribute('aria-hidden', 'true')
        drop.style.left = `${clientX}px`
        drop.style.top = `${clientY}px`
        drop.style.setProperty('--i', String(i)) // So that they can look different
        parent.append(drop)
        const x = (i - (COUNT - 1) / 2) * 26 + Math.random() * 16
        const up = -50 - Math.random() * 60
        drop
          .animate(
            [
              { translate: '0 0', easing: 'ease-out' },
              { translate: `${x * 0.5}px ${up}px`, easing: 'ease-in', opacity: 1 },
              { translate: `${x}px 160px`, opacity: 0 },
            ],
            900,
          )
          .finished.finally(() => drop.remove())
      }
    }
    window.addEventListener('click', onClick)
    return () => window.removeEventListener('click', onClick)
  }, [className])
}
