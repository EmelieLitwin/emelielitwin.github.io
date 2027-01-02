import type { MouseEvent } from 'react'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'

/** It is ticklish. */
function wiggle({ currentTarget }: MouseEvent<SVGSVGElement>) {
  if (prefersReducedMotion()) return
  const transform = ['none', 'rotate(-7deg)', 'rotate(7deg)', 'rotate(-5deg)', 'rotate(4deg)', 'none']
  currentTarget.querySelector('.nigiri')?.animate({ transform }, { duration: 750, easing: 'ease-in-out' })
}

/** A salmon nigiri that chopsticks have picked up from a board with a maki, wasabi and ginger. */
export default function HappyNigiri() {
  return (
    <svg className="sushi-scene" viewBox="0 0 640 610" aria-hidden="true" focusable="false" onClick={wiggle}>
      <ellipse cx="320" cy="586" rx="270" ry="16" className="su-shadow" />
      <path
        d="M132 520H186V574Q186 584 176 584H142Q132 584 132 574ZM454 520H508V574Q508 584 498 584H464Q454 584 454 574Z"
        className="su-wood-dark"
      />
      <rect x="52" y="486" width="536" height="46" rx="16" className="su-wood" />
      <path d="M52 510H588V516Q588 532 572 532H68Q52 532 52 516Z" className="su-wood-dark" />
      <ellipse cx="300" cy="488" rx="120" ry="8" className="su-shadow nigiri-shadow" />

      <g transform="translate(128 434)">
        <circle r="56" className="su-nori" />
        <circle r="45" className="su-rice" />
        <rect x="-25" y="-24" width="27" height="30" rx="8" className="su-tuna" />
        <rect x="7" y="-21" width="19" height="27" rx="8" className="su-avocado" />
        <rect x="-19" y="11" width="39" height="15" rx="7" className="su-tamago" />
      </g>
      <path
        d="M476 488C470 462 486 440 506 444C512 426 540 426 546 444C566 444 576 466 568 488Z"
        className="su-wasabi"
      />
      <path d="M496 468Q512 458 526 468M522 452Q534 446 544 454" className="su-wasabi-line" />
      <path
        d="M420 488C414 462 430 450 442 460C448 444 470 450 468 468C480 470 478 484 474 488Z"
        className="su-ginger"
      />
      <path d="M432 476Q440 464 450 474M452 484Q458 472 466 478" className="su-ginger-line" />

      <g className="nigiri">
        <path d="M626 34L198 214" className="chopstick chopstick-back" />
        <path
          d="M142 306C132 250 176 222 232 226H408C468 222 508 252 498 308C494 362 458 384 410 384H232C182 384 146 362 142 306Z"
          className="su-rice"
        />
        <path
          d="M120 262C100 168 172 128 262 130H388C482 128 544 176 520 266C508 306 472 288 438 276Q320 246 204 276C166 290 130 304 120 262Z"
          className="su-salmon"
        />
        <path
          d="M206 136Q172 196 196 272M282 130Q246 184 268 260M360 130Q326 182 348 258M434 135Q404 190 426 268"
          className="salmon-stripe"
        />
        <path d="M168 168Q190 148 224 146" className="salmon-shine" />
        <path d="M634 86L214 232" className="chopstick" />
        <g className="nigiri-eyes">
          <circle cx="262" cy="312" r="15" />
          <circle cx="378" cy="312" r="15" />
          <circle cx="257" cy="307" r="5" fill="#fff" />
          <circle cx="373" cy="307" r="5" fill="#fff" />
        </g>
        <path d="M296 330Q320 358 344 330" className="nigiri-smile" />
        <ellipse cx="226" cy="338" rx="18" ry="12" className="su-ginger" />
        <ellipse cx="414" cy="338" rx="18" ry="12" className="su-ginger" />
      </g>
    </svg>
  )
}
