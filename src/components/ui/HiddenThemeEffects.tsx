import { useFavicon } from '../../hooks/useFavicon'
import { hasChangedTheme } from '../../hooks/useTheme'
import { useTranslation } from '../../hooks/useTranslation'
import type { HiddenThemeName } from '../../themes/registry'
import type { HiddenTheme } from '../../themes/types'

interface HiddenThemeEffectsProps {
  name: HiddenThemeName
  parts: HiddenTheme
}

/** What a hidden theme adds outside of the sections: its icon, its background and a word about it. */
export default function HiddenThemeEffects({ name, parts }: HiddenThemeEffectsProps) {
  const { t } = useTranslation()
  const { Effects, icon } = parts
  useFavicon(icon)

  return (
    <>
      {Effects && <Effects />}
      {hasChangedTheme() && (
        <p className="visually-hidden" role="status">
          {t.themePicker.unlocked[name]}
        </p>
      )}
    </>
  )
}
