import { useEffect, useRef } from 'react'
import { useTheme } from '../../hooks/useTheme'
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

/** Sci-fi lines and data panels behind the light theme. Decoration only, hidden from screen readers. */
export default function HudBackground() {
  const { t } = useTranslation()
  const { theme } = useTheme()
  const targetRef = useRef<HTMLDivElement>(null)
  const mouseXRef = useRef<HTMLSpanElement>(null)
  const mouseYRef = useRef<HTMLSpanElement>(null)
  const clicksRef = useRef<HTMLSpanElement>(null)
  const sessionRef = useRef<HTMLSpanElement>(null)
  const sectionsRef = useRef<HTMLSpanElement>(null)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // The data panels are only visible in the light theme on wide screens (see HudBackground.css)
    if (theme !== 'light' || !window.matchMedia('(min-width: 1501px)').matches) {
      return
    }

    let hoverTarget = ''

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
      if (targetRef.current) targetRef.current.textContent = hoverTarget || t.hud.scanning

      if (clicksRef.current) clicksRef.current.textContent = String(clickCount)
      if (sessionRef.current) sessionRef.current.textContent = formatTime(Date.now() - sessionStart)
      if (sectionsRef.current) sectionsRef.current.textContent = `${visitedSections.size}/6`
    }

    const handleMouseMove = (e: MouseEvent) => {
      const mouseX = ((e.clientX / window.innerWidth) * 100).toFixed(1)
      const mouseY = ((e.clientY / window.innerHeight) * 100).toFixed(1)
      if (mouseXRef.current) mouseXRef.current.textContent = `X: ${mouseX}%`
      if (mouseYRef.current) mouseYRef.current.textContent = `Y: ${mouseY}%`

      hoverTarget = e.target instanceof Element ? getTargetLabel(e.target, t.hud) : ''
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
  }, [t, theme])

  return (
    <div className="hud" aria-hidden="true">
      <svg
        className="hud-svg"
        viewBox="0 0 1920 1080"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <pattern id="hudDotGrid" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="0.8" fill="currentColor" opacity="0.15" />
          </pattern>

          <linearGradient id="circuitGlow" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="currentColor" stopOpacity="0" />
            <stop offset="50%" stopColor="currentColor" stopOpacity="0.4" />
            <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
          </linearGradient>
        </defs>

        <rect width="100%" height="100%" fill="url(#hudDotGrid)" />

        <g className="hud-reticle" transform="translate(1344, 432)">
          <circle cx="0" cy="0" r="200" fill="none" stroke="#999" strokeWidth="2" opacity="0.35" />
          <circle
            cx="0"
            cy="0"
            r="160"
            fill="none"
            stroke="#999"
            strokeWidth="1.5"
            opacity="0.3"
            strokeDasharray="8 8"
          />
          <circle cx="0" cy="0" r="140" fill="none" stroke="#999" strokeWidth="1.2" opacity="0.28" />
          <circle cx="0" cy="0" r="120" fill="none" stroke="#999" strokeWidth="1" opacity="0.25" />

          <line x1="-240" y1="0" x2="-200" y2="0" stroke="#999" strokeWidth="1.5" opacity="0.35" />
          <line x1="200" y1="0" x2="240" y2="0" stroke="#999" strokeWidth="1.5" opacity="0.35" />
          <line x1="0" y1="-240" x2="0" y2="-200" stroke="#999" strokeWidth="1.5" opacity="0.35" />
          <line x1="0" y1="200" x2="0" y2="240" stroke="#999" strokeWidth="1.5" opacity="0.35" />

          <circle cx="0" cy="0" r="5" fill="#999" opacity="0.4" />
        </g>

        <g className="hud-circuits-back" stroke="#999" strokeWidth="0.5" fill="none" strokeLinejoin="round">
          <path
            d="M 1840,600 L 1700,600 L 1700,800 L 1500,800"
            className="circuit-trace circuit-delay-4"
            opacity="0.15"
          />

          <path
            d="M 1850,300 L 1750,300 L 1750,550 L 1650,550"
            className="circuit-trace circuit-delay-1"
            opacity="0.15"
          />

          <path
            d="M 1900,450 L 1800,450 L 1800,650 L 1700,650"
            className="circuit-trace circuit-delay-3"
            opacity="0.15"
          />

          <path d="M 0,150 L 400,150 L 400,180 L 1920,180" className="circuit-trace" opacity="0.15" />

          <path
            d="M 0,540 L 600,540 L 600,570 L 1920,570"
            className="circuit-trace circuit-delay-2"
            opacity="0.15"
          />

          <path
            d="M 0,820 L 500,820 L 500,850 L 1920,850"
            className="circuit-trace circuit-delay-4"
            opacity="0.15"
          />

          <path
            d="M 220,0 L 220,400 L 250,400 L 250,1080"
            className="circuit-trace circuit-delay-1"
            opacity="0.15"
          />

          <path
            d="M 960,0 L 960,350 L 990,350 L 990,1080"
            className="circuit-trace circuit-delay-3"
            opacity="0.15"
          />

          <path
            d="M 1620,0 L 1620,450 L 1650,450 L 1650,1080"
            className="circuit-trace circuit-delay-2"
            opacity="0.15"
          />
        </g>

        <g className="hud-circuits-front" stroke="#999" strokeWidth="0.5" fill="none" strokeLinejoin="round">
          <path d="M 100,100 L 100,300 L 400,300 L 400,500" className="circuit-trace" opacity="0.15" />

          <path
            d="M 1820,100 L 1820,200 L 1600,200 L 1600,400"
            className="circuit-trace circuit-delay-1"
            opacity="0.15"
          />

          <path
            d="M 80,400 L 200,400 L 200,700 L 350,700"
            className="circuit-trace circuit-delay-2"
            opacity="0.15"
          />

          <path
            d="M 600,1000 L 600,900 L 900,900 L 900,1000"
            className="circuit-trace circuit-delay-3"
            opacity="0.15"
          />

          <path
            d="M 1820,900 L 1700,900 L 1700,750 L 1600,750"
            className="circuit-trace circuit-delay-2"
            opacity="0.15"
          />

          <path
            d="M 1880,200 L 1880,500 L 1780,500 L 1780,700"
            className="circuit-trace circuit-delay-4"
            opacity="0.15"
          />
        </g>

        <rect className="hud-scanline" x="0" y="0" width="100%" height="60" fill="#999" opacity="0.02" />

        <g opacity="0.1" stroke="#999" strokeWidth="0.5">
          {Array.from({ length: 40 }).map((_, i) => (
            <line key={i} x1={80 + i * 45} y1="60" x2={80 + i * 45} y2={i % 5 === 0 ? '75' : '68'} />
          ))}
        </g>
      </svg>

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
