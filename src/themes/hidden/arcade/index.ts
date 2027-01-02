import '@fontsource/jersey-15'
import '@fontsource-variable/outfit'
import './arcade.css'
import type { HiddenTheme } from '../types'
import ArcadeEffects from './ArcadeEffects'
import ArcadeRow from './ArcadeRow'
import Cabinet from './Cabinet'
import LevelMark from './LevelMark'
import icon from './icon'
import portrait from './portrait.webp'

/** An arcade full of pixels. The jobs are levels, the skills are handheld games and the degrees are claw machines. */
export default {
  Hero: Cabinet,
  Effects: ArcadeEffects,
  JobMark: LevelMark,
  FooterExtra: ArcadeRow,
  portrait,
  icon,
} satisfies HiddenTheme
