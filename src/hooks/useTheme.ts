import { useSyncExternalStore } from 'react'
import { writeStorage } from '../utils/storage'

export type Theme = 'dark' | 'light'

// The data-theme attribute on <html> is the single source of truth.
// index.html sets it before first paint.
function getTheme(): Theme {
  return document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark'
}

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange)
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
  return () => observer.disconnect()
}

function toggleTheme() {
  const next: Theme = getTheme() === 'dark' ? 'light' : 'dark'
  document.documentElement.setAttribute('data-theme', next)
  writeStorage('theme', next)
}

export function useTheme() {
  return { theme: useSyncExternalStore(subscribe, getTheme), toggleTheme }
}
