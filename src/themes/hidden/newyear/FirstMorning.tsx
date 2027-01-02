import { useEffect, useRef, useState } from 'react'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import Firework from './Firework'
import Rocket from './Rocket'
import morning from './pictures/morning.webp'

/**
 * The bottom of the page: sunrise on New Year's Day. One rocket was left in the snow. It goes off when
 * you get there, and when you click on it.
 */
export default function FirstMorning() {
  const rocket = useRef<SVGPathElement>(null)
  const [isLaunched, setLaunched] = useState(false)

  useEffect(() => {
    if (!rocket.current || prefersReducedMotion()) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setLaunched(true)
      },
      // When nearly all of it can be seen
      { threshold: 0.9 },
    )
    observer.observe(rocket.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div className="first-morning" aria-hidden="true">
      <svg viewBox="0 0 2000 700" preserveAspectRatio="xMidYMax slice" focusable="false">
        <image href={morning} width="2000" height="700" />
        <ellipse cx="992" cy="636" rx="30" ry="6" fill="#9a7bb8" opacity="0.6" />
        <g transform="translate(980 640) rotate(7)">
          <g
            className={`last-rocket${isLaunched ? ' is-launched' : ''}`}
            onClick={() => setLaunched(true)}
            onAnimationEnd={(event) => {
              // Somebody has put a new one there when it is over
              if (event.animationName === 'last-firework') setLaunched(false)
            }}
          >
            {/* Makes it easier to hit */}
            <path ref={rocket} d="M-45-215H45V10H-45Z" fill="transparent" />
            <g className="last-rocket-body">
              <Rocket />
            </g>
            {isLaunched && (
              <g transform="translate(0 -440)">
                <g className="last-firework">
                  <Firework rays={28} radius={130} colors={['#fff4d8', '#ffd0dc']} width={4} />
                </g>
              </g>
            )}
          </g>
        </g>
        {/* A little snow in front of the stick */}
        <path d="M938 648Q960 628 984 634T1030 650Z" fill="#f1dfee" />
      </svg>
    </div>
  )
}
