import { useTheme } from '../../hooks/useTheme'
import { FOLDED_ICONS, type FoldedIconName } from './foldedIcons'

interface ListIconProps {
  name: FoldedIconName
  /** Where in the list it is, for the hidden themes. */
  index: number
  className?: string
}

/** The icon of a job or a degree. The hidden themes can have shapes of their own instead. */
export default function ListIcon({ name, index, className = '' }: ListIconProps) {
  const { hidden } = useTheme()

  if (hidden?.shape) {
    return (
      <svg className={className} viewBox="0 0 48 48">
        <path d={hidden.shape(index)} fill="currentColor" />
      </svg>
    )
  }

  // The folds are lines in the color of the card
  return (
    <svg className={`${className} folded-icon`} viewBox="0 0 24 24" fill="currentColor" strokeWidth="0.7">
      {FOLDED_ICONS[name].map((points) => (
        <polygon key={points} points={points} stroke="var(--color-surface)" strokeLinejoin="round" />
      ))}
    </svg>
  )
}
