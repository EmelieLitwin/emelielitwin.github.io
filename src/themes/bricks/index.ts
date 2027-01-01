import '@fontsource/lilita-one'
import '@fontsource-variable/outfit'
import './bricks.css'
import type { HiddenTheme } from '../types'
import BrickEffects from './BrickEffects'
import BrickHouse from './BrickHouse'
import BrickWall from './BrickWall'
import JobBrick from './JobBrick'
import LogoBrick from './LogoBrick'
import icon from './icon'
import portrait from './portrait.webp'

/** Building bricks. Everything stands on one big baseplate. */
export default {
  Hero: BrickHouse,
  Logo: LogoBrick,
  Effects: BrickEffects,
  JobMark: JobBrick,
  FooterExtra: BrickWall,
  portrait,
  icon,
} satisfies HiddenTheme
