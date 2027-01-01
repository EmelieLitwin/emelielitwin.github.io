import { useTheme } from '../../hooks/useTheme'
import Palm from '../sunset/Palm'
import BobaCup from '../boba/BobaCup'
import Scanner from '../trek/Scanner'
import LoveUnicorn from '../valentine/LoveUnicorn'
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
  if (theme === 'valentine' && size === 'hero') return <LoveUnicorn className="love-unicorn" />
  if (theme === 'boba' && size === 'hero') return <BobaCup className="cup-large" />
  if (theme === 'trek' && size === 'hero') return <Scanner />
  return <Unicorn className={unicornClass} outlined={size === 'hero'} />
}
