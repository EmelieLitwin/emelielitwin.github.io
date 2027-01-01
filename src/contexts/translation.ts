import { createContext } from 'react'
import type { Language, Translation } from '../translations'

interface TranslationContextType {
  t: Translation
  language: Language
  toggleLanguage: () => void
}

export const TranslationContext = createContext<TranslationContextType | undefined>(undefined)
