import type { CSSProperties } from 'react'
import Bat from './Bat'
import { vary } from './vary'

interface Props {
  count: number
  /** Gives every flock its own way to fly */
  seed: number
  /** Stays in the window while the page scrolls, behind everything else */
  isBackground?: boolean
}

/** Bats that cross the closest positioned parent, or the window, at different heights and distances. */
export default function Bats({ count, seed, isBackground = false }: Props) {
  return (
    <div className={`bats ${isBackground ? 'is-background' : ''}`} aria-hidden="true">
      {Array.from({ length: count }, (_, i) => {
        const random = (n: number) => vary(seed + i * 7 + n)
        const distance = random(0) // The ones far away are small and slow
        const time = 11 + distance * 15
        const style = {
          '--size': `${Math.round(104 - distance * 74)}px`,
          '--top': `${Math.round(4 + random(2) * 66)}%`,
          '--climb': `${Math.round((random(3) - 0.5) * 50)}vh`,
          '--time': `${time.toFixed(1)}s`,
          '--delay': `${(-time * random(4)).toFixed(1)}s`,
          '--flap': `${(0.17 + (1 - distance) * 0.12).toFixed(2)}s`,
          '--rest': `${Math.round(random(5) * 90)}%`,
        } as CSSProperties
        return (
          <span key={i} className={`bat ${random(1) > 0.6 ? 'flies-left' : ''}`} style={style}>
            <svg viewBox="-92 -42 184 78" focusable="false">
              <Bat />
            </svg>
          </span>
        )
      })}
    </div>
  )
}
