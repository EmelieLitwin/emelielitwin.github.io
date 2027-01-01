import '@fontsource-variable/grenze-gotisch'
import '@fontsource-variable/outfit'
import './halloween.css'
import type { HiddenTheme } from '../types'
import GateScene from './GateScene'
import Graveyard from './Graveyard'
import HalloweenEffects from './HalloweenEffects'
import LogoPumpkin from './LogoPumpkin'
import PumpkinMark from './PumpkinMark'
import icon from './icon'
import portrait from './portrait.webp'

/** Halloween in moonlight and fog. A bat lights the lanterns beside the jobs, and a haunted house waits at the bottom. */
export default {
  Hero: GateScene,
  Logo: LogoPumpkin,
  Effects: HalloweenEffects,
  JobMark: PumpkinMark,
  FooterExtra: Graveyard,
  portrait,
  icon,
} satisfies HiddenTheme
