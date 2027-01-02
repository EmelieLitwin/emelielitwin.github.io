import '@fontsource-variable/fredoka'
import '@fontsource-variable/outfit'
import './boba.css'
import type { HiddenTheme } from '../types'
import FooterTea from './FooterTea'
import HappyCup from './HappyCup'
import Ingredient from './Ingredient'
import TeaBubbles from './TeaBubbles'
import icon from './icon'
import portrait from './portrait.webp'

/** Bubble tea in matcha, taro and strawberry. The cards and the footer are decorated like the cup. */
export default {
  Hero: HappyCup,
  Effects: TeaBubbles,
  JobMark: Ingredient,
  FooterExtra: FooterTea,
  portrait,
  icon,
} satisfies HiddenTheme
