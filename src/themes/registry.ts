import type { HiddenTheme } from './types'
// Always loaded, so that it comes before the styles of each theme
import './shared.css'

interface Entry {
  /** Words to type anywhere on the page. */
  words: string[]
  /** Stands in the footer, and is the way in on a phone. */
  emoji: string
  load: () => Promise<{ default: HiddenTheme }>
}

/** The hidden themes, in the order their emojis have in the footer. Their code is only loaded when needed. */
const THEMES = {
  valentine: {
    words: ['love', 'valentine', 'hjärta', 'kärlek'],
    emoji: '☕',
    load: () => import('./valentine'),
  },
  boba: { words: ['boba', 'bubble', 'bubbel'], emoji: '🧋', load: () => import('./boba') },
  trek: { words: ['trek', 'engage'], emoji: '🖖', load: () => import('./trek') },
  space: { words: ['space', 'rymd', 'rocket', 'raket'], emoji: '🚀', load: () => import('./space') },
  sunset: { words: ['gta', 'palm', 'sunset', 'miami'], emoji: '✨', load: () => import('./sunset') },
} satisfies Record<string, Entry>

export type HiddenThemeName = keyof typeof THEMES

export const HIDDEN_THEMES: Record<HiddenThemeName, Entry> = THEMES
export const HIDDEN_THEME_NAMES = Object.keys(THEMES) as HiddenThemeName[]

export const isHiddenTheme = (name: string | null | undefined): name is HiddenThemeName =>
  HIDDEN_THEME_NAMES.some((hidden) => hidden === name)

const loaded = new Map<string, HiddenTheme>()

/** Fetches the code of a hidden theme. Has to be done before the page switches to it. */
export async function loadHiddenTheme(name: HiddenThemeName) {
  if (loaded.has(name)) return
  const module = await HIDDEN_THEMES[name].load()
  loaded.set(name, module.default)
}

/** The parts of a hidden theme, or nothing for the dark and the light one. */
export const getHiddenTheme = (name: string) => loaded.get(name)
