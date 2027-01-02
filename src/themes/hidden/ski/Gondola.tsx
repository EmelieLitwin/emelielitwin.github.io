import { useId, type MouseEvent } from 'react'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'

const WINDOW = 'M150 262H410Q430 262 430 282V382H130V282Q130 262 150 262Z'

/** Hold on tight. */
function swing({ currentTarget }: MouseEvent<SVGSVGElement>) {
  if (prefersReducedMotion()) return
  const rotate = ['0deg', '13deg', '-11deg', '8deg', '-5deg', '2deg', '0deg']
  currentTarget.querySelector('.cabin')?.animate({ rotate }, { duration: 2600, easing: 'ease-in-out' })
}

/** A cable car on its way up, with skis on the outside and snow on the roof. */
export default function Gondola() {
  const clip = useId()

  return (
    <svg className="gondola-scene" viewBox="0 0 560 560" aria-hidden="true" focusable="false" onClick={swing}>
      <clipPath id={clip}>
        <path d={WINDOW} />
      </clipPath>
      <path d="M-1400-4L1900 138" className="cable" />

      <g className="cabin">
        <path d="M234 64L326 68" className="cabin-wheels" />
        <path d="M280 66V150Q280 176 306 190" className="cabin-arm" />

        <path
          d="M104 246Q104 206 144 206H416Q456 206 456 246V430Q456 486 400 486H160Q104 486 104 430Z"
          className="cabin-body"
        />
        <path d="M104 402H456V430Q456 486 400 486H160Q104 486 104 430Z" className="cabin-dark" />
        <path d="M104 402H456V414H104Z" className="stripe-sun" />
        <path d="M104 414H456V426H104Z" className="stripe-orange" />

        <path d={WINDOW} className="cabin-window" />
        <g clipPath={`url(#${clip})`}>
          <path d="M100 400L200 304L246 346L330 276L470 400Z" className="window-mountain" />
          <path d="M300 301L330 276L362 304L344 312L330 300L316 314Z" fill="#fff" />
          <path d="M172 250L120 400H160L212 250ZM232 250L180 400H194L246 250Z" fill="#fff" opacity="0.35" />
        </g>
        <path d="M280 262V382" className="cabin-frame" />
        <path d={WINDOW} className="cabin-frame" />

        {/* Skis in the holder */}
        <g className="cabin-skis">
          <path d="M476 462V250Q476 236 488 232" className="ski-teal" />
          <path d="M494 462V258Q494 244 506 240" className="ski-sun" />
          <path d="M462 438H508" className="cabin-holder" />
        </g>

        {/* Snow on the roof */}
        <path
          d="M92 222C84 196 108 178 134 184C146 160 186 156 204 172C224 148 268 150 284 168C306 150 346 152 360 172C384 158 416 166 424 184C452 178 476 198 466 222C460 236 440 234 430 226C420 240 396 240 386 228C372 244 342 242 332 230C316 246 286 244 276 230C260 246 232 242 222 230C206 244 176 242 166 228C152 242 128 240 120 226C110 236 96 234 92 222Z"
          fill="#fff"
        />
      </g>
    </svg>
  )
}
