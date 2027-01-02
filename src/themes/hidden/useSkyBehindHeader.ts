import { useEffect, type RefObject } from 'react'

/**
 * For themes where the picture in the hero continues behind the menu. Sets data-below-sky on the page
 * as soon as the visitor scrolls away from the top, so that the header can get a color of its own.
 */
export function useSkyBehindHeader(hero: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = document.documentElement
    const observer = new IntersectionObserver(
      ([entry]) => root.toggleAttribute('data-below-sky', entry.intersectionRatio < 0.95),
      { threshold: 0.95 },
    )
    if (hero.current) observer.observe(hero.current)
    return () => {
      observer.disconnect()
      root.removeAttribute('data-below-sky')
    }
  }, [hero])
}
