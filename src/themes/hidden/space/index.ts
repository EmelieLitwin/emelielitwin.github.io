import '@fontsource-variable/unbounded'
import '@fontsource-variable/outfit'
import './space.css'
import type { HiddenTheme } from '../types'
import LogoRocket from './LogoRocket'
import MoonLanding from './MoonLanding'
import PlanetMark from './PlanetMark'
import PlanetScene from './PlanetScene'
import SpaceEffects from './SpaceEffects'
import icon from './icon'
import portrait from './portrait.webp'

/** A journey through space. A rocket passes a planet for every job, and lands on the moon at the end. */
export default {
  Hero: PlanetScene,
  Logo: LogoRocket,
  Effects: SpaceEffects,
  JobMark: PlanetMark,
  FooterExtra: MoonLanding,
  portrait,
  icon,
} satisfies HiddenTheme
