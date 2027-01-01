import { useSyncExternalStore } from 'react'
import { getHiddenTheme, isHiddenTheme, loadHiddenTheme, type HiddenThemeName } from '../themes/registry'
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

/** Hidden themes have to be loaded first, see loadHiddenTheme. */
export function setTheme(next: Theme) {
  document.documentElement.setAttribute('data-theme', next)
  writeStorage('theme', next)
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
