import { useMotion } from '../../hooks/useMotion'
import { useTranslation } from '../../hooks/useTranslation'
import './MotionToggle.css'

/** Pauses everything that moves by itself (WCAG 2.2.2). Not needed when the device already asks for less motion. */
export default function MotionToggle() {
  const { motionAllowed, systemReducesMotion, togglePause } = useMotion()
  const { t } = useTranslation()
  if (systemReducesMotion) return null

  const label = motionAllowed ? t.a11y.pauseMotion : t.a11y.playMotion

  return (
    <button type="button" className="motion-toggle" onClick={togglePause} aria-label={label} title={label}>
      <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
        <path d={motionAllowed ? 'M5 4H8V16H5ZM12 4H15V16H12Z' : 'M6 3.5V16.5L16 10Z'} />
      </svg>
    </button>
  )
}
