import { useEffect, useState } from 'react'
import { prefersReducedMotion } from './useReducedMotion'
import { setTheme, useTheme } from './useTheme'

const WORDS = ['gta', 'palm', 'sunset', 'miami']
const LONGEST_WORD = Math.max(...WORDS.map((word) => word.length))
const KONAMI = 'ArrowUp ArrowUp ArrowDown ArrowDown ArrowLeft ArrowRight ArrowLeft ArrowRight b a'
const KONAMI_LENGTH = KONAMI.split(' ').length

const TAPS = 6
const MAX_PAUSE_MS = 900
const TAP_TARGETS = '.logo, .mobile-unicorn, .hero-visual, .about-image'
const ONE_TAP_TARGET = '.footer-sparkles'

const LINK = '#sunset'

/** m/s², gravity excluded. Walking stays well below this. */
const SHAKE_FORCE = 17
const SHAKE_TURNS = 5
const SHAKE_WINDOW_MS = 1500
const SHAKE_REST_MS = 2500

export const loadSunset = () => import('../components/sunset/SunsetTheme')

const isSunset = () => document.documentElement.getAttribute('data-theme') === 'sunset'

/**
 * Ways in to the hidden sunset theme:
 * - type one of WORDS, or the Konami code
 * - tap the unicorn or the portrait six times, or the sparkles in the footer once
 * - shake the phone (Android)
 * - open the page with #sunset
 *
 * All but the link also lead back out, and so does the theme button.
 */
export function useSecretTheme() {
  const { theme } = useTheme()
  const [justUnlocked, setJustUnlocked] = useState(false)

  useEffect(() => {
    let typed = ''
    let keys: string[] = []
    let taps = 0
    let lastTap = 0
    let turns: number[] = []
    let lastDirection = 0
    let lastShake = 0

    const enter = async () => {
      if (isSunset()) return
      try {
        await loadSunset()
      } catch {
        return // Offline or a new version was deployed: stay in the current theme
      }
      setJustUnlocked(true)
      setTheme('sunset')
      window.scrollTo({ top: 0, behavior: 'instant' })
    }

    const toggle = () => {
      if (isSunset()) setTheme('dark')
      else void enter()
    }

    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return

      keys = [...keys, e.key.length === 1 ? e.key.toLowerCase() : e.key].slice(-KONAMI_LENGTH)
      if (keys.join(' ') === KONAMI) {
        keys = []
        typed = ''
        toggle()
        return
      }

      if (e.key.length !== 1) return
      typed = (typed + e.key.toLowerCase()).slice(-LONGEST_WORD)
      if (WORDS.some((word) => typed.endsWith(word))) {
        typed = ''
        toggle()
      }
    }

    const onClick = (e: MouseEvent) => {
      if (!(e.target instanceof Element)) return
      if (e.target.closest(ONE_TAP_TARGET)) {
        toggle()
        return
      }
      if (!e.target.closest(TAP_TARGETS)) return
      const now = Date.now()
      taps = now - lastTap < MAX_PAUSE_MS ? taps + 1 : 1
      lastTap = now
      if (taps === TAPS) {
        taps = 0
        toggle()
      }
    }

    // A shake is several hard changes of direction in a short time.
    // iPhones only send these events after asking for permission, which is not worth it here
    const onMotion = ({ acceleration }: DeviceMotionEvent) => {
      if (prefersReducedMotion()) return
      const { x, y } = acceleration ?? {}
      if (x == null || y == null) return
      const force = Math.abs(x) > Math.abs(y) ? x : y
      if (Math.abs(force) < SHAKE_FORCE) return
      const now = Date.now()
      const direction = Math.sign(force)
      if (direction === lastDirection || now - lastShake < SHAKE_REST_MS) return
      lastDirection = direction
      turns = [...turns.filter((time) => now - time < SHAKE_WINDOW_MS), now]
      if (turns.length >= SHAKE_TURNS) {
        turns = []
        lastShake = now
        toggle()
      }
    }

    const onHash = () => {
      if (window.location.hash !== LINK) return
      // Clean the address, so a reload does not force the theme on somebody who left it
      history.replaceState(null, '', window.location.pathname + window.location.search)
      void enter()
    }

    onHash()
    window.addEventListener('keydown', onKey)
    window.addEventListener('click', onClick)
    window.addEventListener('hashchange', onHash)
    window.addEventListener('devicemotion', onMotion)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('click', onClick)
      window.removeEventListener('hashchange', onHash)
      window.removeEventListener('devicemotion', onMotion)
    }
  }, [])

  return { isSunset: theme === 'sunset', justUnlocked }
}
