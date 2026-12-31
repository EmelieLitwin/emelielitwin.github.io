import { useEffect, useState } from 'react'
import '@fontsource/bowlby-one/latin-400.css'
import '@fontsource/yellowtail/latin-400.css'
import '@fontsource-variable/outfit'
import { useTranslation } from '../../hooks/useTranslation'
import Palm from './Palm'
import SunsetHud from './SunsetHud'
import SunsetScene from './SunsetScene'
import './sunset.css'

const PALM_ICON =
  "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🌴</text></svg>"

/** The hidden theme. Loaded on demand, see useSecretTheme. */
export default function SunsetTheme({ showIntro }: { showIntro: boolean }) {
  const { t } = useTranslation()
  const [intro, setIntro] = useState(showIntro)

  useEffect(() => {
    const icon = document.querySelector<HTMLLinkElement>('link[rel="icon"][type="image/svg+xml"]')
    const original = icon?.getAttribute('href')
    icon?.setAttribute('href', PALM_ICON)
    return () => {
      if (original) icon?.setAttribute('href', original)
    }
  }, [])

  useEffect(() => {
    if (!intro) return
    const timer = window.setTimeout(() => setIntro(false), 3000)
    return () => window.clearTimeout(timer)
  }, [intro])

  return (
    <>
      <SunsetScene />
      <SunsetHud />
      {showIntro && (
        <p className="visually-hidden" role="status">
          {t.sunset.unlocked}
        </p>
      )}
      {intro && (
        <div className="sunset-intro" aria-hidden="true">
          <div className="intro-sun" />
          <Palm className="intro-palm" />
          <p className="intro-title">
            <span className="intro-script">{t.sunset.introScript}</span>
            <span className="intro-name">{t.sunset.introName}</span>
          </p>
        </div>
      )}
    </>
  )
}
