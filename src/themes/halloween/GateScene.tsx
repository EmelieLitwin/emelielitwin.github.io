import { useCallback, useEffect, useRef, type CSSProperties } from 'react'
import { prefersReducedMotion } from '../../hooks/useReducedMotion'
import Bat from './Bat'
import Bats from './Bats'
import HoodedFigure from './HoodedFigure'
import gate from './pictures/gate.webp'
import { vary } from './vary'

/** Where the lanterns are in the picture, and how far they shine */
const LANTERNS = [
  { x: 914, y: 440, r: 150 },
  { x: 1362, y: 440, r: 150 },
  { x: 1180, y: 764, r: 230 },
]
const SWARM = 26

/**
 * The gate to an old graveyard, in moonlight and rain. Click, and lightning strikes: the bats fly
 * straight at you, and the one behind the gate has come closer.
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

  function strike() {
    if (prefersReducedMotion()) return
    releaseBats()
    // One soft flash, as more could be dangerous to people with epilepsy
    scene.current?.querySelector('.lightning')?.animate([{ opacity: 0.6 }, { opacity: 0 }], {
      duration: 900,
      easing: 'ease-out',
    })
    const closer = { scale: 1.9, translate: '0 24px' }
    const back = { scale: 1, translate: '0 0' }
    scene.current?.querySelector('.hooded')?.animate(
      [
        { ...closer, opacity: 1 },
        { ...closer, opacity: 1, offset: 0.7 },
        { ...closer, opacity: 0, offset: 0.8 },
        { ...back, opacity: 0, offset: 0.81 },
        { ...back, opacity: 1 },
      ],
      { duration: 4200 },
    )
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
        <g transform="translate(1122 716) scale(.62)">
          <g className="hooded">
            <HoodedFigure />
          </g>
        </g>
        {LANTERNS.map(({ x, y, r }, i) => (
          <circle
            key={x}
            className="lantern-light"
            cx={x}
            cy={y}
            r={r}
            fill="url(#lantern-glow)"
            style={{ animationDelay: `${i * -1.1}s` }}
          />
        ))}
      </svg>
      <div className="rain" />
      <Bats count={11} seed={30} />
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
