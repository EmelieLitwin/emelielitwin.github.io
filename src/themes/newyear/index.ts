import '@fontsource/limelight'
import '@fontsource-variable/josefin-sans'
import './newyear.css'
import type { HiddenTheme } from '../types'
import ClockMark from './ClockMark'
import FirstMorning from './FirstMorning'
import LogoFirework from './LogoFirework'
import MidnightCity from './MidnightCity'
import NewYearEffects from './NewYearEffects'
import icon from './icon'
import portrait from './portrait.webp'

/** From the last minutes of the old year, at the top, to the first morning of the new one in the footer. */
export default {
  Hero: MidnightCity,
  Logo: LogoFirework,
  Effects: NewYearEffects,
  JobMark: ClockMark,
  FooterExtra: FirstMorning,
  portrait,
  icon,
} satisfies HiddenTheme
