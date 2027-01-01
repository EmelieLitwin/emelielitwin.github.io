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

/** A Swedish Christmas in the snow. The lights beside the jobs turn on as you scroll. */
export default {
  Hero: SnowyEvening,
  Logo: LogoStar,
  Effects: ChristmasEffects,
  JobMark: BaubleMark,
  FooterExtra: ChristmasField,
  portrait,
  icon,
} satisfies HiddenTheme
