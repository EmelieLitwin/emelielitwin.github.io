import { useEffect } from 'react'
import { useTimelineRoute } from '../../hooks/useTimelineRoute'

const SIGNS = '.section-title, .about-heading'

/** Turns on the lights of the dark theme as you scroll: the titles, and the tube beside the jobs. */
export default function NeonLights() {
  useTimelineRoute()

  useEffect(() => {
    const turnOn = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ target, isIntersecting }) => {
          if (!(target instanceof HTMLElement) || !isIntersecting) return
          target.dataset.sign = 'on'
          turnOn.unobserve(target)
        })
      },
      { rootMargin: '0px 0px -15% 0px' },
    )

    // The sections load later than the theme
    const findSigns = () => {
      document.querySelectorAll<HTMLElement>(SIGNS).forEach((sign) => {
        if (sign.dataset.sign) return
        sign.dataset.sign = 'off'
        turnOn.observe(sign)
      })
    }
    const resize = new ResizeObserver(findSigns)
    resize.observe(document.body)

    return () => {
      resize.disconnect()
      turnOn.disconnect()
      document.querySelectorAll<HTMLElement>(SIGNS).forEach((sign) => delete sign.dataset.sign)
    }
  }, [])

  return null
}
