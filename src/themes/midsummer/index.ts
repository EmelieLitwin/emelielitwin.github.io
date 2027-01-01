import '@fontsource/bree-serif'
import '@fontsource-variable/outfit'
import './midsummer.css'
import type { HiddenTheme } from '../types'
import EveningMeadow from './EveningMeadow'
import FlowerMark from './FlowerMark'
import LogoWreath from './LogoWreath'
import MidsummerEffects from './MidsummerEffects'
import MidsummerPole from './MidsummerPole'
import icon from './icon'
import portrait from './portrait.webp'

/** A Swedish midsummer. Birches stand around the pole, and a bumblebee visits the flowers beside the jobs. */
export default {
  Hero: MidsummerPole,
  Logo: LogoWreath,
  Effects: MidsummerEffects,
  JobMark: FlowerMark,
  FooterExtra: EveningMeadow,
  portrait,
  icon,
} satisfies HiddenTheme
