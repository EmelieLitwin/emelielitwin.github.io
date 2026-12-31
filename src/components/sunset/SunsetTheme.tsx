import { useEffect } from 'react'
import '@fontsource-variable/outfit'
import { useTranslation } from '../../hooks/useTranslation'
import SunsetHud from './SunsetHud'
import { FROND_PATHS, TRUNK_PATH } from './palmShape'
import './sunset.css'

const ICON = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 700 700"><defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="#6a1b7a"/><stop offset=".5" stop-color="#e23d84"/><stop offset="1" stop-color="#ffb765"/></linearGradient></defs><rect width="700" height="700" rx="150" fill="url(#g)"/><path transform="translate(50 20)" fill="#0d0616" d="${TRUNK_PATH}${FROND_PATHS.join('')}"/></svg>`

/** The hidden theme. Loaded on demand, see useSecretTheme. */
export default function SunsetTheme({ announce }: { announce: boolean }) {
  const { t } = useTranslation()

  useEffect(() => {
    const icon = document.querySelector<HTMLLinkElement>('link[rel="icon"][type="image/svg+xml"]')
    const original = icon?.getAttribute('href')
    icon?.setAttribute('href', `data:image/svg+xml,${encodeURIComponent(ICON)}`)
    return () => {
      if (original) icon?.setAttribute('href', original)
    }
  }, [])

  return (
    <>
      <SunsetHud />
      {announce && (
        <p className="visually-hidden" role="status">
          {t.sunset.unlocked}
        </p>
      )}
    </>
  )
}
