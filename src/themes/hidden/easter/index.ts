import '@fontsource-variable/grandstander'
import '@fontsource-variable/outfit'
import './easter.css'
import type { HiddenTheme } from '../types'
import EasterEffects from './EasterEffects'
import FlowerMark from './FlowerMark'
import HatchingEgg from './HatchingEgg'
import LogoChick from './LogoChick'
import Meadow from './Meadow'
import icon from './icon'
import portrait from './portrait.webp'

/** Easter. A chick in a painted egg, and a hare that has hidden eggs in the grass. */
export default {
  Hero: HatchingEgg,
  Logo: LogoChick,
  Effects: EasterEffects,
  JobMark: FlowerMark,
  FooterExtra: Meadow,
  portrait,
  icon,
} satisfies HiddenTheme
