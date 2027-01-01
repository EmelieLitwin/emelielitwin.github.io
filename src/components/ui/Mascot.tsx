import { useTheme } from '../../hooks/useTheme'
import Unicorn from './Unicorn'

interface MascotProps {
  size: 'hero' | 'logo'
  /** Class for the unicorn, which the ordinary themes style by place. */
  unicornClass: string
}

/** The unicorn, or what the hidden themes show instead. */
export default function Mascot({ size, unicornClass }: MascotProps) {
  const { hidden } = useTheme()
  const Replacement = size === 'hero' ? hidden?.Hero : hidden?.Logo

  if (Replacement) return <Replacement />
  return <Unicorn className={unicornClass} outlined={size === 'hero'} />
}
