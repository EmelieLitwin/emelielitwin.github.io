import '@fontsource-variable/antonio'
import '@fontsource-variable/sofia-sans-semi-condensed'
import './trek.css'
import type { HiddenTheme } from '../types'
import JobCode from './JobCode'
import Scanner from './Scanner'
import portrait from './portrait.webp'

/** The page as the computer on a starship. The menu becomes the panel on the left. */
export default {
  Hero: Scanner,
  JobMark: JobCode,
  portrait,
  icon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect width="48" height="48" rx="8"/><path d="M6 24Q6 6 24 6H42V13H28Q20 13 20 21V24Z" fill="#99f"/><path d="M6 27H20V33H6Z" fill="#f90"/><path d="M6 36H20V42H6Z" fill="#c66"/></svg>',
} satisfies HiddenTheme
