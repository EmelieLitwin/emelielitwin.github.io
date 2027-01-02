import '@fontsource/shrikhand'
import '@fontsource-variable/outfit'
import './funfair.css'
import type { HiddenTheme } from '../types'
import FerrisWheel from './FerrisWheel'
import FunfairEffects from './FunfairEffects'
import StarMark from './StarMark'
import icon from './icon'
import portrait from './portrait.webp'

/** An evening at the funfair. The jobs are tickets, the skills are tents and the degrees are hot-air balloons. */
export default {
  Hero: FerrisWheel,
  Effects: FunfairEffects,
  JobMark: StarMark,
  portrait,
  icon,
} satisfies HiddenTheme
