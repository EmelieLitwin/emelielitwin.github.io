import '@fontsource/righteous'
import '@fontsource-variable/outfit'
import './ski.css'
import type { HiddenTheme } from '../types'
import Gondola from './Gondola'
import LogoGondola from './LogoGondola'
import SkiEffects from './SkiEffects'
import SlalomFlag from './SlalomFlag'
import Valley from './Valley'
import icon from './icon'
import portrait from './portrait.webp'

/** A day on the slopes. Up with the cable car, and down past the jobs on skis. */
export default {
  Hero: Gondola,
  Logo: LogoGondola,
  Effects: SkiEffects,
  JobMark: SlalomFlag,
  FooterExtra: Valley,
  portrait,
  icon,
} satisfies HiddenTheme
