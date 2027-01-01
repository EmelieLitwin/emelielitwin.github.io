import { brickPaths } from './bricks'

const PATHS = brickPaths({ x: 0, y: 0, w: 2, d: 2, color: 'yellow' }, 0)

/** The logo in the menu: a brick with four studs. */
export default function LogoBrick() {
  return (
    <svg className="logo-brick brick-yellow" viewBox="-42 -36 84 84" aria-hidden="true" focusable="false">
      <path d={PATHS.left} className="brick-left" />
      <path d={PATHS.right} className="brick-right" />
      <path d={PATHS.top} className="brick-top" />
      <path d={PATHS.studSides} className="brick-left" />
      <path d={PATHS.studTops} className="brick-stud" />
    </svg>
  )
}
