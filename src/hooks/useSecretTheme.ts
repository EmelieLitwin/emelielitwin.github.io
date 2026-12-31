import { useEffect, useState } from 'react'
import { setTheme, useTheme } from './useTheme'

/** The hidden themes. Their code is only loaded when somebody finds them. */
export const SECRET_THEMES = {
  sunset: {
    words: ['gta', 'palm', 'sunset', 'miami'],
    link: '#sunset',
    load: () => import('../components/sunset/SunsetTheme'),
  },
  overgrown: {
    words: ['tlou', 'spores', 'firefly', 'lantern'],
    link: '#overgrown',
    load: () => import('../components/overgrown/OvergrownTheme'),
  },
}
type Secret = keyof typeof SECRET_THEMES
const SECRETS = Object.keys(SECRET_THEMES) as Secret[]
const LONGEST_WORD = Math.max(...SECRETS.flatMap((name) => SECRET_THEMES[name].words.map((word) => word.length)))
const KONAMI = 'ArrowUp ArrowUp ArrowDown ArrowDown ArrowLeft ArrowRight ArrowLeft ArrowRight b a'
const KONAMI_LENGTH = KONAMI.split(' ').length

const TAPS = 6
const MAX_PAUSE_MS = 900
const TAP_TARGETS = '.logo, .mobile-unicorn, .hero-visual, .about-image'
const ONE_TAP_TARGET = '.footer-sparkles'
const HOLD_MS = 600

/** m/s², gravity excluded. Walking stays well below this. */
const SHAKE_FORCE = 17
const SHAKE_TURNS = 5
const SHAKE_WINDOW_MS = 1500
const SHAKE_REST_MS = 2500

const activeSecret = () => SECRETS.find((name) => document.documentElement.getAttribute('data-theme') === name)

/**
 * Ways in to the hidden themes:
 * - type one of their words
 * - open the page with their link
 * - sunset: the Konami code, six taps on the unicorn or the portrait, one tap on the
 *   sparkles in the footer, or shake the phone (Android)
 * - overgrown: press and hold the sparkles in the footer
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
    let holdTimer = 0
    let held = false

    const enter = async (name: Secret) => {
      if (activeSecret() === name) return
      try {
        await SECRET_THEMES[name].load()
      } catch {
        return // Offline or a new version was deployed: stay in the current theme
      }
      setJustUnlocked(true)
      setTheme(name)
      window.scrollTo({ top: 0, behavior: 'instant' })
    }

    // Leaves the hidden theme that is on. A word can also lead straight from one to the other
    const toggle = (name: Secret, change = false) => {
      const active = activeSecret()
      if (active && !(change && active !== name)) setTheme('dark')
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
      const found = SECRETS.find((name) => SECRET_THEMES[name].words.some((word) => typed.endsWith(word)))
      if (found) {
        typed = ''
        toggle(found, true)
      }
    }

    const onClick = (e: MouseEvent) => {
      if (!(e.target instanceof Element)) return
      if (e.target.closest(ONE_TAP_TARGET)) {
        if (!held) toggle('sunset')
        held = false
        return
      }
      if (!e.target.closest(TAP_TARGETS)) return
      const now = Date.now()
      taps = now - lastTap < MAX_PAUSE_MS ? taps + 1 : 1
      lastTap = now
      if (taps === TAPS) {
        taps = 0
        toggle('sunset')
      }
    }

    const onPress = (e: PointerEvent) => {
      held = false
      window.clearTimeout(holdTimer)
      if (!(e.target instanceof Element) || !e.target.closest(ONE_TAP_TARGET)) return
      holdTimer = window.setTimeout(() => {
        held = true
        toggle('overgrown', true)
      }, HOLD_MS)
    }

    const onRelease = () => window.clearTimeout(holdTimer)

    // A shake is several hard changes of direction in a short time
    const onMotion = ({ acceleration }: DeviceMotionEvent) => {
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
        toggle('sunset')
      }
    }

    const onHash = () => {
      const found = SECRETS.find((name) => SECRET_THEMES[name].link === window.location.hash)
      if (!found) return
      // Clean the address, so a reload does not force the theme on somebody who left it
      history.replaceState(null, '', window.location.pathname + window.location.search)
      void enter(found)
    }

    // iPhones send no motion events without asking for permission, which is not worth it here
    const canShake = !window.matchMedia('(prefers-reduced-motion: reduce)').matches

    onHash()
    window.addEventListener('keydown', onKey)
    window.addEventListener('click', onClick)
    window.addEventListener('pointerdown', onPress)
    window.addEventListener('pointerup', onRelease)
    window.addEventListener('pointercancel', onRelease)
    window.addEventListener('hashchange', onHash)
    if (canShake) window.addEventListener('devicemotion', onMotion)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('click', onClick)
      window.removeEventListener('pointerdown', onPress)
      window.removeEventListener('pointerup', onRelease)
      window.removeEventListener('pointercancel', onRelease)
      window.clearTimeout(holdTimer)
      window.removeEventListener('hashchange', onHash)
      window.removeEventListener('devicemotion', onMotion)
    }
  }, [])

  return { theme, justUnlocked }
}
