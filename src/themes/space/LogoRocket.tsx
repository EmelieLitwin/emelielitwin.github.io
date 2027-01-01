import Rocket from './Rocket'

/** The logo in the menu, on its way up. */
export default function LogoRocket() {
  return (
    <svg className="logo-rocket" viewBox="-34 -34 68 68" aria-hidden="true" focusable="false">
      <g transform="rotate(45) translate(0 -3)">
        <Rocket />
      </g>
    </svg>
  )
}
