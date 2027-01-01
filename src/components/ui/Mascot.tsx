import { useTheme } from '../../hooks/useTheme'
import Palm from '../sunset/Palm'
import Heart from '../valentine/Heart'
import Unicorn from './Unicorn'

interface MascotProps {
  size: 'hero' | 'logo'
  /** Class for the unicorn, which the ordinary themes style by place. */
  unicornClass: string
}

/** The unicorn, or what the hidden themes show instead. */
export default function Mascot({ size, unicornClass }: MascotProps) {
  const { theme } = useTheme()

  if (theme === 'sunset') return <Palm className={`palm-${size}`} small={size === 'logo'} />
  if (theme === 'valentine') return <Heart className={`heart-${size}`} />
  return <Unicorn className={unicornClass} outlined={size === 'hero'} />
}
