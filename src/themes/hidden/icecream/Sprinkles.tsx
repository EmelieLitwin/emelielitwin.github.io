import type { CSSProperties, PointerEvent } from 'react'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { useSplash } from '../useSplash'

/** Looks random, but is the same every time. Between 0 and 1. */
const scatter = (i: number, seed: number) => Math.abs(Math.sin(i * 127.1 + seed * 311.7) * 43758.5) % 1

const FALLING_COUNT = 18
const PILE_COUNT = 260

const FALLING = Array.from({ length: FALLING_COUNT }, (_, i) => {
  const seconds = 16 + scatter(i, 1) * 18
  return {
    '--i': i,
    left: `${(i + scatter(i, 2)) * (100 / FALLING_COUNT)}%`,
    animationDuration: `${seconds}s`,
    animationDelay: `${-scatter(i, 3) * seconds}s`,
  } as CSSProperties
})

/** Sprinkles that fall slowly behind the page, and a handful more where you click. */
export function SprinkleRain() {
  useSplash('splash-sprinkle')

  return (
    <div className="sprinkle-rain" aria-hidden="true">
      {FALLING.map((style, i) => (
        <i key={i} className="sprinkle" style={style} />
      ))}
    </div>
  )
}

/** The heap is highest in the middle, and the ones at the bottom are drawn last. */
const PILE = Array.from({ length: PILE_COUNT }, (_, i) => {
  const x = scatter(i, 4)
  const height = 48 + 92 * Math.sin(x * Math.PI)
  const y = (1 - i / PILE_COUNT) * height
  return {
    '--i': i,
    left: `${x * 104 - 2}%`,
    bottom: `${y - 8}px`,
    rotate: `${Math.round(scatter(i, 5) * 180)}deg`,
  } as CSSProperties
})

function jump({ currentTarget }: PointerEvent<HTMLElement>) {
  if (prefersReducedMotion()) return
  const side = Math.round(Math.random() * 60 - 30)
  currentTarget.animate(
    { translate: ['0 0', `${side}px -110px`, '0 0'] },
    { duration: 900, easing: 'cubic-bezier(0.3, 0.6, 0.6, 1)' },
  )
}

/** A heap of sprinkles at the bottom of the page. They jump when you touch them. */
export function SprinklePile() {
  return (
    <div className="sprinkle-pile" aria-hidden="true">
      {PILE.map((style, i) => (
        <i key={i} className="sprinkle" style={style} onPointerEnter={jump} />
      ))}
    </div>
  )
}
