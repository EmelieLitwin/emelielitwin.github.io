import Firework from './Firework'

/** The logo in the menu: a firework that turns a little when you point at it. */
export default function LogoFirework() {
  return (
    <svg className="logo-firework" viewBox="-52 -52 104 104" aria-hidden="true" focusable="false">
      <Firework rays={14} radius={48} colors={['#f2cf82', '#ff8fb1']} width={6} />
      <circle r="6" fill="#fff" />
    </svg>
  )
}
