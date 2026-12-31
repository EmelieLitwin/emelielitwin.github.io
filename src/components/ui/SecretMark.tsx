import type { ReactNode } from 'react'
import { useTheme } from '../../hooks/useTheme'
import Fireflies from '../overgrown/Fireflies'
import Lantern from '../overgrown/Lantern'
import Palm from '../sunset/Palm'

interface SecretMarkProps {
  size: 'logo' | 'hero'
  /** The unicorn, shown in the ordinary themes. */
  children: ReactNode
}

/** Swaps the unicorn for the palm or the lantern in the hidden themes. */
export default function SecretMark({ size, children }: SecretMarkProps) {
  const { theme } = useTheme()
  const small = size === 'logo'

  if (theme === 'sunset') return <Palm className={`palm-${size}`} small={small} />
  if (theme === 'overgrown') {
    return (
      <>
        <Lantern className={`lantern-${size}`} small={small} />
        {!small && <Fireflies />}
      </>
    )
  }
  return children
}
