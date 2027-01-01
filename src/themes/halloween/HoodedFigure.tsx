import { EMBER, GLOW, INK } from './colors'

/** Someone without a face who holds up a lantern, about 260 tall, with the ground in the origin. */
export default function HoodedFigure() {
  return (
    <>
      <defs>
        <linearGradient id="cloak" x1="0" x2="1">
          <stop stopColor="#02090c" />
          <stop offset="0.45" stopColor="#14363e" />
          <stop offset="1" stopColor="#02090c" />
        </linearGradient>
        <radialGradient id="lantern-light">
          <stop stopColor={GLOW} stopOpacity="0.75" />
          <stop offset="0.3" stopColor={EMBER} stopOpacity="0.35" />
          <stop offset="1" stopColor={EMBER} stopOpacity="0" />
        </radialGradient>
      </defs>
      <path
        d="M30-176C58-182 82-178 104-170L112-176L116-160L108-150L98-154C96-130 88-112 80-96L72-118L62-88L54-120L30-104Z"
        fill="#0a232a"
      />
      <path
        d="M0-262C26-262 36-236 34-208C52-196 58-172 56-140L70 2L52-10L42 6L26-6L10 8L-6-6L-22 7L-38-8L-54 5L-70-4L-56-140C-58-172-52-196-34-208C-36-236-26-262 0-262Z"
        fill="url(#cloak)"
      />
      <path
        d="M-20-214C-22-236-14-248 0-248S22-236 20-214C18-196 8-186 0-184C-8-186-18-196-20-214Z"
        fill={INK}
      />
      <path
        d="M-30-170Q-40-90-38-14M-8-176Q-14-90-8-12M20-172Q30-90 26-14"
        fill="none"
        stroke={INK}
        strokeWidth="4"
        strokeLinecap="round"
      />
      <circle cx="112" cy="-116" r="120" className="lantern-light" fill="url(#lantern-light)" />
      <path
        d="M112-158V-140M100-140H124L128-96H96ZM104-140Q112-154 120-140"
        fill={INK}
        stroke={INK}
        strokeWidth="4"
      />
      <path d="M104-132H120L122-102H102Z" fill={GLOW} />
      <path d="M112-132V-102" stroke={INK} strokeWidth="2.500" />
    </>
  )
}
