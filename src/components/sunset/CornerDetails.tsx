import { useEffect, useState } from 'react'
import './CornerDetails.css'

const SECTIONS = ['hero', 'work', 'skills', 'education', 'about-me', 'contact']

/** Where each section sits along the road on the map. */
const STOPS = [
  [60, 16],
  [71, 34],
  [56, 52],
  [46, 69],
  [58, 86],
  [66, 104],
]

const STAR = 'M12 2.5l2.9 6.2 6.800.8-5 4.600 1.300 6.700L12 17.500l-6 3.300 1.300-6.700-5-4.600 6.800-.800z'

/** Two quiet corner details: a map that follows the page, and one star for each section found. */
export default function CornerDetails() {
  const [current, setCurrent] = useState(0)
  const [found, setFound] = useState<ReadonlySet<number>>(() => new Set([0]))

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const middle = window.innerHeight / 2
      const index = SECTIONS.findIndex((id) => {
        const rect = document.getElementById(id)?.getBoundingClientRect()
        return rect && rect.top <= middle && rect.bottom >= middle
      })
      if (index < 0) return
      setCurrent(index)
      setFound((previous) => (previous.has(index) ? previous : new Set(previous).add(index)))
    }
    const request = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    request()
    window.addEventListener('scroll', request, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', request)
    }
  }, [])

  const [x, y] = STOPS[current]

  return (
    <div className="corner-details" aria-hidden="true">
      <svg className="corner-map" viewBox="0 0 120 120">
        <path className="corner-road" d="M60 0C60 16 78 26 70 38S42 58 46 70S62 82 64 96S66 112 66 120" />
        <path className="corner-road" d="M0 44L120 30M0 84C36 74 84 94 120 78" />
        <circle className="corner-dot" r="7" style={{ transform: `translate(${x}px, ${y}px)` }} />
      </svg>
      <div className="corner-stars">
        {SECTIONS.map((id, i) => (
          <svg key={id} viewBox="0 0 24 24" className={i < found.size ? 'corner-star corner-star-on' : 'corner-star'}>
            <path d={STAR} />
          </svg>
        ))}
      </div>
    </div>
  )
}
