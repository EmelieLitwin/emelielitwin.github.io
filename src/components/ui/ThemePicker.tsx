import { switchTheme, switchToRandomTheme, useTheme, type Theme } from '../../hooks/useTheme'
import { useTranslation } from '../../hooks/useTranslation'
import { THEME_ICONS } from '../../themes/hidden/icons'
import Dialog from './Dialog'
import DiceIcon from '../pictures/DiceIcon'
import MotionChoice from './MotionChoice'
import './ThemePicker.css'

const THEMES = Object.keys(THEME_ICONS) as Theme[]

/** All the themes, each with a figure that stands for it. */
export default function ThemePicker({ onClose }: { onClose: () => void }) {
  const { t } = useTranslation()
  const { theme: current } = useTheme()

  const choose = async (change: Promise<void>) => {
    onClose()
    await change
    // The page starts over from the top, so the keyboard should too
    document.getElementById('main')?.focus({ preventScroll: true })
  }

  return (
    <Dialog labelledBy="theme-picker-title" className="theme-picker" onClose={onClose}>
      <div className="modal-header">
        <h2 id="theme-picker-title">{t.themePicker.title}</h2>
      </div>

      <ul className="theme-options" role="list">
        {THEMES.map((theme) => (
          <li key={theme}>
            <button
              type="button"
              className="theme-option"
              aria-pressed={theme === current}
              onClick={() => void choose(switchTheme(theme))}
            >
              <img src={`data:image/svg+xml,${encodeURIComponent(THEME_ICONS[theme])}`} alt="" />
              {t.themePicker.names[theme]}
            </button>
          </li>
        ))}
        <li>
          <button type="button" className="theme-option" onClick={() => void choose(switchToRandomTheme())}>
            <span className="theme-option-dice">
              <DiceIcon />
            </span>
            {t.themePicker.surprise}
          </button>
        </li>
      </ul>

      <MotionChoice />
    </Dialog>
  )
}
