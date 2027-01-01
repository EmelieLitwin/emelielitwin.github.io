import { useEffect } from 'react'
import '@fontsource-variable/outfit'
import { useTranslation } from '../../hooks/useTranslation'
import SunsetHud from './SunsetHud'
import SunsetRoute from './SunsetRoute'
import { getPalm } from './palmShape'
import './sunset.css'

const palm = getPalm('small')
const ICON = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1040 1040"><defs><linearGradient id="g" x2="0" y2="1"><stop stop-color="#3b63d6"/><stop offset=".3" stop-color="#9b55c6"/><stop offset=".55" stop-color="#f648ac"/><stop offset=".8" stop-color="#eb6a7c"/><stop offset="1" stop-color="#e28f48"/></linearGradient></defs><rect width="1040" height="1040" rx="220" fill="url(#g)"/><path transform="translate(148 30)" d="${palm.trunk}${palm.fronds.join('')}"/></svg>`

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
      <SunsetRoute />
      {announce && (
        <p className="visually-hidden" role="status">
          {t.sunset.unlocked}
        </p>
      )}
    </>
  )
}
