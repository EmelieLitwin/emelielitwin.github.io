import { createContext } from 'react'
import { translations, type Language } from '../translations/translations'

export interface TranslationContextType {
  t: typeof translations.en | typeof translations.sv
  language: Language
  toggleLanguage: () => void
}

export const TranslationContext = createContext<TranslationContextType | undefined>(undefined)
