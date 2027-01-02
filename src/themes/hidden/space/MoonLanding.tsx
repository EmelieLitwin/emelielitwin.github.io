import type { MouseEvent } from 'react'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'

/** Gravity is low up here. */
function jump({ currentTarget }: MouseEvent<SVGGElement>) {
  if (prefersReducedMotion()) return
  currentTarget.animate(
    { transform: ['none', 'translateY(-60px) rotate(-8deg)', 'none'] },
    { duration: 2200, easing: 'cubic-bezier(0.3, 0.6, 0.5, 1)' },
  )
}

/** The journey ends on the moon, where an astronaut waves. */
export default function MoonLanding() {
  return (
    <div className="moon-landing" aria-hidden="true">
      <svg viewBox="-720 0 1440 250" preserveAspectRatio="xMidYMax slice" focusable="false">
        <path d="M-1400 120Q0 20 1400 120V260H-1400Z" className="moon-ground" />
        <g className="moon-crater">
          <ellipse cx="-420" cy="170" rx="70" ry="15" />
          <ellipse cx="-130" cy="205" rx="46" ry="10" />
          <ellipse cx="330" cy="150" rx="52" ry="11" />
          <ellipse cx="200" cy="215" rx="84" ry="15" />
          <ellipse cx="590" cy="205" rx="60" ry="12" />
          <ellipse cx="-640" cy="225" rx="60" ry="11" />
          <ellipse cx="-20" cy="128" rx="30" ry="6" />
        </g>

        <g transform="translate(118 78)">
          <path d="M0 62V-34" className="flag-pole" />
          <path d="M0-34Q14-42 28-34T58-34V0Q44 8 30 0T0 0Z" className="flag" />
          <path
            d="M30-27L33-20L40-19L35-14L36.500-7L30-10.500L23.500-7L25-14L20-19L27-20Z"
            className="space-cream"
          />
        </g>

        <g className="astronaut" onClick={jump}>
          <g transform="translate(30 86)">
            <rect x="-27" y="-20" width="54" height="44" rx="12" className="suit-pack" />
            <path d="M-20 14V40Q-20 46-14 46H-4V24H4V46H14Q20 46 20 40V14Z" className="suit" />
            <rect x="-22" y="-22" width="44" height="50" rx="16" className="suit" />
            <path d="M-19-10Q-38-2-35 20" className="suit-arm" />
            <g className="astronaut-wave">
              <path d="M19-10Q38-16 38-38" className="suit-arm" />
            </g>
            <rect x="-10" y="2" width="20" height="13" rx="4" className="space-coral" />
            <circle cy="-44" r="28" className="suit" />
            <rect x="-21" y="-59" width="42" height="31" rx="15" className="visor" />
            <path d="M-12-51Q-7-55 0-55" className="visor-shine" />
          </g>
        </g>
      </svg>
    </div>
  )
}
