import '@fontsource-variable/baloo-2'
import '@fontsource-variable/outfit'
import './icecream.css'
import type { HiddenTheme } from '../types'
import { LogoCone, LollyStick } from './SmallParts'
import SprinkleCone from './SprinkleCone'
import { SprinklePile, SprinkleRain } from './Sprinkles'
import icon from './icon'
import portrait from './portrait.webp'

/** Ice cream on a sunny day. The jobs are ice lollies, and there are sprinkles everywhere. */
export default {
  Hero: SprinkleCone,
  Logo: LogoCone,
  Effects: SprinkleRain,
  JobMark: LollyStick,
  FooterExtra: SprinklePile,
  portrait,
  icon,
} satisfies HiddenTheme
