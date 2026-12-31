import { useEffect, useRef } from 'react'
import Palm from './Palm'

const HORIZON = 600

/** Small deterministic generator, so the city looks the same on every visit. */
function seeded(seed: number) {
  let state = seed
  return () => {
    state = (state * 16807) % 2147483647
    return state / 2147483647
  }
}

interface Building {
  x: number
  width: number
  height: number
  steps: number
  neon: string | null
  windows: [number, number][]
}

const NEON = ['#ff4fa3', '#2de2e6', '#ffd36e']

function buildCity(): Building[] {
  const random = seeded(42)
  const city: Building[] = []
  let x = -20
  while (x < 1620) {
    const width = 38 + random() * 62
    const height = 60 + random() * 175
    const windows: [number, number][] = []
    for (let wy = 16; wy < height - 10; wy += 15) {
      for (let wx = 8; wx < width - 8; wx += 12) {
        if (random() > 0.52) windows.push([wx, wy])
      }
    }
    city.push({
      x,
      width,
      height,
      steps: random() > 0.55 ? 2 : 0,
      neon: random() > 0.55 ? NEON[Math.floor(random() * NEON.length)] : null,
      windows,
    })
    x += width + (random() > 0.75 ? 16 : 1)
  }
  return city
}

const CITY = buildCity()

const STARS = (() => {
  const random = seeded(7)
  return Array.from({ length: 90 }, () => [random() * 1600, random() * 430, 0.8 + random() * 1.6])
})()

const GLINTS = (() => {
  const random = seeded(19)
  return Array.from({ length: 24 }, (_, i) => {
    const y = HORIZON + 8 + i * 6.8
    const spread = 60 + i * 9
    return [880 + (random() - 0.5) * spread, y, 34 + random() * 110, random() * 3]
  })
})()

function Flamingo({ x, y, scale }: { x: number; y: number; scale: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} className="scene-flamingo">
      <path d="M0 0V-46M10 0V-24L2 -34" stroke="#ff7ab8" strokeWidth="2.6" fill="none" />
      <path d="M-20 -52C-10 -72 18 -70 22 -54C24 -42 -6 -38 -20 -52Z" fill="#ff6fb1" />
      <path d="M18 -56C36 -66 14 -86 26 -98C34 -106 44 -98 40 -90" stroke="#ff7ab8" strokeWidth="5" fill="none" strokeLinecap="round" />
      <path d="M38 -93L47 -84L39 -86Z" fill="#2a0f45" />
    </g>
  )
}

/** A pink convertible with a driver and a curly dog enjoying the wind. */
function Car() {
  return (
    <g className="scene-car">
      <g className="scene-car-body">
        <path className="scene-beam" d="M236 -34L520 -62V10L236 -18Z" fill="url(#sunset-beam)" />
        <path d="M118 -58L146 -86L152 -84L136 -56Z" fill="#bdf6ff" opacity="0.75" />
        <path d="M146 -87L152 -86L134 -55L128 -56Z" fill="#3a1560" />
        <g>
          <circle cx="98" cy="-80" r="11" fill="#e9a27c" />
          <path d="M108 -90C96 -101 80 -92 80 -78C70 -80 62 -72 54 -76C64 -88 74 -102 96 -99C104 -98 110 -94 108 -90Z" fill="#5a2ca0" />
          <path d="M97 -83H110V-78H98Z" fill="#1c0933" />
          <path d="M86 -69H110L114 -48H82Z" fill="#2de2e6" />
        </g>
        <g fill="#d9824a">
          <circle cx="48" cy="-76" r="10" />
          <circle cx="44" cy="-85" r="7" />
          <circle cx="51" cy="-86" r="6.5" />
          <circle cx="58" cy="-72" r="5.5" />
          <circle className="scene-ear" cx="37" cy="-75" r="6.5" />
          <circle cx="45" cy="-62" r="11" />
        </g>
        <circle cx="52" cy="-78" r="1.8" fill="#1c0933" />
        <circle cx="63" cy="-73" r="2.2" fill="#1c0933" />
        <path d="M4 -52C20 -60 110 -56 128 -56C172 -54 224 -48 238 -36C244 -28 242 -16 236 -14H6C-4 -18 -4 -44 4 -52Z" fill="#ff4fa3" />
        <path d="M2 -36H240L241 -31H1Z" fill="#fff1d6" />
        <path d="M0 -14H238V-9H0Z" fill="#6b1fa8" />
        <rect x="231" y="-34" width="9" height="11" rx="3" fill="#fff6c9" />
        <rect x="0" y="-34" width="6" height="11" rx="2" fill="#ff2a4d" />
      </g>
      {[50, 192].map((cx) => (
        <g key={cx} transform={`translate(${cx} -9)`}>
          <circle r="19" fill="#160626" />
          <g className="scene-wheel">
            <circle r="11" fill="#fff1d6" />
            <path d="M-11 0H11M0 -11V11M-8 -8L8 8M8 -8L-8 8" stroke="#6b1fa8" strokeWidth="2" />
          </g>
        </g>
      ))}
    </g>
  )
}

/**
 * Fixed backdrop. Scrolling moves the time of day:
 * --time goes from 0 (sunset) at the top of the page to 1 (night) at the bottom.
 */
export default function SunsetScene() {
  const sceneRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      const time = max > 0 ? Math.min(1, window.scrollY / max) : 0
      sceneRef.current?.style.setProperty('--time', time.toFixed(3))
    }
    const request = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', request, { passive: true })
    window.addEventListener('resize', request)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', request)
      window.removeEventListener('resize', request)
    }
  }, [])

  return (
    <div className="scene" ref={sceneRef} aria-hidden="true">
      <div className="scene-sky" />
      <div className="scene-night" />
      <svg className="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" focusable="false">
        <defs>
          <linearGradient id="sunset-sun" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff3b0" />
            <stop offset="0.55" stopColor="#ffb35c" />
            <stop offset="1" stopColor="#ff4f8b" />
          </linearGradient>
          <radialGradient id="sunset-halo">
            <stop offset="0" stopColor="#ffd36e" stopOpacity="0.75" />
            <stop offset="1" stopColor="#ff7a7a" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="sunset-sea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ff8a7a" />
            <stop offset="0.35" stopColor="#b43c9b" />
            <stop offset="1" stopColor="#3b1470" />
          </linearGradient>
          <linearGradient id="sunset-beam">
            <stop offset="0" stopColor="#fff6c9" stopOpacity="0.75" />
            <stop offset="1" stopColor="#fff6c9" stopOpacity="0" />
          </linearGradient>
          <clipPath id="sunset-above-sea">
            <rect width="1600" height={HORIZON} />
          </clipPath>
        </defs>

        <g className="scene-stars" fill="#fff">
          {/* Four groups that twinkle out of step are cheaper than 90 animations */}
          {[0, 1, 2, 3].map((group) => (
            <g key={group} style={{ animationDelay: `${group * -1.25}s` }}>
              {STARS.filter((_, i) => i % 4 === group).map(([x, y, r]) => (
                <circle key={x} cx={x} cy={y} r={r} />
              ))}
            </g>
          ))}
        </g>

        <g clipPath="url(#sunset-above-sea)">
          <g className="scene-sun">
            <circle cx="880" cy="430" r="330" fill="url(#sunset-halo)" />
            <circle cx="880" cy="430" r="150" fill="url(#sunset-sun)" />
          </g>
        </g>

        <g className="scene-clouds" fill="#ffe0c7">
          <path d="M120 250C200 226 300 240 360 232C430 222 520 238 590 250C500 262 230 264 120 250Z" opacity="0.38" />
          <path d="M930 180C1010 160 1100 168 1170 160C1260 152 1330 168 1400 182C1300 196 1040 196 930 180Z" opacity="0.3" />
          <path d="M420 372C520 354 620 362 690 356C780 350 860 364 930 376C820 390 540 390 420 372Z" opacity="0.42" />
        </g>

        <g className="scene-birds" stroke="#3b1470" strokeWidth="4" fill="none" strokeLinecap="round">
          <path d="M0 0Q12 -14 24 0Q36 -14 48 0" />
          <path d="M66 26Q76 14 86 26Q96 14 106 26" />
          <path d="M-46 34Q-37 23 -28 34Q-19 23 -10 34" />
        </g>

        <g>
          {CITY.map((b) => (
            <g key={b.x} transform={`translate(${b.x} ${HORIZON - b.height})`}>
              <rect className="scene-building" width={b.width} height={b.height} />
              {b.steps > 0 && (
                <path className="scene-building" d={`M${b.width * 0.18} 0V-12H${b.width * 0.34}V-24H${b.width * 0.66}V-12H${b.width * 0.82}V0Z`} />
              )}
              <path
                className="scene-windows"
                d={b.windows.map(([x, y]) => `M${x.toFixed(1)} ${y}h5v7h-5z`).join('')}
              />
              {b.neon && <rect className="scene-neon" x={b.width / 2 - 2} y="4" width="4" height={b.height * 0.55} fill={b.neon} />}
            </g>
          ))}
        </g>

        <rect y={HORIZON} width="1600" height="180" fill="url(#sunset-sea)" />
        <g className="scene-glints" fill="#ffe6a8">
          {GLINTS.map(([x, y, width, delay]) => (
            <rect key={y} x={x - width / 2} y={y} width={width} height="2.4" rx="1.2" style={{ animationDelay: `${-delay}s` }} />
          ))}
        </g>
        <rect className="scene-dusk" y={HORIZON} width="1600" height="180" />

        <path d="M0 772C300 756 620 778 900 766C1180 756 1400 774 1600 764V830H0Z" fill="#d9778a" />
        <path className="scene-dusk" d="M0 772C300 756 620 778 900 766C1180 756 1400 774 1600 764V830H0Z" />
        <Flamingo x={705} y={792} scale={0.9} />
        <Flamingo x={752} y={798} scale={0.7} />
        <Flamingo x={1310} y={794} scale={0.95} />
        <Flamingo x={300} y={794} scale={0.8} />
        <rect y="812" width="1600" height="88" fill="#2a0f45" />
        <rect y="812" width="1600" height="4" fill="#ff8fc4" />
        <path d="M0 862H1600" stroke="#ffd36e" strokeWidth="4" strokeDasharray="46 40" />
        <Car />
      </svg>
      <Palm className="scene-palm scene-palm-left" />
      <Palm className="scene-palm scene-palm-right" />
    </div>
  )
}
