import { switchToRandomTheme } from '../../hooks/useTheme'
import { useTranslation } from '../../hooks/useTranslation'
import DiceIcon from '../pictures/DiceIcon'
import './MenuButton.css'

/** Puts on one of the hidden themes, never the one that is on already. */
export default function RandomThemeButton() {
  const { t } = useTranslation()

  return (
    <button
      type="button"
      className="menu-button random-theme"
      onClick={() => void switchToRandomTheme()}
      aria-label={t.themePicker.random}
      title={t.themePicker.random}
    >
      <DiceIcon />
    </button>
  )
}
