import '@fontsource-variable/antonio'
import '@fontsource-variable/sofia-sans-semi-condensed'
import { useFavicon } from '../../hooks/useFavicon'
import { useTranslation } from '../../hooks/useTranslation'
import '../../styles/theme-variants/flat.css'
import './trek.css'

const ICON =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect width="48" height="48" rx="8"/><path d="M6 24Q6 6 24 6H42V13H28Q20 13 20 21V24Z" fill="#99f"/><path d="M6 27H20V33H6Z" fill="#f90"/><path d="M6 36H20V42H6Z" fill="#c66"/></svg>'

/** The page as the computer on a starship. The menu becomes the panel on the left. */
export default function TrekTheme({ announce }: { announce: boolean }) {
  const { t } = useTranslation()
  useFavicon(ICON)

  return (
    announce && (
      <p className="visually-hidden" role="status">
        {t.trek.unlocked}
      </p>
    )
  )
}
