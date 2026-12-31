import { useSyncExternalStore } from 'react'
import { writeStorage } from '../utils/storage'

export type Theme = 'dark' | 'light' | 'sunset' | 'overgrown'

// The data-theme attribute on <html> is the single source of truth.
// index.html sets it before first paint.
function getTheme(): Theme {
  const theme = document.documentElement.getAttribute('data-theme')
  return theme === 'light' || theme === 'sunset' || theme === 'overgrown' ? theme : 'dark'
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
