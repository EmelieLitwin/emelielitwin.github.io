import { useSyncExternalStore } from 'react'
import { readStorage, writeStorage } from '../utils/storage'

const systemPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
const isPaused = () => document.documentElement.dataset.motion === 'paused'

/** False when the visitor has paused the animations, or asked the whole device for less motion. */
export const isMotionAllowed = () => !systemPreference.matches && !isPaused()

// The data-motion attribute on <html> is the single source of truth, so CSS can use it too.
if (readStorage('motion') === 'paused') document.documentElement.dataset.motion = 'paused'

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange)
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-motion'] })
  systemPreference.addEventListener('change', onChange)
  return () => {
    observer.disconnect()
    systemPreference.removeEventListener('change', onChange)
  }
}

function togglePause() {
  const next = isPaused() ? 'running' : 'paused'
  document.documentElement.dataset.motion = next
  writeStorage('motion', next)
}

export function useMotion() {
  return {
    motionAllowed: useSyncExternalStore(subscribe, isMotionAllowed),
    systemReducesMotion: useSyncExternalStore(subscribe, () => systemPreference.matches),
    togglePause,
  }
}
