import '@fontsource-variable/fredoka'
import '@fontsource-variable/outfit'
import { useFavicon } from '../../hooks/useFavicon'
import { useTranslation } from '../../hooks/useTranslation'
import '../../styles/theme-variants/flat.css'
import './boba.css'

const ICON =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><path d="M26 2L31 3L28 16H23Z" fill="#7ed3b6"/><path d="M11 15H37L33 44Q32.500 46 30 46H18Q15.500 46 15 44Z" fill="#b796e3"/><g fill="#21182b"><circle cx="19" cy="41" r="3"/><circle cx="25" cy="42" r="3"/><circle cx="30" cy="39" r="3"/><circle cx="21" cy="35" r="3"/><circle cx="27" cy="35" r="3"/></g><rect x="8" y="12" width="32" height="5" rx="2.500" fill="#53348a"/></svg>'

/** Bubbles that rise through the drink behind the page: where, how large, how long it takes, when it started. */
const BUBBLES = [
  { left: 5, size: 34, seconds: 24, start: 3 },
  { left: 15, size: 16, seconds: 17, start: 11 },
  { left: 27, size: 24, seconds: 28, start: 20 },
  { left: 39, size: 12, seconds: 19, start: 6 },
  { left: 52, size: 20, seconds: 23, start: 15 },
  { left: 64, size: 14, seconds: 16, start: 2 },
  { left: 74, size: 30, seconds: 30, start: 24 },
  { left: 85, size: 18, seconds: 20, start: 9 },
  { left: 95, size: 38, seconds: 27, start: 17 },
]

/** The whole page is a bubble tea: foam at the top, taro milk tea on the way down, and pearls at the bottom. */
export default function BobaTheme({ announce }: { announce: boolean }) {
  const { t } = useTranslation()
  useFavicon(ICON)

  return (
    <>
      <div className="tea-bubbles" aria-hidden="true">
        {BUBBLES.map(({ left, size, seconds, start }) => (
          <span
            key={left}
            className="tea-bubble"
            style={{
              left: `${left}%`,
              width: size,
              height: size,
              animationDuration: `${seconds}s`,
              animationDelay: `${-start}s`,
            }}
          />
        ))}
      </div>
      {announce && (
        <p className="visually-hidden" role="status">
          {t.boba.unlocked}
        </p>
      )}
    </>
  )
}
