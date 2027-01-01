import '@fontsource-variable/grenze-gotisch'
import '@fontsource-variable/outfit'
import './halloween.css'
import type { HiddenTheme } from '../types'
import Graveyard from './Graveyard'
import HalloweenEffects from './HalloweenEffects'
import LogoPumpkin from './LogoPumpkin'
import PumpkinMark from './PumpkinMark'
import PumpkinScene from './PumpkinScene'
import icon from './icon'
import portrait from './portrait.webp'

/** Halloween. A ghost lights the lanterns beside the jobs, and the dead climb out of their graves at the bottom. */
export default {
  Hero: PumpkinScene,
  Logo: LogoPumpkin,
  Effects: HalloweenEffects,
  JobMark: PumpkinMark,
  FooterExtra: Graveyard,
  portrait,
  icon,
} satisfies HiddenTheme
