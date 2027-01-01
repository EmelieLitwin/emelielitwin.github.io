import { useEffect, useState, type ReactNode } from 'react'
import { translations, type Language } from '../translations/translations'
import { readStorage, writeStorage } from '../utils/storage'
import { TranslationContext } from './translation'

/** English is the default. A choice made with the language button is remembered. */
function getInitialLanguage(): Language {
  return readStorage('language') === 'sv' ? 'sv' : 'en'
}

export function TranslationProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(getInitialLanguage)

  useEffect(() => {
    document.documentElement.lang = language
    document.title = translations[language].a11y.pageTitle
  }, [language])

  const toggleLanguage = () => {
    const next = language === 'en' ? 'sv' : 'en'
    setLanguage(next)
    writeStorage('language', next)
  }

  return (
    <TranslationContext.Provider value={{ t: translations[language], language, toggleLanguage }}>
      {children}
    </TranslationContext.Provider>
  )
}
