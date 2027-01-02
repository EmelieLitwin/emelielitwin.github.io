import { chooseLessMotion, useDeviceWantsLessMotion, useReducedMotion } from '../../hooks/useReducedMotion'
import { useTranslation } from '../../hooks/useTranslation'
import './MotionChoice.css'

/** Stops everything that moves by itself, for those who have not asked for it on their device. */
export default function MotionChoice() {
  const { t } = useTranslation()
  const isLess = useReducedMotion()
  const isSetOnDevice = useDeviceWantsLessMotion()

  return (
    <div className="motion-choice">
      <input
        type="checkbox"
        id="less-motion"
        checked={isLess}
        disabled={isSetOnDevice}
        aria-describedby="less-motion-hint"
        onChange={({ target }) => chooseLessMotion(target.checked)}
      />
      <label htmlFor="less-motion">{t.themePicker.lessMotion}</label>
      <p id="less-motion-hint">
        {isSetOnDevice ? t.themePicker.lessMotionOnDevice : t.themePicker.lessMotionHint}
      </p>
    </div>
  )
}
