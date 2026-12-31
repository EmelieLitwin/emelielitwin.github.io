import { useEffect } from 'react'
import '@fontsource-variable/oswald'
import '@fontsource/special-elite'
import { useTranslation } from '../../hooks/useTranslation'
import CornerDetails from '../ui/CornerDetails'
import { hangingVine, randomFrom } from './ivy'
import IvyVine from './IvyVine'
import './overgrown.css'

const ICON =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" rx="21" fill="#1b221a"/><circle cx="50" cy="52" r="34" fill="#ffc65a" opacity=".35"/><path d="M47 10H53L55 20C66 25 74 30 80 36V42H20V36C26 30 34 25 45 20ZM26 46H74L64 80H36Z" fill="#f1ead6"/><path d="M50 52C56 60 58 64 58 68A8 8 0 0 1 42 68C42 64 44 60 50 52Z" fill="#b5562f"/><path d="M40 83H60V92H40Z" fill="#f1ead6"/></svg>'

const random = randomFrom(5)
const LEFT = [14, 52, 88, 128].map((x, i) => hangingVine(x, 0, [150, 86, 44, 26][i], 0.62, random))
const RIGHT = [226, 188, 150, 112, 70, 28].map((x, i) => hangingVine(x, 0, [380, 210, 110, 150, 56, 34][i], 0.7, random))

function Corner({ side, vines }: { side: 'left' | 'right'; vines: typeof LEFT }) {
  return (
    <svg className={`corner-ivy corner-ivy-${side}`} viewBox="0 0 240 420" aria-hidden="true" focusable="false">
      {vines.map((vine, i) => (
        <g key={i} className="ivy-sway" style={{ transformOrigin: `${vine.leaves[0].x}px 0px`, animationDelay: `${i * -1.3}s` }}>
          <IvyVine vine={vine} />
        </g>
      ))}
    </svg>
  )
}

/** The second hidden theme. Loaded on demand, see useSecretTheme. */
export default function OvergrownTheme({ announce }: { announce: boolean }) {
  const { t } = useTranslation()

  useEffect(() => {
    const icon = document.querySelector<HTMLLinkElement>('link[rel="icon"][type="image/svg+xml"]')
    const original = icon?.getAttribute('href')
    icon?.setAttribute('href', `data:image/svg+xml,${encodeURIComponent(ICON)}`)
    return () => {
      if (original) icon?.setAttribute('href', original)
    }
  }, [])

  return (
    <>
      <div className="overgrown-scene" aria-hidden="true">
        <Corner side="left" vines={LEFT} />
        <Corner side="right" vines={RIGHT} />
      </div>
      <CornerDetails />
      {announce && (
        <p className="visually-hidden" role="status">
          {t.overgrown.unlocked}
        </p>
      )}
    </>
  )
}
