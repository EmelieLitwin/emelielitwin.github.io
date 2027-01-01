import '@fontsource-variable/fredoka'
import '@fontsource-variable/outfit'
import './boba.css'
import type { HiddenTheme } from '../types'
import FooterTea from './FooterTea'
import HappyCup from './HappyCup'
import Ingredient from './Ingredient'
import TeaBubbles from './TeaBubbles'
import portrait from './portrait.webp'

/** Bubble tea in matcha, taro and strawberry. The cards and the footer are decorated like the cup. */
export default {
  Hero: HappyCup,
  Effects: TeaBubbles,
  JobMark: Ingredient,
  FooterExtra: FooterTea,
  portrait,
  icon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><path d="M28 12L31 2" stroke="#f490b6" stroke-width="5" stroke-linecap="round"/><path d="M10 18H38L35.500 43Q35 46 32 46H16Q13 46 12.500 43Z" fill="#b9d66a"/><path d="M11.500 33Q15 37 18 33T24.500 33T31 33T36.500 33L35.500 43Q35 46 32 46H16Q13 46 12.500 43Z" fill="#dcc9f6"/><path d="M10 18C10 8 16 6 24 6S38 8 38 18Z" fill="#f7e8c0"/><rect x="7" y="15" width="34" height="6" rx="3" fill="#f7e8c0"/><g fill="#2a1838"><circle cx="19" cy="26" r="2.200"/><circle cx="29" cy="26" r="2.200"/></g><g fill="#6a3d91"><circle cx="18" cy="41" r="2.200"/><circle cx="24" cy="41" r="2.200"/><circle cx="30" cy="41" r="2.200"/></g></svg>',
} satisfies HiddenTheme
