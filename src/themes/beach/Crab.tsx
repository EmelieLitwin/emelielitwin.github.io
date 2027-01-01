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
        viewBox="0 0 120 84"
        focusable="false"
        onPointerDown={() => setOut(false)}
      >
        <g className="crab-legs">
          <path d="M34 58L18 62L12 74M38 64L26 72L24 82" />
          <path d="M86 58L102 62L108 74M82 64L94 72L96 82" />
        </g>
        <path d="M34 48C20 46 14 34 18 24M86 48C100 46 106 34 102 24" className="crab-arm" />
        <path
          d="M18 28C6 26 2 12 10 4C12 12 18 12 20 4C30 10 30 24 18 28ZM102 28C114 26 118 12 110 4C108 12 102 12 100 4C90 10 90 24 102 28Z"
          className="crab-body"
        />
        <path d="M48 34V22M72 34V22" className="crab-arm" />
        <ellipse cx="60" cy="52" rx="32" ry="22" className="crab-body" />
        <circle cx="48" cy="19" r="7" fill="#fff" />
        <circle cx="72" cy="19" r="7" fill="#fff" />
        <circle cx="49" cy="19" r="3.500" className="float-ink" />
        <circle cx="73" cy="19" r="3.500" className="float-ink" />
        <path d="M52 56Q60 63 68 56" className="crab-smile" />
      </svg>
    </div>
  )
}
