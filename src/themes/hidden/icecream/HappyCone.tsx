import { useId, type MouseEvent } from 'react'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'

const SCOOP =
  'M72 258C40 258 32 300 62 312C78 319 92 312 104 314C120 334 148 328 164 320C184 338 214 336 230 322C250 336 276 332 292 318C312 326 330 320 344 314C388 316 390 264 348 258C372 120 300 44 210 44S48 120 72 258Z'
const SAUCE =
  'M70 180C80 96 138 44 210 44S340 96 350 180C348 204 320 202 313 180C306 160 286 162 281 184C274 226 236 224 230 188C225 162 201 162 196 180C190 208 155 206 149 180C142 158 121 162 115 186C108 206 76 204 70 180Z'
const CONE = 'M126 396Q210 414 294 396L228 606Q210 636 192 606Z'

/** Where the sprinkles are on the sauce, and how they are turned. */
const SPRINKLES = [
  [134, 128, 35],
  [176, 88, -30],
  [222, 74, 70],
  [268, 96, 20],
  [212, 126, -50],
  [306, 142, 60],
  [256, 148, -15],
  [100, 166, 80],
  [166, 146, 10],
]

/** Small stars around it. */
const STARS = [
  [22, 92, 1],
  [398, 70, 1.2],
  [378, 420, 0.9],
  [44, 440, 1.1],
]
const STAR = 'M0-15L4.500-5L15-4L7 3.500L9.500 14L0 8.500L-9.500 14L-7 3.500L-15-4L-4.500-5Z'

/** The scoop gives way a little when somebody pokes it. */
function wobble({ currentTarget }: MouseEvent<SVGSVGElement>) {
  if (prefersReducedMotion()) return
  currentTarget
    .querySelector('.scoop')
    ?.animate(
      { transform: ['none', 'scale(1.06, 0.92)', 'scale(0.96, 1.05)', 'scale(1.02, 0.98)', 'none'] },
      { duration: 700, easing: 'ease-in-out' },
    )
}

/** A small and happy strawberry ice cream, with sauce and sprinkles. */
export default function HappyCone() {
  const clip = useId()

  return (
    <svg className="cone-scene" viewBox="0 24 420 616" aria-hidden="true" focusable="false" onClick={wobble}>
      <clipPath id={`${clip}cone`}>
        <path d={CONE} />
      </clipPath>
      <clipPath id={`${clip}scoop`}>
        <path d={SCOOP} />
      </clipPath>

      <g clipPath={`url(#${clip}cone)`}>
        <rect x="110" y="380" width="200" height="260" className="cone" />
        <path
          d="M112 452L236 640M152 396L270 590M214 396L310 540M308 452L184 640M268 396L150 590M206 396L110 540"
          className="cone-lines"
        />
        <path d="M262 380H320L226 640H196Z" className="cone-shade" />
      </g>
      <path d={CONE} className="outline" />
      <path d="M92 322H328L312 388Q210 414 108 388Z" className="cone outline" />
      <path d="M290 330H320L306 386L280 392Z" className="cone-shade" />
      <path d="M112 336L122 376" className="shine" />

      <g className="scoop">
        <g clipPath={`url(#${clip}scoop)`}>
          <rect x="20" y="30" width="380" height="320" className="scoop-body" />
          <path d="M330 120C352 200 346 262 300 300L400 340V100Z" className="scoop-shade" />
        </g>
        <path d={SAUCE} className="sauce outline" />
        <path d="M104 142C116 106 142 82 172 70" className="shine" />
        {SPRINKLES.map(([x, y, turn], i) => (
          <rect
            key={i}
            x="-13"
            y="-5.500"
            width="26"
            height="11"
            rx="5.500"
            transform={`translate(${x} ${y}) rotate(${turn})`}
            className={`sprinkle-${i % 4}`}
          />
        ))}
        <path d={SCOOP} className="outline" />
        <path d="M84 288Q104 278 126 290M292 292Q314 278 336 288" className="scoop-fold" />
        <g className="cone-eyes">
          <circle cx="146" cy="240" r="13" />
          <circle cx="274" cy="240" r="13" />
          <circle cx="141" cy="235" r="4.500" fill="#fff" />
          <circle cx="269" cy="235" r="4.500" fill="#fff" />
        </g>
        <path d="M190 246Q210 268 230 246" className="cone-smile" />
        <ellipse cx="118" cy="266" rx="16" ry="10" className="cone-cheek" />
        <ellipse cx="302" cy="266" rx="16" ry="10" className="cone-cheek" />
      </g>

      {STARS.map(([x, y, size], i) => (
        <path
          key={i}
          d={STAR}
          transform={`translate(${x} ${y}) scale(${size}) rotate(${i * 20 - 15})`}
          className={`cone-star sprinkle-${(i + 1) % 4}`}
        />
      ))}
    </svg>
  )
}
