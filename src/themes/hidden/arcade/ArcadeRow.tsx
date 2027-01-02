import type { CSSProperties } from 'react'
import coin from './pictures/coin.svg'
import crown from './pictures/trophy-crown.svg'
import heart from './pictures/job-care.svg'
import truck from './pictures/job-truck.svg'
import unicorn from './pictures/unicorn-1.svg'

/** What is on the screens, and the color of each machine. */
const MACHINES = [
  { picture: truck, color: 'mint' },
  { picture: heart, color: 'pink' },
  { picture: unicorn, color: 'yellow' },
  { picture: coin, color: 'blue' },
  { picture: crown, color: 'orange' },
]

/** The bottom of the page: a row of machines on the carpet of the arcade. */
export default function ArcadeRow() {
  return (
    <div className="arcade-row" aria-hidden="true">
      {MACHINES.map(({ picture, color }, i) => (
        <svg
          key={color}
          viewBox="0 0 120 200"
          className={`small-cabinet arcade-${color}`}
          style={{ '--i': i } as CSSProperties}
        >
          <ellipse cx="60" cy="192" rx="58" ry="8" className="cabinet-shadow" />
          <path
            d="M8 6H112V34L106 40V104L116 126L108 136V192H12V136L4 126L14 104V40L8 34Z"
            className="small-body"
          />
          <rect x="16" y="12" width="88" height="20" rx="3" className="small-sign" />
          <path d="M26 22H94" className="small-sign-line" />
          <rect x="20" y="42" width="80" height="60" rx="6" className="small-screen" />
          <image href={picture} x="36" y="50" width="48" height="44" className="small-picture" />
          <path d="M20 108H100L110 126L104 132H16L10 126Z" className="small-panel" />
          <path d="M34 122V112" className="cabinet-stick small-stick" />
          <circle cx="34" cy="110" r="6" className="cabinet-ball" />
          <circle cx="68" cy="118" r="4.500" fill="#ffd53f" />
          <circle cx="82" cy="118" r="4.500" fill="#37e6c4" />
          <rect x="40" y="146" width="40" height="34" rx="4" className="cabinet-door" />
          <path d="M52 154V166M68 154V166" className="small-slots" />
        </svg>
      ))}
    </div>
  )
}
