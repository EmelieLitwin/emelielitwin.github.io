import { BONE, INK, SHADE } from './colors'

const bone = { fill: 'none', stroke: BONE, strokeLinecap: 'round', strokeLinejoin: 'round' } as const

/** A skull, 84 wide, with its middle in the origin. */
export function Skull() {
  return (
    <>
      <path
        d="M0-42C32-42 44-22 44 0C44 14 36 20 29 24V37Q29 46 20 46H-20Q-29 46-29 37V24C-36 20-44 14-44 0C-44-22-32-42 0-42Z"
        fill={BONE}
      />
      <path d="M20-37C38-30 44-16 44 0C44 14 36 20 29 24V37Q29 46 20 46C28 20 38-10 20-37Z" fill={SHADE} />
      <ellipse cx="-17" cy="0" rx="12" ry="13" fill={INK} />
      <ellipse cx="17" cy="0" rx="12" ry="13" fill={INK} />
      <circle cx="-14" cy="-4" r="3" fill="#fff" />
      <circle cx="20" cy="-4" r="3" fill="#fff" />
      <path d="M0 13L-5 21H5Z" fill={INK} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <path
        d="M-20 30Q0 38 20 30M-10 28V38M0 30V40M10 28V38"
        fill="none"
        stroke={INK}
        strokeWidth="3"
        strokeLinecap="round"
      />
    </>
  )
}

/** A hand that reaches up, about 80 wide, with the wrist in the origin. */
export function BoneHand() {
  return (
    <>
      <path d="M-5 60V8M7 60V8" {...bone} strokeWidth="8" />
      <path d="M-20-8Q-22-30-14-34H16Q24-30 22-8Q12 8 0 8T-20-8Z" fill={BONE} />
      <path d="M-8-30V-8M1-31V-8M10-30V-8" fill="none" stroke={SHADE} strokeWidth="3" strokeLinecap="round" />
      <path
        d="M-16-38L-22-56M-25-66L-29-80M-4-42L-6-64M-7-75L-8-90M8-42L10-63M11-74L13-88M19-37L26-53M30-62L35-74M-24-12L-38-22M-46-30L-52-42"
        {...bone}
        strokeWidth="9"
      />
    </>
  )
}

/** A skeleton that dances with its arms in the air, about 250 tall, with the ground in the origin. */
export function DancingSkeleton() {
  return (
    <>
      <path d="M-10-96L-30-52L-14-8M10-96L40-66L30-22" {...bone} strokeWidth="9" />
      <path d="M-16-6H-34M28-20L46-28" {...bone} strokeWidth="11" />
      <path d="M0-176V-104" {...bone} strokeWidth="10" />
      <path d="M-20-104Q0-88 20-104Q14-84 0-90Q-14-84-20-104Z" {...bone} fill={BONE} strokeWidth="7" />
      <path
        d="M-28-164Q0-178 28-164M-27-149Q0-160 27-149M-22-134Q0-143 22-134"
        {...bone}
        stroke={SHADE}
        strokeWidth="7"
      />
      <g className="skeleton-arm">
        <path d="M-28-166L-58-150L-76-184" {...bone} strokeWidth="9" />
        <path d="M-76-186L-88-200M-77-188L-78-206M-75-188L-66-202" {...bone} strokeWidth="6" />
      </g>
      <g className="skeleton-arm is-right">
        <path d="M28-166L60-178L66-218" {...bone} strokeWidth="9" />
        <path d="M66-220L55-234M67-222L68-240M68-220L80-233" {...bone} strokeWidth="6" />
      </g>
      <g className="skeleton-head">
        <g transform="translate(0 -216) scale(.9)">
          <Skull />
        </g>
      </g>
    </>
  )
}
