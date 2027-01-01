import '@fontsource-variable/lexend'
import '@fontsource-variable/outfit'
import './beach.css'
import type { HiddenTheme } from '../types'
import BeachBall from './BeachBall'
import BeachEffects from './BeachEffects'
import Crab from './Crab'
import FlamingoFloat from './FlamingoFloat'
import FooterSea from './FooterSea'
import Parasol from './Parasol'
import icon from './icon'
import portrait from './portrait.webp'

/** A day at the beach, seen from above. The jobs are towels on the sand, each with its own parasol. */
export default {
  Hero: FlamingoFloat,
  Logo: BeachBall,
  Effects: BeachEffects,
  JobMark: Parasol,
  AboutExtra: Crab,
  FooterExtra: FooterSea,
  portrait,
  icon,
} satisfies HiddenTheme
