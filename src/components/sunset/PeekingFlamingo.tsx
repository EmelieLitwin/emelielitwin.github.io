import { useEffect, useRef, useState } from 'react'
import { FLAMINGO } from './flamingoShape'

/** Leans in from the edge of the window when you scroll past, and hides again when you have gone. */
export default function PeekingFlamingo() {
  const [peeking, setPeeking] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!ref.current) return
    // Only in the middle of the window, so there is time to see it arrive
    const observer = new IntersectionObserver(([entry]) => setPeeking(entry.isIntersecting), {
      rootMargin: '-12% 0px -25%',
    })
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} className="peeking-flamingo" aria-hidden="true">
      <svg className={peeking ? 'flamingo flamingo-peeking' : 'flamingo'} viewBox="0 0 240 220">
        <defs>
          <linearGradient id="flamingo-pink" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0.1" stopColor="#ffe3f0" />
            <stop offset="0.55" stopColor="#ffb9d9" />
            <stop offset="1" stopColor="#ff8fc4" />
          </linearGradient>
        </defs>
        <g className="flamingo-neck">
          <path d={FLAMINGO.body} fill="url(#flamingo-pink)" />
          <path d={FLAMINGO.shade} fill="#e0559f" opacity="0.45" />
          <path d={FLAMINGO.light} fill="#fff" opacity="0.6" />
          <path d={FLAMINGO.bill} fill="#fff1e6" />
          <path d={FLAMINGO.tip} />
          <path d={FLAMINGO.gleam} fill="#fff" opacity="0.3" />
          <path d={FLAMINGO.mouth} fill="none" stroke="#6b2a4d" strokeWidth="1.2" />
          <g className="flamingo-eye" style={{ transformOrigin: `${FLAMINGO.eye.x}px ${FLAMINGO.eye.y}px` }}>
            <circle cx={FLAMINGO.eye.x} cy={FLAMINGO.eye.y} r="3.8" fill="#ffd166" />
            <circle cx={FLAMINGO.eye.x} cy={FLAMINGO.eye.y} r="2.3" />
          </g>
        </g>
      </svg>
    </div>
  )
}
