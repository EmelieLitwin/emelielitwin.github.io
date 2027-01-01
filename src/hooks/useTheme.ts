import { useSyncExternalStore } from 'react'
import {
  getHiddenTheme,
  getThemesInSeason,
  isHiddenTheme,
  loadHiddenTheme,
  type HiddenThemeName,
} from '../themes/registry'
import { writeStorage } from '../utils/storage'

export type Theme = 'dark' | 'light' | HiddenThemeName

const readName = () => document.documentElement.getAttribute('data-theme')

// The data-theme attribute on <html> is the single source of truth.
// index.html sets it before first paint.
function getTheme(): Theme {
  const name = readName()
  return name === 'light' || isHiddenTheme(name) ? name : 'dark'
}

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange)
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
  return () => observer.disconnect()
}

let changed = false

/** False until the visitor changes the theme. */
export const hasChangedTheme = () => changed

function setTheme(next: Theme) {
  changed = true
  document.documentElement.setAttribute('data-theme', next)
  writeStorage('theme', next)
}

/** Loads the theme if it is a hidden one, and shows it from the top of the page. */
export async function switchTheme(next: Theme) {
  if (next === getTheme()) return
  try {
    if (isHiddenTheme(next)) await loadHiddenTheme(next)
  } catch {
    return // Offline, or a new version was deployed: stay in the current theme
  }
  setTheme(next)
  window.scrollTo({ top: 0, behavior: 'instant' })
}

/** One of the hidden themes, but not the one that is on already, or one for another time of the year. */
export function switchToRandomTheme() {
  const others = getThemesInSeason().filter((name) => name !== getTheme())
  return switchTheme(others[Math.floor(Math.random() * others.length)])
}

/** Makes sure that the theme the page starts in can be used. Runs before the first render. */
export async function prepareTheme() {
  let theme = getTheme()
  if (isHiddenTheme(theme)) {
    try {
      await loadHiddenTheme(theme)
    } catch {
      theme = 'dark' // Offline, or a new version was deployed
    }
  }
  if (theme !== readName()) document.documentElement.setAttribute('data-theme', theme)
}

function toggleTheme() {
  setTheme(getTheme() === 'dark' ? 'light' : 'dark')
}

export function useTheme() {
  const theme = useSyncExternalStore(subscribe, getTheme)
  return { theme, hidden: getHiddenTheme(theme), toggleTheme }
}
