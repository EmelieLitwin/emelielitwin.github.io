import { useTranslation } from '../../hooks/useTranslation'
import './MenuButton.css'

/** Switches between English and Swedish. The label is written in the language it switches to. */
export default function LanguageToggle() {
  const { language, toggleLanguage } = useTranslation()
  const label = language === 'en' ? 'SV: Byt till svenska' : 'EN: Switch to English'

  return (
    <button
      type="button"
      className="menu-button language-toggle"
      onClick={toggleLanguage}
      lang={language === 'en' ? 'sv' : 'en'}
      aria-label={label}
      title={label}
    >
      {language === 'en' ? 'SV' : 'EN'}
    </button>
  )
}
