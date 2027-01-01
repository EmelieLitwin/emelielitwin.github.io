import type { ReactNode } from 'react'
import { useTheme } from '../../hooks/useTheme'

interface ThemeShapeProps {
  index: number
  /** Width of the drawing it sits in. */
  size: number
  /** The ordinary shape. */
  children: ReactNode
}

/** Lets the hidden themes swap the shapes in the lists for their own. */
export default function ThemeShape({ index, size, children }: ThemeShapeProps) {
  const { hidden } = useTheme()

  if (!hidden?.shape) return children
  return <path d={hidden.shape(index)} fill="currentColor" transform={`scale(${size / 48})`} />
}
