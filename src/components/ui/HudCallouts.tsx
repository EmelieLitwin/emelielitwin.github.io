import { useEffect, useState } from 'react'
import { useTranslation } from '../../hooks/useTranslation'
import './HudCallouts.css'

/** A "unicorn" is a designer who also codes. Drawn in the same square as the unicorn, so that it fits. */
const CALLOUTS = [
  // The head, where the ideas are
  { key: 'design', heart: false, at: [205, 265], path: 'M205,265 L115,175 H-70' },
  // The heart, which only shows while the label explains itself
  { key: 'accessibility', heart: true, at: [354, 548], path: 'M354,548 L632,270 H1020' },
  // The legs, which it all stands on
  { key: 'code', heart: false, at: [305, 700], path: 'M305,700 L185,820 H0' },
] as const

/** Folded like the rest of the unicorn, around its own middle. */
const HEART = 'M0,24 L-26,-4 L-26,-15 L-15,-26 L-7,-26 L0,-17 L7,-26 L15,-26 L26,-15 L26,-4 Z'

/**
 * Points out what the unicorn is made of, in the light and the dark theme. Each label is a button, so that the
 * explanation can be reached with a mouse, a finger and a keyboard alike.
 */
export default function HudCallouts() {
  const { t } = useTranslation()
  const [dismissed, setDismissed] = useState(false)

  // Escape hides an explanation without having to move the pointer or the focus
  useEffect(() => {
    const dismiss = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setDismissed(true)
    }
    window.addEventListener('keydown', dismiss)
    return () => window.removeEventListener('keydown', dismiss)
  }, [])

  return (
    <div className="hud-callouts" role="group" aria-label={t.a11y.unicorn}>
      <svg viewBox="0 0 1000 1000" aria-hidden="true">
        {CALLOUTS.map(({ key, heart, at: [x, y], path }) => (
          <g key={key} className={`hud-pointer hud-pointer-${key}`}>
            <path d={path} />
            <circle cx={x} cy={y} r="8" />
            {heart && (
              <g transform={`translate(${x}, ${y})`}>
                <path className="hud-heart" d={HEART} />
              </g>
            )}
          </g>
        ))}
      </svg>

      {CALLOUTS.map(({ key }) => (
        <div
          key={key}
          className={`hud-callout hud-callout-${key}`}
          data-dismissed={dismissed || undefined}
          onPointerEnter={() => setDismissed(false)}
          onFocus={() => setDismissed(false)}
        >
          <button type="button" aria-describedby={`callout-${key}`}>
            {t.hero.callouts[key].label}
          </button>
          <p id={`callout-${key}`}>{t.hero.callouts[key].explanation}</p>
        </div>
      ))}
    </div>
  )
}
