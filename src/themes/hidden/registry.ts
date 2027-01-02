import {
  christmasEve,
  easterSunday,
  halloween,
  isInSeason,
  midsummerEve,
  newYearsEve,
  valentinesDay,
  type Holiday,
} from './season'
import type { HiddenTheme } from './types'
// Always loaded, so that it comes before the styles of each theme
import './shared.css'

interface Entry {
  /** Words to type anywhere on the page. */
  words: string[]
  load: () => Promise<{ default: HiddenTheme }>
  /** The random button only picks the theme around this day. It can always be found in other ways. */
  holiday?: Holiday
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
  arcade: {
    words: ['arcade', 'arkad', 'spelhall', 'pixel', 'insert coin'],
    load: () => import('./arcade'),
  },
  funfair: {
    words: ['tivoli', 'funfair', 'carnival', 'cirkus', 'circus', 'popcorn', 'karusell'],
    load: () => import('./funfair'),
  },
  trek: { words: ['trek', 'engage'], load: () => import('./trek') },
  valentine: {
    words: ['love', 'valentine', 'hjärta', 'kärlek'],
    load: () => import('./valentine'),
    holiday: valentinesDay,
  },
  easter: { words: ['easter', 'påsk', 'kyckling'], load: () => import('./easter'), holiday: easterSunday },
  midsummer: {
    words: ['midsommar', 'midsummer', 'björk', 'jordgubb'],
    load: () => import('./midsummer'),
    holiday: midsummerEve,
  },
  halloween: {
    words: ['halloween', 'pumpa', 'pumpkin', 'spöke', 'ghost'],
    load: () => import('./halloween'),
    holiday: halloween,
  },
  christmas: {
    words: ['christmas', 'xmas', 'tomte', 'julgran', 'god jul', 'lucia'],
    load: () => import('./christmas'),
    holiday: christmasEve,
  },
  newyear: {
    words: ['newyear', 'new year', 'nyår', 'champagne', 'fyrverkeri', 'firework'],
    load: () => import('./newyear'),
    holiday: newYearsEve,
  },
} satisfies Record<string, Entry>

export type HiddenThemeName = keyof typeof THEMES

export const HIDDEN_THEMES: Record<HiddenThemeName, Entry> = THEMES
export const HIDDEN_THEME_NAMES = Object.keys(THEMES) as HiddenThemeName[]

export const isHiddenTheme = (name: string | null | undefined): name is HiddenThemeName =>
  HIDDEN_THEME_NAMES.some((hidden) => hidden === name)

/** The themes that the random button can pick today. */
export const getThemesInSeason = () =>
  HIDDEN_THEME_NAMES.filter((name) => {
    const { holiday } = HIDDEN_THEMES[name]
    return !holiday || isInSeason(holiday)
  })

const loaded = new Map<string, HiddenTheme>()

/** Fetches the code of a hidden theme. Has to be done before the page switches to it. */
export async function loadHiddenTheme(name: HiddenThemeName) {
  if (loaded.has(name)) return
  const module = await HIDDEN_THEMES[name].load()
  loaded.set(name, module.default)
}

/** The parts of a hidden theme, or nothing for the dark and the light one. */
export const getHiddenTheme = (name: string) => loaded.get(name)
