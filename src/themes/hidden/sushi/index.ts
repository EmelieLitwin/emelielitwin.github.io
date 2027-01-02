import '@fontsource/zen-maru-gothic/latin-700.css'
import '@fontsource/zen-maru-gothic/latin-900.css'
import '@fontsource-variable/outfit'
import './sushi.css'
import type { HiddenTheme } from '../types'
import HappyNigiri from './HappyNigiri'
import SushiBelt from './SushiBelt'
import { LogoMaki, SushiMark } from './SushiMark'
import icon from './icon'
import portrait from './portrait.webp'

/** A sushi bar. Every job is a piece of its own, and more goes by on a belt at the bottom. */
export default {
  Hero: HappyNigiri,
  Logo: LogoMaki,
  JobMark: SushiMark,
  FooterExtra: SushiBelt,
  portrait,
  icon,
} satisfies HiddenTheme
