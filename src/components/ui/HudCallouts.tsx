import { useTranslation } from '../../hooks/useTranslation'
import './HudCallouts.css'

/** A "unicorn" is a designer who also codes. Drawn in the same square as the unicorn, so that it fits. */
const CALLOUTS = [
  // The head, where the ideas are
  { key: 'design', dot: [205, 265], path: 'M205,265 L115,175 H-70' },
  // The body, which carries it all
  { key: 'code', dot: [585, 480], path: 'M585,480 L795,270 H1020' },
  // The legs, which it all stands on
  { key: 'accessibility', dot: [305, 700], path: 'M305,700 L185,820 H-230' },
] as const

/**
 * Points out what the unicorn of the light theme is made of. Each label is a button, so that the
 * explanation can be reached with a mouse, a finger and a keyboard alike.
 */
export default function HudCallouts() {
  const { t } = useTranslation()

  return (
    <div className="hud-callouts">
      <svg viewBox="0 0 1000 1000" aria-hidden="true">
        {CALLOUTS.map(({ key, dot, path }) => (
          <g key={key} className={`hud-pointer hud-pointer-${key}`}>
            <path d={path} />
            <circle cx={dot[0]} cy={dot[1]} r="8" />
          </g>
        ))}
      </svg>

      {CALLOUTS.map(({ key }) => (
        <div key={key} className={`hud-callout hud-callout-${key}`}>
          <button type="button" aria-describedby={`callout-${key}`}>
            {t.hero.callouts[key].label}
          </button>
          <p id={`callout-${key}`}>{t.hero.callouts[key].explanation}</p>
        </div>
      ))}
    </div>
  )
}
