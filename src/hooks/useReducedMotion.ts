import { useSyncExternalStore } from 'react'
import { writeStorage } from '../utils/storage'

const device = window.matchMedia('(prefers-reduced-motion: reduce)')
const page = document.documentElement

/** True when the device asks for less motion. The page can not say no to that. */
const deviceWantsLess = () => device.matches

/** True when the visitor has asked for less motion, on the device or in the theme picker. */
export const prefersReducedMotion = () => deviceWantsLess() || page.dataset.motion === 'less'

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange)
  observer.observe(page, { attributes: true, attributeFilter: ['data-motion'] })
  device.addEventListener('change', onChange)
  return () => {
    observer.disconnect()
    device.removeEventListener('change', onChange)
  }
}

export function useReducedMotion() {
  return useSyncExternalStore(subscribe, prefersReducedMotion)
}

export function useDeviceWantsLessMotion() {
  return useSyncExternalStore(subscribe, deviceWantsLess)
}

/** The data-motion attribute on <html> holds the choice. index.html sets it before first paint. */
export function chooseLessMotion(less: boolean) {
  if (less) page.dataset.motion = 'less'
  else delete page.dataset.motion
  writeStorage('motion', less ? 'less' : 'full')
}
