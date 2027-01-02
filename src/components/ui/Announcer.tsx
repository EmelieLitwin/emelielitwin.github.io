import { useState } from 'react'
import { isHiddenTheme } from '../../themes/hidden/registry'
import { useTheme } from '../../hooks/useTheme'
import { useTranslation } from '../../hooks/useTranslation'

/**
 * Tells screen readers what the eye can see: that the theme or the language has changed. It is on the page
 * from the start and empty, since many screen readers only notice changes in a region that they know of.
 */
export default function Announcer() {
  const { theme } = useTheme()
  const { t, language } = useTranslation()
  const [known, setKnown] = useState({ theme, language })
  const [message, setMessage] = useState('')

  if (theme !== known.theme || language !== known.language) {
    setKnown({ theme, language })
    if (language !== known.language) setMessage(t.a11y.languageOn)
    else setMessage(isHiddenTheme(theme) ? t.themePicker.unlocked[theme] : t.a11y.themeOn[theme])
  }

  return (
    <p className="visually-hidden" role="status">
      {message}
    </p>
  )
}
