import { useFavicon } from '../../hooks/useFavicon'
import type { HiddenTheme } from './types'

/** What a hidden theme adds outside of the sections: its icon and its background. */
export default function HiddenThemeEffects({ parts }: { parts: HiddenTheme }) {
  const { Effects, icon } = parts
  useFavicon(icon)

  return Effects ? <Effects /> : null
}
