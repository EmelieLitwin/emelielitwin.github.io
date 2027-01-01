import { useFavicon } from '../../hooks/useFavicon'
import { useTranslation } from '../../hooks/useTranslation'
import type { HiddenThemeName } from '../../themes/registry'
import type { HiddenTheme } from '../../themes/types'

interface HiddenThemeEffectsProps {
  name: HiddenThemeName
  parts: HiddenTheme
  /** Tell screen readers about it, when somebody just found the theme. */
  announce: boolean
}

/** What a hidden theme adds outside of the sections: its icon, its background and a word about it. */
export default function HiddenThemeEffects({ name, parts, announce }: HiddenThemeEffectsProps) {
  const { t } = useTranslation()
  const { Effects, icon } = parts
  useFavicon(icon)

  return (
    <>
      {Effects && <Effects />}
      {announce && (
        <p className="visually-hidden" role="status">
          {t.themes[name].unlocked}
        </p>
      )}
    </>
  )
}
