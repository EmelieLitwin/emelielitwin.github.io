import '@fontsource-variable/unbounded'
import '@fontsource-variable/outfit'
import './space.css'
import type { HiddenTheme } from '../types'
import LogoRocket from './LogoRocket'
import MoonLanding from './MoonLanding'
import PlanetMark from './PlanetMark'
import PlanetScene from './PlanetScene'
import SpaceEffects from './SpaceEffects'
import portrait from './portrait.webp'

/** A journey through space. A rocket passes a planet for every job, and lands on the moon at the end. */
export default {
  Hero: PlanetScene,
  Logo: LogoRocket,
  Effects: SpaceEffects,
  JobMark: PlanetMark,
  FooterExtra: MoonLanding,
  portrait,
  icon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect width="48" height="48" rx="11" fill="#15123f"/><circle cx="24" cy="24" r="12" fill="#ff8f6b"/><path d="M4 30A21 6 -18 0 0 44 18" fill="none" stroke="#ffd56b" stroke-width="4" stroke-linecap="round"/></svg>',
} satisfies HiddenTheme
