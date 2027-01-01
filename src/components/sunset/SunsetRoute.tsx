import { useEffect } from 'react'

/** How far down the window the arrow drives. */
const DRIVE_LINE = 0.6

/**
 * Turns the timeline into a route on a map: an arrow drives along it as the visitor scrolls,
 * and each job is a checkpoint. Only sets values that sunset.css draws with.
 */
export default function SunsetRoute() {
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
      const driven = Math.max(0, Math.min(window.innerHeight * DRIVE_LINE - top, stops[stops.length - 1]))
      const current = stops.filter((stop) => driven >= stop).length - 1

      timeline.style.setProperty('--route', `${driven}px`)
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

  return null
}
