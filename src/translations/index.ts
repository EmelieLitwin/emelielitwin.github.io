import { en } from './en'
import { sv } from './sv'

export const translations = { en, sv }

export type { Translation } from './en'
export type Language = keyof typeof translations
