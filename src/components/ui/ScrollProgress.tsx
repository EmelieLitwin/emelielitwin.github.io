import { useEffect, useState, type CSSProperties } from 'react'
import './ScrollProgress.css'

/** A line at the top that shows how far down the page you are. Decoration only. */
const ScrollProgress = () => {
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    let ticking = false

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const windowHeight = window.innerHeight
          const documentHeight = document.documentElement.scrollHeight - windowHeight
          const scrolled = window.scrollY
          const progress = (scrolled / documentHeight) * 100
          setScrollProgress(progress)
          ticking = false
        })
        ticking = true
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="scroll-progress-container" aria-hidden="true">
      <div
        className="scroll-progress-bar"
        style={{ width: `${scrollProgress}%`, '--progress': scrollProgress } as CSSProperties}
      />
    </div>
  )
}

export default ScrollProgress
