import type { ReactNode } from 'react'
import { useTheme, type Theme } from '../../hooks/useTheme'
import { HEART } from '../valentine/heartShape'

/** The letters G T A V I, cut from simple shapes, and a star for the current job. Drawn on 48 x 48. */
const SUNSET_SHAPES = [
  'M35.5 16A14 14 0 1 0 38 24H25V29.5H28A6.8 6.8 0 1 1 29.6 20.1Z',
  'M9 11H39L35.5 19.5H28.5V38H19.5V19.5H12.5Z',
  'M24 9L39 38H30L24 25.5L18 38H9ZM24 30L27.8 38H20.2Z',
  'M24 39L9 10H18L24 22.5L30 10H39Z',
  'M19.5 10H28.5V34.5L24 39L19.5 34.5Z',
  'M24 9L28.4 19L39 20L31 27.3L33.5 38L24 32.3L14.5 38L17 27.3L9 20L19.6 19Z',
]

const PEARL = 'M24 8A16 16 0 1 0 24 40A16 16 0 1 0 24 8ZM17 14A4 4 0 1 1 17 22A4 4 0 1 1 17 14Z'

function getShape(theme: Theme, index: number) {
  if (theme === 'sunset') return SUNSET_SHAPES[index]
  if (theme === 'valentine') return HEART
  if (theme === 'boba') return PEARL
}

interface ThemeShapeProps {
  index: number
  /** Width of the drawing it sits in. */
  size: number
  /** The ordinary shape. */
  children: ReactNode
}

/** Swaps the shapes in the lists for letters, hearts or pearls in the hidden themes. */
export default function ThemeShape({ index, size, children }: ThemeShapeProps) {
  const { theme } = useTheme()
  const shape = getShape(theme, index)

  if (!shape) return children
  return <path d={shape} fill="currentColor" transform={`scale(${size / 48})`} />
}
