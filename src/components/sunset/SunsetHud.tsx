import { useEffect, useRef, useState } from 'react'
import { useTranslation } from '../../hooks/useTranslation'

const SECTIONS = ['hero', 'work', 'skills', 'education', 'about-me', 'contact'] as const
type SectionId = (typeof SECTIONS)[number]

const MAX_STARS = 6
const TOKENS_PER_SECTION = 100
const TOKENS_PER_CLICK = 10

interface Pop {
  id: number
  x: number
  y: number
}

/** Game-style overlay: map, stars that rise when you click a lot, and design tokens as money. */
export default function SunsetHud() {
  const { t } = useTranslation()
  const [stars, setStars] = useState(0)
  const [tokens, setTokens] = useState(0)
  const [pops, setPops] = useState<Pop[]>([])
  const [done, setDone] = useState<SectionId | null>(null)
  const [current, setCurrent] = useState<SectionId>('hero')
  const visited = useRef(new Set<SectionId>(['hero']))
  const clicks = useRef(0)

  const names: Record<SectionId, string> = {
    hero: t.nav.home,
    work: t.nav.work,
    skills: t.nav.skills,
    education: t.nav.education,
    'about-me': t.nav.about,
    contact: t.nav.contact,
  }

  // Clicks give tokens. Every third click raises the star level.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      clicks.current += 1
      const id = clicks.current
      setTokens((value) => value + TOKENS_PER_CLICK)
      if (id % 3 === 0) setStars((value) => Math.min(MAX_STARS, value + 1))
      if (e.clientX || e.clientY) {
        setPops((list) => [...list.slice(-7), { id, x: e.clientX, y: e.clientY }])
        window.setTimeout(() => setPops((list) => list.filter((pop) => pop.id !== id)), 900)
      }
    }
    window.addEventListener('click', onClick)
    return () => window.removeEventListener('click', onClick)
  }, [])

  // Lie low and the stars go away again
  useEffect(() => {
    if (stars === 0) return
    const timer = window.setTimeout(() => setStars((value) => (value === MAX_STARS ? 0 : value - 1)), 7000)
    return () => window.clearTimeout(timer)
  }, [stars])

  // Reaching a section for the first time completes it
  useEffect(() => {
    const check = () => {
      const middle = window.innerHeight / 2
      const id = SECTIONS.find((section) => {
        const rect = document.getElementById(section)?.getBoundingClientRect()
        return rect && rect.top <= middle && rect.bottom >= middle
      })
      if (!id) return
      setCurrent(id)
      if (!visited.current.has(id)) {
        visited.current.add(id)
        setTokens((value) => value + TOKENS_PER_SECTION)
        setDone(id)
      }
    }
    const timer = window.setInterval(check, 250)
    return () => window.clearInterval(timer)
  }, [])

  useEffect(() => {
    if (!done) return
    const timer = window.setTimeout(() => setDone(null), 2600)
    return () => window.clearTimeout(timer)
  }, [done])

  return (
    <div className="sunset-hud" aria-hidden="true">
      {stars === MAX_STARS && <div className="hud-sirens" />}

      <div className="hud-map">
        <svg viewBox="0 0 120 120">
          <path className="map-road" d="M60 8C28 26 92 40 60 60S34 88 60 112" />
          <path className="map-road" d="M4 74C34 62 82 86 116 66M14 34L106 30" />
          {SECTIONS.map((id, i) => (
            <circle
              key={id}
              className={id === current ? 'map-dot map-dot-current' : 'map-dot'}
              cx={[60, 62, 74, 50, 46, 60][i]}
              cy={[12, 32, 48, 66, 86, 106][i]}
              r={id === current ? 7 : 4}
            />
          ))}
        </svg>
      </div>

      <div className="hud-score">
        <div className="hud-stars">
          {Array.from({ length: MAX_STARS }, (_, i) => (
            <svg key={i} viewBox="0 0 24 24" className={i < stars ? 'hud-star hud-star-on' : 'hud-star'}>
              <path d="M12 2l3 6.6 7.2.8-5.4 4.8 1.6 7L12 17.6 5.600 21.200l1.600-7L1.800 9.400 9 8.600z" />
            </svg>
          ))}
        </div>
        <div className="hud-tokens" key={tokens}>
          {tokens} {t.sunset.tokens}
        </div>
      </div>

      {done && (
        <div className="hud-done" key={done}>
          <span className="hud-done-title">{t.sunset.sectionFound}</span>
          <span className="hud-done-name">
            {names[done]} +{TOKENS_PER_SECTION}
          </span>
        </div>
      )}

      {pops.map((pop) => (
        <span key={pop.id} className="hud-pop" style={{ left: pop.x, top: pop.y }}>
          +{TOKENS_PER_CLICK}
        </span>
      ))}
    </div>
  )
}
