import { useTheme } from '../../hooks/useTheme'
import NeonUnicorn from '../../themes/dark/NeonUnicorn'
import Unicorn from './Unicorn'

interface MascotProps {
  size: 'hero' | 'logo'
  /** Class for the unicorn, which the ordinary themes style by place. */
  unicornClass: string
}

/** The unicorn, or what the hidden themes show instead. */
export default function Mascot({ size, unicornClass }: MascotProps) {
  const { theme, hidden } = useTheme()
  const Replacement = size === 'hero' ? hidden?.Hero : hidden?.Logo

  if (Replacement) return <Replacement />
  if (size === 'hero' && theme === 'dark') return <NeonUnicorn />
  return <Unicorn className={unicornClass} outlined={size === 'hero'} />
}
