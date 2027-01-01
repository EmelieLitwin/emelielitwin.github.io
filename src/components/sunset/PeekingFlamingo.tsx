import { useEffect, useRef, useState } from 'react'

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
      <svg className={peeking ? 'flamingo flamingo-peeking' : 'flamingo'} viewBox="0 0 200 200">
        {/* The body stays outside the window, apart from the chest */}
        <path d="M240 112C196 104 158 124 156 152C154 182 192 198 240 192Z" />
        <path
          className="flamingo-feathers"
          d="M182 138C196 134 208 138 216 148M178 158C192 154 204 158 212 168"
        />
        <g className="flamingo-neck">
          <path className="flamingo-throat-edge" d="M172 152C130 166 112 134 134 106C158 76 138 40 106 50" />
          <path className="flamingo-throat" d="M172 152C130 166 112 134 134 106C158 76 138 40 106 50" />
          <path d="M116 40C104 30 84 34 76 48C64 50 54 58 50 68L66 76C72 72 82 72 92 70C108 68 122 54 116 40Z" />
          <path
            className="flamingo-beak"
            d="M63 53C50 58 42 72 46 92C48 98 54 97 56 91C59 82 64 76 72 73C66 68 63 61 63 53Z"
          />
          <circle className="flamingo-eye" cx="88" cy="50" r="3.6" />
        </g>
      </svg>
    </div>
  )
}
