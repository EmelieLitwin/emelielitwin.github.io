import { useEffect, useState } from 'react'
import { prefersReducedMotion } from './useReducedMotion'
import { setTheme } from './useTheme'
import {
  HIDDEN_THEME_NAMES as NAMES,
  HIDDEN_THEMES,
  isHiddenTheme,
  loadHiddenTheme,
  type HiddenThemeName,
} from '../themes/registry'

const LONGEST_WORD = Math.max(
  ...NAMES.flatMap((name) => HIDDEN_THEMES[name].words.map((word) => word.length)),
)
const KONAMI = 'ArrowUp ArrowUp ArrowDown ArrowDown ArrowLeft ArrowRight ArrowLeft ArrowRight b a'
const KONAMI_LENGTH = KONAMI.split(' ').length

const TAPS = 6
const MAX_PAUSE_MS = 900
const TAP_TARGETS = '.logo, .mobile-unicorn, .hero-visual, .about-image'

/** m/s², gravity excluded. Walking stays well below this. */
const SHAKE_FORCE = 17
const SHAKE_TURNS = 5
const SHAKE_WINDOW_MS = 1500
const SHAKE_REST_MS = 2500

const findActive = () => NAMES.find((name) => document.documentElement.getAttribute('data-theme') === name)

/**
 * Ways in to the hidden themes:
 * - type one of their words
 * - tap their emoji in the footer
 * - open the page with their name as the link, for example #sunset
 * - sunset only: the Konami code, six taps on the unicorn or the portrait, or shake the phone (Android)
 *
 * All but the link also lead back out, and so does the theme button.
 * The Valentine theme also comes out by itself on 14 February, see index.html.
 */
export function useThemeUnlock() {
  const [justUnlocked, setJustUnlocked] = useState(false)

  useEffect(() => {
    let typed = ''
    let keys: string[] = []
    let taps = 0
    let lastTap = 0
    let turns: number[] = []
    let lastDirection = 0
    let lastShake = 0

    const enter = async (name: HiddenThemeName) => {
      if (findActive() === name) return
      try {
        await loadHiddenTheme(name)
      } catch {
        return // Offline or a new version was deployed: stay in the current theme
      }
      setJustUnlocked(true)
      setTheme(name)
      window.scrollTo({ top: 0, behavior: 'instant' })
    }

    const toggle = (name: HiddenThemeName) => {
      if (findActive() === name) setTheme('dark')
      else void enter(name)
    }

    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return

      keys = [...keys, e.key.length === 1 ? e.key.toLowerCase() : e.key].slice(-KONAMI_LENGTH)
      if (keys.join(' ') === KONAMI) {
        keys = []
        typed = ''
        toggle('sunset')
        return
      }

      if (e.key.length !== 1) return
      typed = (typed + e.key.toLowerCase()).slice(-LONGEST_WORD)
      const found = NAMES.find((name) => HIDDEN_THEMES[name].words.some((word) => typed.endsWith(word)))
      if (found) {
        typed = ''
        toggle(found)
      }
    }

    const onClick = (e: MouseEvent) => {
      const { target } = e
      if (!(target instanceof Element)) return
      const found = target.closest<HTMLElement>('[data-unlocks]')?.dataset.unlocks
      if (isHiddenTheme(found)) {
        toggle(found)
        return
      }
      if (!target.closest(TAP_TARGETS)) return
      const now = Date.now()
      taps = now - lastTap < MAX_PAUSE_MS ? taps + 1 : 1
      lastTap = now
      if (taps === TAPS) {
        taps = 0
        toggle(findActive() ?? 'sunset')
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
        toggle(findActive() ?? 'sunset')
      }
    }

    const onHash = () => {
      const found = NAMES.find((name) => `#${name}` === window.location.hash)
      if (!found) return
      // Clean the address, so a reload does not force the theme on somebody who left it
      history.replaceState(null, '', window.location.pathname + window.location.search)
      void enter(found)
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

  return justUnlocked
}
