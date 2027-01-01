import type { MouseEvent } from 'react'
import { prefersReducedMotion } from '../../hooks/useReducedMotion'

/** Somebody made a wave. */
function rock({ currentTarget }: MouseEvent<SVGSVGElement>) {
  if (prefersReducedMotion()) return
  const transform = ['none', 'rotate(-9deg)', 'rotate(8deg)', 'rotate(-5deg)', 'rotate(3deg)', 'none']
  currentTarget.querySelector('.float')?.animate({ transform }, { duration: 1400, easing: 'ease-in-out' })
}

/** An inflatable flamingo with sunglasses, and a beach ball next to it. */
export default function FlamingoFloat() {
  return (
    <svg className="float-scene" viewBox="0 0 640 600" aria-hidden="true" focusable="false" onClick={rock}>
      <g className="ripples">
        <ellipse cx="312" cy="478" rx="306" ry="92" />
        <ellipse cx="312" cy="474" rx="278" ry="78" />
      </g>

      <g className="float">
        {/* The ring, with the hole in the middle */}
        <path
          d="M54 420C54 340 166 306 306 306S558 340 558 420S446 530 306 530S54 500 54 420ZM178 396C178 420 234 438 306 438S434 420 434 396S378 356 306 356S178 372 178 396Z"
          fillRule="evenodd"
          className="float-pink"
        />
        <path
          d="M178 396C178 372 234 356 306 356S434 372 434 396C420 376 370 368 306 368S192 376 178 396Z"
          className="float-shade"
        />
        <path
          d="M54 420C54 500 166 530 306 530S558 500 558 420C552 470 446 500 306 500S60 470 54 420Z"
          className="float-shade"
        />
        <path d="M84 402C96 366 140 342 190 332" className="float-shine" />

        {/* Tail */}
        <path
          d="M66 396C30 380 14 350 20 322C52 322 70 334 82 350C82 326 92 306 112 296C132 318 136 350 124 378Z"
          className="float-light"
        />

        {/* Neck and head */}
        <path d="M486 430C580 372 560 284 494 246C440 214 424 168 452 130" className="float-neck" />
        <path d="M520 372C546 334 536 292 498 262" className="float-shine" />
        <circle cx="440" cy="112" r="52" className="float-pink" />
        <path
          d="M402 84C360 92 334 118 334 150C334 166 352 168 360 156C370 140 388 138 404 142Z"
          className="float-beak"
        />
        <path
          d="M334 150C332 126 346 108 362 98C364 118 366 134 360 156C352 168 334 166 334 150Z"
          className="float-ink"
        />

        {/* Sunglasses */}
        <path d="M398 84H480" className="float-glasses-frame" />
        <path
          d="M396 82H436C438 108 428 120 414 120S394 106 396 82ZM442 82H484C486 108 476 122 462 122S440 108 442 82Z"
          className="float-ink"
        />
        <path d="M404 90L414 90M450 90L462 90" className="float-shine-small" />
      </g>

      <g className="ball" transform="translate(96 548)">
        <ellipse cx="0" cy="38" rx="60" ry="12" className="ball-water" />
        <circle r="44" fill="#fff" />
        <path d="M0-44A44 44 0 0 1 38-22L0-4Z" className="float-pink" />
        <path d="M38 22A44 44 0 0 1 0 44V-4Z" className="ball-yellow" />
        <path d="M-38 22A44 44 0 0 1-38-22L0-4Z" className="ball-blue" />
        <circle cy="-4" r="7" fill="#fff" />
      </g>
    </svg>
  )
}
