import { BONE, EMBER, GLOW, INK, INK_LIGHT } from './colors'

/** A head that hisses, about 80 wide, with its middle in the origin. */
export function CatHead() {
  return (
    <>
      <path
        d="M-35 0L-43-50L-15-29H15L43-50L35 0L42 8L31 12L34 22L17 27L0 38L-17 27L-34 22L-31 12L-42 8Z"
        fill={INK}
      />
      <path d="M-32-18L-35-35L-22-25ZM32-18L35-35L22-25Z" fill={INK_LIGHT} />
      <g className="cat-eyes">
        <path d="M-29-14Q-12-14-5 2Q-22 7-29-14ZM29-14Q12-14 5 2Q22 7 29-14Z" fill={GLOW} />
        <path d="M-17-11L-14 2L-19 0ZM17-11L14 2L19 0Z" fill={INK} />
      </g>
      <path d="M-14 14Q0 7 14 14L9 30Q0 35-9 30Z" fill="#8e1f14" />
      <path d="M-11 13L-7 26L-3 11ZM11 13L7 26L3 11Z" fill={BONE} />
      <path d="M-4 6H4L0 11Z" fill={EMBER} />
    </>
  )
}

/** A black cat that arches its back, about 210 tall with its tail, with the ground in the origin. */
export function AngryCat() {
  return (
    <>
      <path
        d="M58-108L76-134L68-142L84-158L75-168L92-182L89-198L109-216L112-192L121-178L110-168L115-150L102-142L103-122L89-113L84-90Z"
        className="cat-tail"
        fill={INK}
      />
      <path
        d="M-62-74L-60-106L-51-99L-46-124L-37-115L-28-140L-19-129L-6-150L1-137L16-152L21-137L37-146L39-129L54-128L53-114L66-108L84-90L88-42L78-4L84 0H60L64-38L50-58L42-32L36-4L42 0H18L24-42L14-70L-14-68L-18-34L-20-4L-14 0H-38L-36-38L-42-56L-50-28L-52-4L-46 0H-70L-64-44Z"
        fill={INK}
        stroke={INK}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <g transform="translate(-76 -84) rotate(-8)">
        <CatHead />
      </g>
    </>
  )
}
