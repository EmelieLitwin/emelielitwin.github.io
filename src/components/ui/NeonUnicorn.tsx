import { UNICORN_PARTS } from './unicornShape'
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
      <Tubes className="neon-tubes" />
      <Tubes className="neon-reflection" />
    </div>
  )
}
