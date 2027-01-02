import { useEffect, useRef, useState } from 'react'

/** Runs sideways across the sand when you get to it, and runs back if you touch it. */
export default function Crab() {
  const ref = useRef<HTMLDivElement>(null)
  const [out, setOut] = useState(false)

  useEffect(() => {
    if (!ref.current) return
    const observer = new IntersectionObserver(([entry]) => setOut(entry.isIntersecting), {
      rootMargin: '-10% 0px -20%',
    })
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} className="crab-path" aria-hidden="true">
      <svg
        className={`crab ${out ? 'is-out' : ''}`}
        viewBox="0 0 220 150"
        focusable="false"
        onPointerDown={() => setOut(false)}
      >
        <ellipse cx="110" cy="142" rx="78" ry="7" className="crab-shadow" />
        <g className="crab-legs">
          <path d="M62 104Q38 100 26 126M70 114Q50 112 42 136M82 121Q66 122 62 140" />
        </g>
        <g className="crab-legs crab-legs-right">
          <path d="M158 104Q182 100 194 126M150 114Q170 112 178 136M138 121Q154 122 158 140" />
        </g>

        <g className="crab-claw">
          <path d="M62 88C42 86 32 74 34 58" className="crab-arm" />
          <path
            d="M34 62C12 62 4 42 12 26C17 16 27 9 36 8C33 16 32 24 35 32C40 25 47 20 56 19C62 32 58 58 34 62Z"
            className="crab-body"
          />
          <path d="M15 40C14 32 18 24 24 19" className="crab-shine" />
        </g>
        <g className="crab-claw crab-claw-right">
          <path d="M158 88C178 86 188 74 186 58" className="crab-arm" />
          <path
            d="M186 62C208 62 216 42 208 26C203 16 193 9 184 8C187 16 188 24 185 32C180 25 173 20 164 19C158 32 162 58 186 62Z"
            className="crab-body"
          />
          <path d="M205 40C206 32 202 24 196 19" className="crab-shine" />
        </g>

        <path d="M92 66V46M128 66V46" className="crab-arm" />
        <path
          d="M110 56C146 56 168 74 168 94C168 114 142 128 110 128S52 114 52 94C52 74 74 56 110 56Z"
          className="crab-body"
        />
        <path
          d="M53 99C58 116 82 128 110 128S162 116 167 99C156 110 134 116 110 116S64 110 53 99Z"
          className="crab-belly"
        />
        <path d="M68 76C76 69 86 65 96 64" className="crab-shine" />
        <g className="crab-belly">
          <circle cx="106" cy="68" r="3.500" />
          <circle cx="120" cy="66" r="2.500" />
          <circle cx="132" cy="71" r="3.500" />
        </g>

        <g className="crab-eyes">
          <circle cx="92" cy="38" r="15" className="crab-white" />
          <circle cx="128" cy="38" r="15" className="crab-white" />
          <circle cx="94" cy="40" r="9" className="float-ink" />
          <circle cx="126" cy="40" r="9" className="float-ink" />
          <circle cx="97" cy="36.500" r="3.200" className="crab-white" />
          <circle cx="129" cy="36.500" r="3.200" className="crab-white" />
        </g>
        <path d="M100 92Q110 103 120 92" className="crab-smile" />
        <ellipse cx="82" cy="94" rx="9" ry="6" className="crab-cheek" />
        <ellipse cx="138" cy="94" rx="9" ry="6" className="crab-cheek" />
      </svg>
    </div>
  )
}
