import { useRef } from 'react'
import { prefersReducedMotion } from '../../hooks/useReducedMotion'

const straw = { fill: 'none', stroke: '#eebf56', strokeLinecap: 'round', strokeLinejoin: 'round' } as const

/** Where it is tied with red ribbon, as lines across the straw */
const RIBBONS =
  'M-52-122L-50-78M-16-126L-14-82M22-124L24-80M58-124L60-80M-66-44L-44-42M-64-20L-42-18M-36-44L-14-42M-34-20L-12-18M40-44L62-42M42-20L64-18M70-44L92-42M72-20L94-18M68-150L102-130M88-176L122-156'

/** A goat of straw, about 250 tall, with the ground in the origin. In Gävle they tend to catch fire. */
export default function StrawGoat() {
  const goat = useRef<SVGGElement>(null)

  function setOnFire() {
    if (
      prefersReducedMotion() ||
      goat.current?.getAnimations({ subtree: true }).some(({ id }) => id === 'fire')
    )
      return
    const animate = (selector: string, keyframes: Keyframe[], options: KeyframeAnimationOptions) =>
      goat.current?.querySelector(selector)?.animate(keyframes, { id: 'fire', duration: 7000, ...options })
    animate(
      '.goat-flames',
      [
        { opacity: 0, scale: '1 0.2' },
        { opacity: 1, scale: '1 1', offset: 0.12 },
        { opacity: 1, scale: '1 1.1', offset: 0.55 },
        { opacity: 0, scale: '1 0.3', offset: 0.72 },
        { opacity: 0, scale: '1 0.2' },
      ],
      {},
    )
    // Burnt down, and then there is a new one
    animate(
      '.goat-straw',
      [
        { opacity: 1 },
        { opacity: 1, offset: 0.25 },
        { opacity: 0, offset: 0.6 },
        { opacity: 0, offset: 0.88 },
        { opacity: 1 },
      ],
      {},
    )
  }

  return (
    <g ref={goat} className="straw-goat" onClick={setOnFire}>
      <path
        d="M-56-92V0M-26-92V0M50-92V0M80-92V0M-54-104H62M66-104L104-166M104-166L150-150"
        stroke="#1a2138"
        strokeWidth="8"
        strokeLinecap="round"
        fill="none"
      />
      <g className="goat-straw">
        <path d="M-55-96V-4M-25-96V-4M51-96V-4M81-96V-4" {...straw} strokeWidth="22" />
        <path d="M-54-104H62" {...straw} strokeWidth="48" strokeLinecap="butt" />
        <path d="M-58-104L-84-132M62-106L106-168" {...straw} strokeWidth="38" />
        <path d="M104-172L156-148" {...straw} strokeWidth="26" />
        <path
          d="M108-184C104-236 62-258 26-238C-4-220 0-186 24-184C40-184 42-200 32-206"
          {...straw}
          strokeWidth="13"
        />
        <path d="M118-186C116-230 84-246 56-232" {...straw} stroke="#c9943a" strokeWidth="10" />
        <path d="M146-142L140-108" {...straw} strokeWidth="9" />
        <path
          d="M-60-4V-90M-50-4V-90M-30-4V-90M-20-4V-90M46-4V-90M56-4V-90M76-4V-90M86-4V-90M-52-118H58M-52-108H58M-52-96H58M-52-88H58M60-94L96-152M70-118L112-176M112-170L150-152"
          fill="none"
          stroke="#c9943a"
          strokeWidth="2.500"
          strokeLinecap="round"
        />
        <path d={RIBBONS} fill="none" stroke="#d8343c" strokeWidth="7" />
        <path d="M92-122L74-98L84-96L82-84L102-114Z" fill="#d8343c" />
        <circle cx="120" cy="-170" r="3.500" fill="#1a2138" />
      </g>
      <g className="goat-flames" opacity="0">
        <path
          d="M-96 0C-120-60-84-90-90-140C-58-118-62-90-44-84C-40-130-60-170-22-220C-14-170 22-160 20-110C40-130 32-176 66-250C72-190 118-180 112-120C132-136 130-160 148-178C156-120 140-50 104 0Z"
          fill="#ff7a1c"
        />
        <path
          d="M-70 0C-88-40-58-66-62-98C-40-84-40-60-26-56C-22-90-34-116-8-150C-2-112 22-106 20-70C36-84 36-116 60-160C66-118 98-112 92-70C104-80 106-94 116-104C120-62 106-30 82 0Z"
          fill="#ffd25e"
        />
      </g>
    </g>
  )
}
