import { UNICORN_PARTS } from '../../components/pictures/unicornShape'
import './NeonUnicorn.css'

/** Each piece is a tube: the color of the gas, and the white light in the middle. */
function Tubes({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 1000 1000" aria-hidden="true">
      {UNICORN_PARTS.map(({ points, color, part }) => (
        <g key={points} className={`unicorn-part unicorn-${part} ${color === 2 ? 'neon-pink' : 'neon-cyan'}`}>
          <polygon className="neon-gas" points={points} />
          <polygon className="neon-light" points={points} />
        </g>
      ))}
    </svg>
  )
}

/** The unicorn of the dark theme: a neon sign that is mirrored in the floor. */
export default function NeonUnicorn() {
  return (
    <div className="neon-sign">
      {/* Breaks up the mirror image, as on wet asphalt */}
      <svg className="neon-filter" aria-hidden="true">
        <filter id="wet-street" x="-10%" width="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.006 0.035" numOctaves="2" seed="4" />
          <feDisplacementMap in="SourceGraphic" scale="20" xChannelSelector="R" yChannelSelector="G" />
          <feGaussianBlur stdDeviation="4 2.5" />
        </filter>
      </svg>
      <Tubes className="neon-tubes" />
      <Tubes className="neon-reflection" />
    </div>
  )
}
