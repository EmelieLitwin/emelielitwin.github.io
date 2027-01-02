import { useEffect, useRef } from 'react'
import { prefersReducedMotion } from '../../hooks/useReducedMotion'
import { useTimelineRoute } from '../../hooks/useTimelineRoute'
import { useTranslation } from '../../hooks/useTranslation'
import type { Translation } from '../../translations'
import './HudBackground.css'

const SECTIONS = [
  ['hero', 'hero'],
  ['work', 'work'],
  ['skills', 'skills'],
  ['education', 'education'],
  ['about-me', 'about'],
  ['contact', 'contact'],
] as const

/** What the panel calls the thing under the pointer. The first match wins. */
const TARGETS = [
  ['.hero-visual, .mobile-unicorn', 'unicorn'],
  ['.wave-icon', 'highFive'],
  ['.hero-greeting, .hero-title', 'hello'],
  ['.theme-toggle, .random-theme', 'theme'],
  ['.btn-primary', 'workTarget'],
  ['.btn-secondary', 'sayHello'],
  ['.nav-links [href="#work"]', 'workTarget'],
  ['.nav-links [href="#skills"]', 'skillsTarget'],
  ['.nav-links [href="#education"]', 'eduTarget'],
  ['.nav-links [href="#about-me"]', 'aboutTarget'],
  ['.nav-links [href="#contact"]', 'contactTarget'],
  ['.skill-category:nth-child(1)', 'design'],
  ['.skill-category:nth-child(2)', 'code'],
  ['.skill-category:nth-child(3)', 'tools'],
  ['.education-card:nth-child(1)', 'frontend'],
  ['.education-card:nth-child(2)', 'ux'],
  ['.education-card:nth-child(3)', 'nutrition'],
  ['.email-link', 'email'],
  ['.linkedin-link', 'linkedin'],
  ['.cv-link', 'resume'],
  ['.logo', 'home'],
  ['footer', 'footer'],
] as const

function getTargetLabel(element: Element, labels: Translation['hud']): string {
  const company = element.closest('.timeline-item')?.querySelector('.timeline-company')?.textContent
  if (company) return company.toUpperCase()
  const match = TARGETS.find(([selector]) => element.closest(selector))
  return match ? labels[match[1]] : ''
}

/** 75 000 ms becomes 01:15. */
function formatTime(ms: number) {
  const seconds = Math.floor(ms / 1000)
  return [Math.floor(seconds / 60), seconds % 60].map((part) => String(part).padStart(2, '0')).join(':')
}

/** The data panels of the light theme. Decoration only, hidden from screen readers. */
export default function HudBackground() {
  const { t } = useTranslation()
  useTimelineRoute()
  const targetRef = useRef<HTMLDivElement>(null)
  const mouseXRef = useRef<HTMLSpanElement>(null)
  const mouseYRef = useRef<HTMLSpanElement>(null)
  const clicksRef = useRef<HTMLSpanElement>(null)
  const sessionRef = useRef<HTMLSpanElement>(null)
  const sectionsRef = useRef<HTMLSpanElement>(null)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // The data panels are only in the desktop design, see breakpoints.css
    if (window.matchMedia('(max-width: 1199px), (pointer: coarse)').matches) {
      return
    }

    let pointer: { x: number; y: number } | null = null

    const sessionStart = Date.now()
    let clickCount = 0
    const visitedSections = new Set<string>()

    const updateHudMetrics = () => {
      const middle = window.innerHeight / 2
      const currentSection =
        SECTIONS.find(([id]) => {
          const rect = document.getElementById(id)?.getBoundingClientRect()
          return rect && rect.top <= middle && rect.bottom >= middle
        })?.[1] ?? 'hero'

      visitedSections.add(currentSection)

      if (sectionRef.current) sectionRef.current.textContent = t.hud[currentSection]
      // Looked up every time, since scrolling also puts new things under the pointer
      const target = pointer && document.elementFromPoint(pointer.x, pointer.y)
      if (targetRef.current) {
        targetRef.current.textContent = (target && getTargetLabel(target, t.hud)) || t.hud.scanning
      }

      if (clicksRef.current) clicksRef.current.textContent = String(clickCount)
      const session = Date.now() - sessionStart
      // A clock that ticks is also motion, so then it only counts the minutes
      const shown = prefersReducedMotion() ? session - (session % 60_000) : session
      if (sessionRef.current) sessionRef.current.textContent = formatTime(shown)
      if (sectionsRef.current) sectionsRef.current.textContent = `${visitedSections.size}/6`
    }

    const handleMouseMove = (e: MouseEvent) => {
      const mouseX = ((e.clientX / window.innerWidth) * 100).toFixed(1)
      const mouseY = ((e.clientY / window.innerHeight) * 100).toFixed(1)
      if (mouseXRef.current) mouseXRef.current.textContent = `X: ${mouseX}%`
      if (mouseYRef.current) mouseYRef.current.textContent = `Y: ${mouseY}%`

      pointer = { x: e.clientX, y: e.clientY }
    }

    const handleClick = () => {
      clickCount++
    }

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('click', handleClick)

    updateHudMetrics()
    const timer = window.setInterval(updateHudMetrics, 200)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('click', handleClick)
      window.clearInterval(timer)
    }
  }, [t])

  return (
    <div className="hud" aria-hidden="true">
      <div className="hud-panel hud-panel-tl">
        <div className="panel-label">{t.hud.targetLock}</div>
        <div className="panel-value panel-target" ref={targetRef}>
          {t.hud.scanning}
        </div>
      </div>

      <div className="hud-panel hud-panel-tr">
        <div className="panel-label">{t.hud.user}</div>
        <div className="panel-telemetry">
          <div className="telemetry-row">
            <span className="telemetry-label">{t.hud.clicks}</span>
            <span className="telemetry-value" ref={clicksRef}>
              0
            </span>
          </div>
          <div className="telemetry-row">
            <span className="telemetry-label">{t.hud.session}</span>
            <span className="telemetry-value" ref={sessionRef}>
              00:00
            </span>
          </div>
          <div className="telemetry-row">
            <span className="telemetry-label">{t.hud.sections}</span>
            <span className="telemetry-value" ref={sectionsRef}>
              0/6
            </span>
          </div>
        </div>
      </div>

      <div className="hud-panel hud-panel-bl">
        <div className="panel-label">{t.hud.sector}</div>
        <div className="panel-value panel-section" ref={sectionRef}>
          {t.hud.hero}
        </div>
      </div>

      <div className="hud-panel hud-panel-br">
        <div className="panel-label">{t.hud.coordinates}</div>
        <div className="panel-coords">
          <span ref={mouseXRef}>X: 0.0%</span>
          <span ref={mouseYRef}>Y: 0.0%</span>
        </div>
      </div>
    </div>
  )
}
