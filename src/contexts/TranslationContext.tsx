import { useEffect, useState, type ReactNode } from 'react'
import { translations, type Language } from '../translations/translations'
import { readStorage, writeStorage } from '../utils/storage'
import { TranslationContext } from './translation'

/** A saved choice wins. Otherwise Swedish browsers get Swedish and all others English. */
function getInitialLanguage(): Language {
  const saved = readStorage('language')
  if (saved === 'en' || saved === 'sv') return saved
  return navigator.language.toLowerCase().startsWith('sv') ? 'sv' : 'en'
}

export function TranslationProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(getInitialLanguage)

  useEffect(() => {
    document.documentElement.lang = language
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
