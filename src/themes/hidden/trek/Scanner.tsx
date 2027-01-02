import { useEffect, useState } from 'react'
import { UNICORN_PARTS } from '../../../components/pictures/unicornShape'

const COLUMNS = 9
const ROWS = 6
const ALERT_MS = 7000

/** Numbers that mean nothing, but look busy. Some are short, and some are missing. */
const NUMBERS = Array.from({ length: COLUMNS * ROWS }, (_, i) => {
  const value = ((i + 3) * 7919 * (i + 11)) % 9973
  return i % 13 === 12 ? '' : String(i % 5 === 3 ? value % 100 : value)
})

const SCALE = Array.from({ length: 8 }, (_, i) => `0${i}0`)
const SCAN_SECONDS = 8

/** Where a piece of the unicorn sits from left to right, from 0 to 1. */
function across(points: string) {
  const xs = points
    .trim()
    .split(/\s+/)
    .map((pair) => Number(pair.split(',')[0]))
  return xs.reduce((sum, x) => sum + x, 0) / xs.length / 1000
}

function Gauge({ flipped = false }: { flipped?: boolean }) {
  return (
    <g transform={flipped ? 'translate(600 0) scale(-1 1)' : undefined}>
      <path
        d="M104 14H84Q62 14 62 36V404Q62 426 84 426H104V410H92Q82 410 82 400V40Q82 30 92 30H104Z"
        className="trek-bracket"
      />
      <rect x="62" y="96" width="20" height="40" className="trek-red" />
      <rect x="62" y="140" width="20" height="110" className="trek-peach" />
      <rect x="62" y="254" width="20" height="80" className="trek-red" />
      <rect x="48" y="62" width="10" height="316" className="trek-orange" />
      {SCALE.map((label, i) => (
        <g key={label}>
          <rect x="38" y={74 + i * 40} width="12" height="4" className="trek-orange" />
          <text
            x={flipped ? -32 : 32}
            y={84 + i * 40}
            textAnchor={flipped ? 'start' : 'end'}
            transform={flipped ? 'scale(-1 1)' : undefined}
            className={i > 1 && i < 5 ? 'trek-orange' : 'trek-blue'}
          >
            {label}
          </text>
        </g>
      ))}
      <ellipse cx="104" cy="220" rx="15" ry="8" className={`trek-marker ${flipped ? 'is-slow' : ''}`} />
    </g>
  )
}

/** The ship's computer examines a unicorn. Poke it, and it sounds the alarm. */
export default function Scanner() {
  const [alert, setAlert] = useState(false)

  useEffect(() => {
    if (!alert) return
    const root = document.documentElement
    root.dataset.alert = 'red'
    const timer = setTimeout(() => setAlert(false), ALERT_MS)
    return () => {
      clearTimeout(timer)
      delete root.dataset.alert
    }
  }, [alert])

  return (
    <div className="trek-panel" onClick={() => setAlert(!alert)}>
      <div className="trek-numbers">
        {NUMBERS.map((number, i) => (
          <span key={i} style={{ animationDelay: `${Math.floor(i / COLUMNS) * 1.2}s` }}>
            {number}
          </span>
        ))}
      </div>
      <div className="trek-bars">
        <i />
        <i />
        <i />
        <i />
      </div>
      <svg className="trek-scanner" viewBox="0 0 600 440" focusable="false">
        <Gauge />
        <Gauge flipped />
        <g transform="translate(482 38) scale(-0.364 0.364)">
          {UNICORN_PARTS.map(({ points, color }) => (
            <polygon
              key={points}
              points={points}
              className={`trek-facet trek-facet-${color}`}
              style={{ animationDelay: `${((1 - across(points)) * SCAN_SECONDS) / 2 - SCAN_SECONDS}s` }}
            />
          ))}
        </g>
        <rect x="118" y="30" width="4" height="380" className="trek-beam" />
      </svg>
    </div>
  )
}
