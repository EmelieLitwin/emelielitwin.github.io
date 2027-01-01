import { useSyncExternalStore } from 'react'
import { writeStorage } from '../utils/storage'

const THEMES = ['dark', 'light', 'sunset', 'valentine', 'boba', 'trek'] as const

export type Theme = (typeof THEMES)[number]

// The data-theme attribute on <html> is the single source of truth.
// index.html sets it before first paint.
function getTheme(): Theme {
  const theme = document.documentElement.getAttribute('data-theme')
  return THEMES.find((name) => name === theme) ?? 'dark'
}

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange)
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
  return () => observer.disconnect()
}

export function setTheme(next: Theme) {
  document.documentElement.setAttribute('data-theme', next)
  writeStorage('theme', next)
}

function toggleTheme() {
  setTheme(getTheme() === 'dark' ? 'light' : 'dark')
}

export function useTheme() {
  return { theme: useSyncExternalStore(subscribe, getTheme), toggleTheme }
}
