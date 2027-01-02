import { useTheme } from '../../hooks/useTheme'
import { FOLDED_ICONS, NEON_ICONS, type IconName } from './icons'

interface ListIconProps {
  name: IconName
  /** Where in the list it is, for the hidden themes. */
  index: number
  className?: string
}

/** The icon of a job or a degree. The hidden themes can have shapes of their own instead. */
export default function ListIcon({ name, index, className = '' }: ListIconProps) {
  const { theme, hidden } = useTheme()

  if (hidden?.shape) {
    return (
      <svg className={className} viewBox="0 0 48 48">
        <path d={hidden.shape(index)} fill="currentColor" />
      </svg>
    )
  }

  if (theme === 'dark') {
    return (
      <svg className={`${className} list-icon`} viewBox="0 0 24 24" fill="none">
        <path
          d={NEON_ICONS[name]}
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    )
  }

  // The folds are lines in the color of the card
  return (
    <svg className={`${className} list-icon`} viewBox="0 0 24 24" fill="currentColor" strokeWidth="0.7">
      {FOLDED_ICONS[name].map((points) => (
        <polygon key={points} points={points} stroke="var(--color-surface)" strokeLinejoin="round" />
      ))}
    </svg>
  )
}
