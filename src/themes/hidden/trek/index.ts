import '@fontsource-variable/antonio'
import '@fontsource-variable/sofia-sans-semi-condensed'
import './trek.css'
import type { HiddenTheme } from '../types'
import JobCode from './JobCode'
import Scanner from './Scanner'
import icon from './icon'
import portrait from './portrait.webp'

/** The page as the computer on a starship. The menu becomes the panel on the left. */
export default {
  Hero: Scanner,
  JobMark: JobCode,
  portrait,
  icon,
} satisfies HiddenTheme
