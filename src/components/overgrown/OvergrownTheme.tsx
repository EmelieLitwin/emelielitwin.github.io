import { useEffect } from 'react'
import '@fontsource-variable/oswald'
import '@fontsource/special-elite'
import { useTranslation } from '../../hooks/useTranslation'
import CornerDetails from '../ui/CornerDetails'
import { hangingVine, randomFrom } from './ivy'
import IvyVine from './IvyVine'
import './overgrown.css'

const ICON =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1040 1040"><rect width="1040" height="1040" rx="220" fill="#1b221a"/><g transform="translate(190 10) rotate(16 330 560)" fill="#f1ead6"><path fill-rule="evenodd" d="M330 462C400 450 458 488 458 555C458 610 426 625 426 665C426 715 522 730 522 838C522 946 430 988 330 988C230 988 138 946 138 838C138 730 234 715 234 665C234 625 202 610 202 555C202 488 260 450 330 462ZM330 580A62 62 0 1 0 330 704A62 62 0 1 0 330 580Z"/><path d="M300 470L304 150L280 60H380L356 150L360 470Z"/></g></svg>'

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
