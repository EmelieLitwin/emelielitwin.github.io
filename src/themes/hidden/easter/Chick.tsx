import type { ReactNode } from 'react'

const SIDES = [1, -1]

interface ChickProps {
  /** Something to wear on the head. Without it there is a tuft. */
  hat?: ReactNode
  /** Only the head and the shoulders, for a chick in an egg */
  isHatching?: boolean
}

/** A round and fluffy chick that stands at 0, 0 and is about 115 high. */
export default function Chick({ hat, isHatching }: ChickProps) {
  return (
    <g>
      {isHatching ? (
        <path d="M-62 60V6C-58-20-40-26 0-26S58-20 62 6V60Z" className="chick-body" />
      ) : (
        <path
          d="M-16-4V9M-16 9L-25 13M-16 9V15M-16 9L-7 13M16-4V9M16 9L25 13M16 9V15M16 9L7 13"
          className="chick-leg"
        />
      )}
      {!hat && (
        <path
          d="M-6-106C-15-116-9-124-2-116C-3-129 9-129 7-116C14-121 19-113 8-104Z"
          className="chick-body"
        />
      )}

      {/* The head, with fluff on the cheeks */}
      <path
        d="M0-112C36-112 60-88 60-58C70-60 72-50 64-48C71-45 67-36 59-38C62-30 54-26 49-30C40-10 22 0 0 0S-40-10-49-30C-54-26-62-30-59-38C-67-36-71-45-64-48C-72-50-70-60-60-58C-60-88-36-112 0-112Z"
        className="chick-body"
      />
      {SIDES.map((side) => (
        <g key={side} transform={`scale(${side} 1)`}>
          {!isHatching && <path d="M44-34C60-30 66-16 58-4C47-4 40-14 38-24Z" className="chick-wing" />}
          <ellipse rx="5.400" ry="3" className="chick-blush" transform="translate(33 -83) rotate(22)" />
          <ellipse cx="45" cy="-47" rx="9" ry="6.800" className="chick-blush" />
          <ellipse cx="27" cy="-61" rx="8.600" ry="11" className="ink" />
        </g>
      ))}
      <circle cx="30" cy="-65.500" r="2.900" fill="#fff" />
      <circle cx="-24" cy="-65.500" r="2.900" fill="#fff" />
      <path
        d="M-10.500-50C-6-51-4-57 0-57S6-51 10.500-50C7-45 4-44 0-44S-7-45-10.500-50Z"
        className="chick-blush"
      />
      <path d="M-11.500-50.500Q0-47 11.500-50.500" className="chick-smile" />
      {hat}
    </g>
  )
}
