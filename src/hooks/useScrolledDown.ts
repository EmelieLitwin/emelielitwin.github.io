import { useEffect, useState } from 'react'

/** Small movements of the finger do not count as a change of direction. */
const MIN_MOVE = 8

/** True while the visitor scrolls down, false at the top of the page and as soon as they scroll up. */
export function useScrolledDown(topArea: number) {
  const [down, setDown] = useState(false)

  useEffect(() => {
    // Phones can bounce past both ends of the page, which is not scrolling
    const position = () =>
      Math.max(0, Math.min(window.scrollY, document.documentElement.scrollHeight - window.innerHeight))
    let last = position()

    const onScroll = () => {
      const now = position()
      if (now <= topArea) {
        last = now
        setDown(false)
      } else if (Math.abs(now - last) >= MIN_MOVE) {
        setDown(now > last)
        last = now
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [topArea])

  return down
}
