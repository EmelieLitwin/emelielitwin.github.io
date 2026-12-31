import { useEffect, useState } from 'react'
import { setTheme, useTheme } from './useTheme'

const CODE = 'gta'
const TAPS = 6
const MAX_PAUSE_MS = 900
const TAP_TARGETS = '.logo, .mobile-unicorn, .hero-visual'

export const loadSunset = () => import('../components/sunset/SunsetTheme')

/**
 * The way in to the hidden sunset theme: type "gta", or tap the unicorn six times.
 * The same trick leads back out, and so does the theme button.
 */
export function useSecretTheme() {
  const { theme } = useTheme()
  const [justUnlocked, setJustUnlocked] = useState(false)

  useEffect(() => {
    let typed = ''
    let taps = 0
    let lastTap = 0

    const toggle = async () => {
      if (document.documentElement.getAttribute('data-theme') === 'sunset') {
        setTheme('dark')
        return
      }
      try {
        await loadSunset()
      } catch {
        return // Offline or a new version was deployed: stay in the current theme
      }
      setJustUnlocked(true)
      setTheme('sunset')
      window.scrollTo({ top: 0, behavior: 'instant' })
    }

    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || e.key.length !== 1) return
      typed = (typed + e.key.toLowerCase()).slice(-CODE.length)
      if (typed === CODE) {
        typed = ''
        void toggle()
      }
    }

    const onClick = (e: MouseEvent) => {
      if (!(e.target instanceof Element) || !e.target.closest(TAP_TARGETS)) return
      const now = Date.now()
      taps = now - lastTap < MAX_PAUSE_MS ? taps + 1 : 1
      lastTap = now
      if (taps === TAPS) {
        taps = 0
        void toggle()
      }
    }

    window.addEventListener('keydown', onKey)
    window.addEventListener('click', onClick)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('click', onClick)
    }
  }, [])

  return { isSunset: theme === 'sunset', justUnlocked }
}
