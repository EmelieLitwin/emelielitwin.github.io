import Bloom from './Bloom'
import type { BloomName } from './blooms'
import { circleAt, growLeaves, LEAF_COLORS } from './garland'

const LEAVES = growLeaves(circleAt(0, 0, 35), 10, 15, 5)

const FLOWERS: BloomName[] = ['daisy', 'cornflower', 'clover', 'daisy', 'buttercup', 'cornflower']

/** The logo in the menu: a wreath to wear on your head. */
export default function LogoWreath() {
  return (
    <svg className="logo-wreath" viewBox="-50 -50 100 100" aria-hidden="true" focusable="false">
      <circle r="35" fill="none" stroke={LEAF_COLORS[0]} strokeWidth="9" />
      {LEAVES.map((d, shade) => (
        <path key={shade} d={d} fill={LEAF_COLORS[shade]} />
      ))}
      {FLOWERS.map((name, i) => {
        const angle = ((i - 1.5) / FLOWERS.length) * 2 * Math.PI
        return (
          <Bloom
            key={i}
            name={name}
            x={Math.round(Math.cos(angle) * 35)}
            y={Math.round(Math.sin(angle) * 35)}
            size={0.55}
            turn={i * 20}
          />
        )
      })}
    </svg>
  )
}
