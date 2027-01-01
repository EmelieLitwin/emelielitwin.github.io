import type { HiddenTheme } from './types'
// Always loaded, so that it comes before the styles of each theme
import './shared.css'

interface Entry {
  /** Words to type anywhere on the page. */
  words: string[]
  load: () => Promise<{ default: HiddenTheme }>
}

/** The hidden themes. Their code is only loaded when needed. */
const THEMES = {
  space: { words: ['space', 'rymd', 'rocket', 'raket'], load: () => import('./space') },
  sushi: { words: ['sushi', 'maki', 'nigiri', 'wasabi'], load: () => import('./sushi') },
  icecream: {
    words: ['icecream', 'ice cream', 'glass', 'strössel', 'sprinkle'],
    load: () => import('./icecream'),
  },
  beach: { words: ['beach', 'strand', 'flamingo'], load: () => import('./beach') },
  bricks: { words: ['lego', 'bricks', 'klossar'], load: () => import('./bricks') },
  ski: { words: ['skidor', 'skiing', 'slalom', 'snow', 'snö'], load: () => import('./ski') },
  sunset: { words: ['gta', 'palm', 'sunset', 'miami'], load: () => import('./sunset') },
  boba: { words: ['boba', 'bubble', 'bubbel'], load: () => import('./boba') },
  trek: { words: ['trek', 'engage'], load: () => import('./trek') },
  valentine: { words: ['love', 'valentine', 'hjärta', 'kärlek'], load: () => import('./valentine') },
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
