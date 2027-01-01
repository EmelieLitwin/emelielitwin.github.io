import '@fontsource/yeseva-one'
import '@fontsource-variable/outfit'
import './valentine.css'
import type { HiddenTheme } from '../types'
import DriftingHearts from './DriftingHearts'
import LoveUnicorn from './LoveUnicorn'
import { HEART } from './heartShape'
import portrait from './portrait.webp'

/** Pink and full of hearts. Comes out by itself on 14 February, see index.html. */
export default {
  Hero: LoveUnicorn,
  Effects: DriftingHearts,
  shape: () => HEART,
  portrait,
  icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><path d="${HEART}" fill="#c2185b"/></svg>`,
} satisfies HiddenTheme
