import type { MouseEvent } from 'react'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'

/** Somebody made a wave. */
function rock({ currentTarget }: MouseEvent<SVGSVGElement>) {
  if (prefersReducedMotion()) return
  const transform = ['none', 'rotate(-9deg)', 'rotate(8deg)', 'rotate(-5deg)', 'rotate(3deg)', 'none']
  currentTarget.querySelector('.float')?.animate({ transform }, { duration: 1400, easing: 'ease-in-out' })
}

/** An inflatable flamingo and a beach ball next to it. */
export default function FlamingoFloat() {
  return (
    <svg className="float-scene" viewBox="0 0 640 600" aria-hidden="true" focusable="false" onClick={rock}>
      {/* Looks away from the text */}
      <g transform="translate(672 0) scale(-1 1)">
        <g className="ripples">
          <ellipse cx="352" cy="474" rx="292" ry="112" />
          <ellipse cx="352" cy="468" rx="264" ry="98" />
        </g>

        <g className="float">
          {/* Tail, behind the ring */}
          <path d="M556 344C566 300 594 268 632 258C642 304 626 350 588 384Z" className="float-pink" />
          <path
            d="M632 258C642 304 626 350 588 384L576 366C606 338 624 304 632 258Z"
            className="float-shade"
          />

          {/* The ring, with the hole in the middle */}
          <path
            d="M110 402C110 318 218 258 354 258S598 318 598 402S490 548 354 548S110 486 110 402ZM246 372C246 402 300 420 366 420S486 402 486 372S432 322 366 322S246 342 246 372Z"
            fillRule="evenodd"
            className="float-pink"
          />
          <path
            d="M246 372C246 342 300 322 366 322S486 342 486 372C470 354 424 344 366 344S262 354 246 372Z"
            className="float-shade"
          />
          <path
            d="M110 402C110 486 218 548 354 548S598 486 598 402C588 462 484 512 354 512S120 462 110 402Z"
            className="float-shade"
          />
          <path d="M402 284C440 288 474 296 500 308" className="float-shine" />

          {/* The neck grows out of the ring */}
          <path
            d="M110 408C106 330 146 290 192 246C224 214 230 184 212 156L256 92C302 158 292 236 252 290C232 318 232 344 254 384C228 424 160 440 110 408Z"
            className="float-pink"
          />
          <path
            d="M256 92C302 158 292 236 252 290C232 318 232 344 254 384C212 352 204 312 230 272C264 222 276 164 256 92Z"
            className="float-shade"
          />
          <path d="M136 392C130 350 144 326 166 302" className="float-shine" />

          {/* Head */}
          <path
            d="M152 72C118 78 90 104 82 142C76 174 86 202 104 212C110 188 128 168 162 154C178 130 172 92 152 72Z"
            className="float-beak"
          />
          <path
            d="M83 138C76 172 86 202 104 212C109 193 121 177 139 165C117 163 97 153 83 138Z"
            className="float-ink"
          />
          <ellipse cx="198" cy="106" rx="66" ry="57" className="float-pink" />
          <circle cx="186" cy="96" r="15" fill="#fff" />
          <circle cx="183" cy="97" r="8.500" className="float-ink" />
          <circle cx="180" cy="94" r="3" fill="#fff" />
          <ellipse cx="204" cy="128" rx="13" ry="8" className="float-shade" />

          {/* Wing */}
          <path
            d="M276 462C304 428 376 430 404 464C418 480 440 482 462 470C450 514 404 536 352 530C302 524 268 498 276 462Z"
            className="float-light"
          />
          <path d="M304 462C324 448 350 446 370 456" className="float-shine" />
        </g>

        <g className="ball" transform="translate(592 548)">
          <ellipse cx="0" cy="38" rx="60" ry="12" className="ball-water" />
          <circle r="44" fill="#fff" />
          <path d="M0-44A44 44 0 0 1 38-22L0-4Z" className="float-pink" />
          <path d="M38 22A44 44 0 0 1 0 44V-4Z" className="ball-yellow" />
          <path d="M-38 22A44 44 0 0 1-38-22L0-4Z" className="ball-blue" />
          <circle cy="-4" r="7" fill="#fff" />
        </g>
      </g>
    </svg>
  )
}
