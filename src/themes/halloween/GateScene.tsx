import { useCallback, useEffect, useRef, type CSSProperties } from 'react'
import { prefersReducedMotion } from '../../hooks/useReducedMotion'
import Bat from './Bat'
import Bats from './Bats'
import gate from './pictures/gate.webp'
import { vary } from './vary'

const SWARM = 8

/**
 * The gate to an old graveyard, in moonlight and rain. Click, and lightning strikes and bats fly
 * straight at you.
 */
export default function GateScene() {
  const scene = useRef<HTMLDivElement>(null)

  const releaseBats = useCallback(() => {
    if (prefersReducedMotion()) return
    scene.current?.querySelectorAll('.swarm-bat').forEach((bat, i) => {
      const angle = (i / SWARM) * 2 * Math.PI + vary(i) * 0.6
      const far = 45 + vary(i + 50) * 40
      const [x, y] = [Math.cos(angle) * far, Math.sin(angle) * far * 0.8 - 12]
      bat.animate(
        [
          { translate: '0 0', scale: 0.08, opacity: 0 },
          { opacity: 1, offset: 0.12 },
          { opacity: 1, offset: 0.85 },
          { translate: `${x}vw ${y}vh`, scale: 1.5 + vary(i + 90) * 2.6, opacity: 0 },
        ],
        {
          duration: 1700 + vary(i + 20) * 1100,
          delay: vary(i + 70) * 700,
          easing: 'cubic-bezier(.5, 0, .8, .6)',
        },
      )
    })
  }, [])

  // They also come out when the theme is turned on
  useEffect(() => {
    const timer = setTimeout(releaseBats, 700)
    return () => clearTimeout(timer)
  }, [releaseBats])

  // The header has no color of its own at the top of the page, so that the sky continues behind it
  useEffect(() => {
    const root = document.documentElement
    const observer = new IntersectionObserver(
      ([entry]) => root.toggleAttribute('data-below-sky', entry.intersectionRatio < 0.95),
      { threshold: 0.95 },
    )
    if (scene.current) observer.observe(scene.current)
    return () => {
      observer.disconnect()
      root.removeAttribute('data-below-sky')
    }
  }, [])

  function strike() {
    if (prefersReducedMotion()) return
    releaseBats()
    // One soft flash, as more could be dangerous to people with epilepsy
    scene.current?.querySelector('.lightning')?.animate([{ opacity: 0.6 }, { opacity: 0 }], {
      duration: 900,
      easing: 'ease-out',
    })
  }

  return (
    <div ref={scene} className="gate-scene" aria-hidden="true" onClick={strike}>
      <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" focusable="false">
        <defs>
          <radialGradient id="lantern-glow">
            <stop stopColor="#ff8a1f" stopOpacity="0.5" />
            <stop offset="1" stopColor="#ff8a1f" stopOpacity="0" />
          </radialGradient>
        </defs>
        <image href={gate} width="1600" height="900" />
        <circle className="lantern-light" cx="1275" cy="745" r="180" fill="url(#lantern-glow)" />
      </svg>
      <div className="rain" />
      <Bats count={3} seed={30} />
      <div className="lightning" />
      {Array.from({ length: SWARM }, (_, i) => (
        <span
          key={i}
          className="swarm-bat"
          style={{ '--flap': `${0.13 + vary(i) * 0.08}s` } as CSSProperties}
        >
          <svg viewBox="-92 -42 184 78" focusable="false">
            <Bat />
          </svg>
        </span>
      ))}
    </div>
  )
}
