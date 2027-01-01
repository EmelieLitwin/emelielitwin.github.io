import { useId } from 'react'
import Rocket from './Rocket'

const RINGS = [
  { className: 'ring-outer', rx: 282, ry: 74 },
  { className: 'ring-inner', rx: 246, ry: 59 },
]

/** A large planet with rings, a sleepy moon and a rocket on a trip around it. */
export default function PlanetScene() {
  const clip = useId()
  return (
    <svg className="planet-scene" viewBox="-330 -330 660 660" aria-hidden="true" focusable="false">
      <clipPath id={clip}>
        <circle r="172" />
      </clipPath>
      <circle r="300" className="orbit" />

      {/* The rings go all the way around behind the planet, and once more in front of its lower half */}
      <g transform="rotate(-16)">
        {RINGS.map((ring) => (
          <ellipse key={ring.className} {...ring} />
        ))}
      </g>
      <g clipPath={`url(#${clip})`}>
        <circle r="172" className="space-coral" />
        <g className="planet-bands" transform="rotate(-16)">
          <path
            d="M-420-92Q-385-108-350-92T-280-92T-210-92T-140-92T-70-92T0-92T70-92T140-92T210-92T280-92V-54Q245-38 210-54T140-54T70-54T0-54T-70-54T-140-54T-210-54T-280-54T-350-54T-420-54Z"
            className="band-light"
          />
          <path
            d="M-420 18Q-385 2-350 18T-280 18T-210 18T-140 18T-70 18T0 18T70 18T140 18T210 18T280 18V40Q245 56 210 40T140 40T70 40T0 40T-70 40T-140 40T-210 40T-280 40T-350 40T-420 40Z"
            className="band-dark"
          />
          <path
            d="M-420 88Q-385 72-350 88T-280 88T-210 88T-140 88T-70 88T0 88T70 88T140 88T210 88T280 88V122Q245 138 210 122T140 122T70 122T0 122T-70 122T-140 122T-210 122T-280 122T-350 122T-420 122Z"
            className="band-light"
          />
          <ellipse cx="-62" cy="-14" rx="34" ry="17" className="band-dark" />
          <ellipse cx="148" cy="-14" rx="34" ry="17" className="band-dark" />
          <ellipse cx="-272" cy="-14" rx="34" ry="17" className="band-dark" />
        </g>
        <path d="M172-172V172H-90A200 200 0 0 0 96-172Z" className="planet-shade" />
      </g>
      <g transform="rotate(-16)">
        {RINGS.map(({ className, rx, ry }) => (
          <path key={className} d={`M${-rx} 0A${rx} ${ry} 0 0 0 ${rx} 0`} className={className} />
        ))}
      </g>

      <g className="orbiting orbiting-rocket">
        <g transform="translate(0 -300) rotate(90) scale(1.35)">
          <Rocket />
        </g>
      </g>

      <g className="moon" transform="translate(222 -206)">
        <circle r="46" className="space-teal" />
        <circle cx="-22" cy="-20" r="9" className="crater" />
        <circle cx="26" cy="-16" r="6" className="crater" />
        <circle cx="8" cy="32" r="7" className="crater" />
        <path d="M-22 3Q-16 9-10 3M10 3Q16 9 22 3M-5 14Q0 19 5 14" className="moon-face" />
      </g>
    </svg>
  )
}
