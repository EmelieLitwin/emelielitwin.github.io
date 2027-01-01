import { useEffect } from 'react'

/** How far down the window the traveller keeps itself. */
const TRAVEL_LINE = 0.6

/**
 * Turns the list of jobs into a route that something travels along as the visitor scrolls. Only sets
 * values for CSS to draw with: --route on the list, how far it has come, and data-checkpoint on each
 * mark, which is passed, current or ahead.
 */
export function useTimelineRoute() {
  useEffect(() => {
    let frame = 0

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
      document.querySelector<HTMLElement>('.timeline')?.style.removeProperty('--route')
      document.querySelectorAll<HTMLElement>('.timeline-marker').forEach((marker) => {
        delete marker.dataset.checkpoint
      })
    }
  }, [])
}
