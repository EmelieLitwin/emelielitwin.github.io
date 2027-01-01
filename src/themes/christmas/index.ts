import '@fontsource/berkshire-swash'
import '@fontsource-variable/outfit'
import './christmas.css'
import type { HiddenTheme } from '../types'
import BaubleMark from './BaubleMark'
import ChristmasEffects from './ChristmasEffects'
import ChristmasField from './ChristmasField'
import LogoStar from './LogoStar'
import SnowyEvening from './SnowyEvening'
import icon from './icon'
import portrait from './portrait.webp'

/** A Swedish Christmas in the snow. A bullfinch lights the string of lights beside the jobs. */
export default {
  Hero: SnowyEvening,
  Logo: LogoStar,
  Effects: ChristmasEffects,
  JobMark: BaubleMark,
  FooterExtra: ChristmasField,
  portrait,
  icon,
} satisfies HiddenTheme
