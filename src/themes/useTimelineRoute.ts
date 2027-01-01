import { useEffect } from 'react'

/** How far down the window the traveller keeps itself. */
const TRAVEL_LINE = 0.6

/**
 * Turns the list of jobs into a route that something travels along as the visitor scrolls. Only sets
 * values for CSS to draw with. On the list: --route, how far it has come, --route-number, the same
 * without a unit, and data-direction, which is up or down. On each mark: data-checkpoint, which is
 * passed, current or ahead.
 */
export function useTimelineRoute() {
  useEffect(() => {
    let frame = 0
    let previous = 0

    const update = () => {
      frame = 0
      // The section loads later than the theme, so look it up every time
      const timeline = document.querySelector<HTMLElement>('.timeline')
      const markers = timeline?.querySelectorAll<HTMLElement>('.timeline-marker')
      if (!timeline || !markers?.length) return

      const top = timeline.getBoundingClientRect().top
      const stops = [...markers].map((marker) => {
        const box = marker.getBoundingClientRect()
        return box.top + box.height / 2 - top
      })
      const travelled = Math.max(0, Math.min(window.innerHeight * TRAVEL_LINE - top, timeline.offsetHeight))
      const current = stops.filter((stop) => travelled >= stop).length - 1

      if (travelled !== previous) timeline.dataset.direction = travelled < previous ? 'up' : 'down'
      previous = travelled
      timeline.style.setProperty('--route', `${travelled}px`)
      timeline.style.setProperty('--route-number', String(travelled))
      markers.forEach((marker, i) => {
        marker.dataset.checkpoint = i === current ? 'current' : i < current ? 'passed' : 'ahead'
      })
    }

    const request = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    window.addEventListener('scroll', request, { passive: true })
    // Runs when the sections have loaded, and when the window changes size
    const resize = new ResizeObserver(request)
    resize.observe(document.body)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', request)
      resize.disconnect()
      const timeline = document.querySelector<HTMLElement>('.timeline')
      timeline?.style.removeProperty('--route')
      timeline?.style.removeProperty('--route-number')
      timeline?.removeAttribute('data-direction')
      document.querySelectorAll<HTMLElement>('.timeline-marker').forEach((marker) => {
        delete marker.dataset.checkpoint
      })
    }
  }, [])
}
