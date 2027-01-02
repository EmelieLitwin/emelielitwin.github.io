import type { Theme } from '../../hooks/useTheme'
import { UNICORN_PARTS } from '../../components/pictures/unicornShape'
import arcade from './arcade/icon'
import beach from './beach/icon'
import boba from './boba/icon'
import christmas from './christmas/icon'
import easter from './easter/icon'
import funfair from './funfair/icon'
import halloween from './halloween/icon'
import icecream from './icecream/icon'
import midsummer from './midsummer/icon'
import bricks from './bricks/icon'
import newyear from './newyear/icon'
import ski from './ski/icon'
import space from './space/icon'
import sunset from './sunset/icon'
import sushi from './sushi/icon'
import trek from './trek/icon'
import valentine from './valentine/icon'

/** The unicorn on a tile. The colors are for its three kinds of pieces. */
function createUnicorn(background: string, colors: [string, string, string]) {
  const parts = UNICORN_PARTS.map(
    ({ points, color }) => `<polygon points="${points}" fill="${colors[color - 1]}"/>`,
  )
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect width="48" height="48" rx="11" fill="${background}"/><g transform="translate(43.500 4.500) scale(-.039 .039)">${parts.join('')}</g></svg>`
}

/** A figure for every theme, as SVG, in the order they have in the theme picker. */
export const THEME_ICONS: Record<Theme, string> = {
  dark: createUnicorn('#0a0e1a', ['#00f0ff', '#3b82f6', '#ff00ff']),
  light: createUnicorn('#f1f1f1', ['#1a1a1a', '#4d4d4d', '#8a8a8a']),
  space,
  sushi,
  icecream,
  beach,
  ski,
  bricks,
  sunset,
  boba,
  arcade,
  funfair,
  trek,
  valentine,
  easter,
  midsummer,
  halloween,
  christmas,
  newyear,
}
