import '@fontsource-variable/outfit'
import './sunset.css'
import type { HiddenTheme } from '../types'
import { HeroPalm, LogoPalm } from './Palm'
import PeekingFlamingo from './PeekingFlamingo'
import SunsetEffects from './SunsetEffects'
import MapIcon from './MapIcon'
import { LETTERS } from './letterShapes'
import icon from './icon'
import portrait from './portrait.webp'

/** A palm in the sunset. The jobs are missions on a drive through life. */
export default {
  Hero: HeroPalm,
  Logo: LogoPalm,
  Effects: SunsetEffects,
  AboutExtra: PeekingFlamingo,
  JobMark: MapIcon,
  /** On the stamps of the postcards */
  shape: (index) => LETTERS[index],
  oldestJobFirst: true,
  portrait,
  icon,
} satisfies HiddenTheme
