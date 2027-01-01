import '@fontsource/lilita-one'
import '@fontsource-variable/outfit'
import './bricks.css'
import type { HiddenTheme } from '../types'
import BrickEffects from './BrickEffects'
import BrickHouse from './BrickHouse'
import BrickWall from './BrickWall'
import LogoBrick from './LogoBrick'
import Stop from './Stop'
import icon from './icon'
import portrait from './portrait.webp'

/** Building bricks. Everything stands on one big baseplate. */
export default {
  Hero: BrickHouse,
  Logo: LogoBrick,
  Effects: BrickEffects,
  JobMark: Stop,
  FooterExtra: BrickWall,
  portrait,
  icon,
} satisfies HiddenTheme
