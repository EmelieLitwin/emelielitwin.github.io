import '@fontsource-variable/grandstander'
import '@fontsource-variable/outfit'
import './easter.css'
import type { HiddenTheme } from '../types'
import EasterEffects from './EasterEffects'
import EggMark from './EggMark'
import HatchingEgg from './HatchingEgg'
import LogoChick from './LogoChick'
import Meadow from './Meadow'
import icon from './icon'
import portrait from './portrait.webp'

/** Easter. A chick in a painted egg, and a hare that hides eggs beside the jobs. */
export default {
  Hero: HatchingEgg,
  Logo: LogoChick,
  Effects: EasterEffects,
  JobMark: EggMark,
  FooterExtra: Meadow,
  portrait,
  icon,
} satisfies HiddenTheme
