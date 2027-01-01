import { BONE, BONE_DARK, EMBER, INK } from './colors'

type Point = [number, number]

/** Bones from joint to joint. The last one can be a claw. */
function Bones({
  joints,
  width = 7,
  hasClaw = false,
}: {
  joints: Point[]
  width?: number
  hasClaw?: boolean
}) {
  const round = hasClaw ? joints.slice(0, -1) : joints
  const line = round.map(([x, y]) => `${x} ${y}`).join('L')
  const [x, y] = round[round.length - 1]
  const [tipX, tipY] = joints[joints.length - 1]
  const [dx, dy] = [tipX - x, tipY - y]
  const thick = (width * 0.62) / Math.hypot(dx, dy)
  return (
    <>
      <path d={`M${line}`} fill="none" stroke={BONE} strokeWidth={width * 0.72} strokeLinejoin="round" />
      {hasClaw && (
        <path
          d={`M${x - dy * thick} ${y + dx * thick}L${tipX} ${tipY}L${x + dy * thick} ${y - dx * thick}Z`}
          fill={BONE}
        />
      )}
      {round.map(([jointX, jointY], i) => (
        <circle key={i} cx={jointX} cy={jointY} r={width * 0.74} fill={BONE} />
      ))}
    </>
  )
}

/** A skull with its mouth open, 98 wide and 120 tall, with its middle in the origin. */
export function Skull() {
  return (
    <>
      <path d="M-31 26L-24 58Q0 74 24 58L31 26L18 40H-18Z" fill={INK} />
      <path d="M-34 24L-29 54Q-20 70 0 71T29 54L34 24L25 28L21 50Q0 57-21 50L-25 28Z" fill={BONE_DARK} />
      <path
        d="M-19 51L-17 43H-11L-10 53ZM-8 54L-7 45H-1V55ZM1 55V45H7L8 54ZM10 53L11 43H17L19 51Z"
        fill={BONE}
      />
      <path
        d="M0-54C34-54 51-31 49-4C48 8 43 13 42 21L30 27L27 38H-27L-30 27L-42 21C-43 13-48 8-49-4C-51-31-34-54 0-54Z"
        fill={BONE}
      />
      <path
        d="M22-49C43-40 51-22 49-4C48 8 43 13 42 21L30 27L27 38H17C24 24 40 8 37-12C36-28 31-40 22-49Z"
        fill={BONE_DARK}
      />
      <path
        d="M-38-8Q-34-20-17-13Q-5-7-8 6Q-15 17-29 13Q-41 7-38-8ZM38-8Q34-20 17-13Q5-7 8 6Q15 17 29 13Q41 7 38-8Z"
        fill={INK}
      />
      <circle cx="-20" cy="1" r="4" className="ember" fill={EMBER} />
      <circle cx="20" cy="1" r="4" className="ember" fill={EMBER} />
      <path d="M0 6L-8 22L-2 20L0 24L2 20L8 22Z" fill={INK} />
      <path
        d="M-21 29V38M-13 29V39M-5 30V39M5 30V39M13 29V39M21 29V38M12-54L7-41L16-33L11-22M-28-44L-22-34"
        fill="none"
        stroke={INK}
        strokeWidth="2.600"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </>
  )
}

const FINGERS: Point[][] = [
  [
    [-16, -34],
    [-26, -58],
    [-25, -76],
    [-15, -94],
  ],
  [
    [-5, -38],
    [-8, -68],
    [-4, -88],
    [7, -108],
  ],
  [
    [6, -38],
    [11, -66],
    [17, -84],
    [30, -98],
  ],
  [
    [16, -33],
    [28, -54],
    [38, -68],
    [53, -75],
  ],
  [
    [-18, -10],
    [-38, -22],
    [-49, -38],
    [-47, -58],
  ],
]

/** A hand that claws its way up, about 100 wide, with the wrist in the origin and the arm below it. */
export function BoneHand({ arm = 70 }: { arm?: number }) {
  return (
    <>
      <path d={`M-7 ${arm}V4M8 ${arm}V4`} stroke={BONE} strokeWidth="7" />
      <path d={`M-7 ${arm}V4`} stroke={BONE_DARK} strokeWidth="2.500" />
      <path
        d="M-16-6L-15-33M-6-8L-5-37M5-8L6-37M14-5L16-32"
        stroke={BONE}
        strokeWidth="6.500"
        strokeLinecap="round"
      />
      <path d="M-18-8Q0-16 17-8Q17 8 0 8T-18-8Z" fill={BONE} />
      {FINGERS.map((joints, i) => (
        <Bones key={i} joints={joints} hasClaw />
      ))}
    </>
  )
}

/** A skeleton that climbs out of its grave, about 210 tall, with the ground in the origin. */
export function RisingSkeleton() {
  return (
    <>
      <path d="M0 6V-100" stroke={BONE_DARK} strokeWidth="11" strokeDasharray="8 3" />
      <path
        d="M0-84C-40-88-50-66-34-54M0-66C-42-70-50-46-32-36M0-48C-38-52-44-28-28-20M0-30C-30-33-36-14-22-6M0-84C40-88 50-66 34-54M0-66C42-70 50-46 32-36M0-48C38-52 44-28 28-20M0-30C30-33 36-14 22-6"
        fill="none"
        stroke={BONE}
        strokeWidth="6.500"
        strokeLinecap="round"
      />
      <path d="M-50-96Q0-84 50-96" fill="none" stroke={BONE} strokeWidth="8" strokeLinecap="round" />
      {/* One arm holds on to the ground, and the other reaches for you */}
      <Bones
        joints={[
          [-52, -96],
          [-88, -52],
          [-96, -8],
        ]}
        width={10}
      />
      {[-122, -110, -98, -86].map((x, i) => (
        <Bones
          key={x}
          joints={[
            [-97 + i * 2, -8],
            [x, -12],
            [x - 5, 6],
          ]}
          width={5.5}
          hasClaw
        />
      ))}
      <g className="skeleton-arm">
        <Bones
          joints={[
            [52, -96],
            [92, -112],
            [104, -152],
          ]}
          width={10}
        />
        <g transform="translate(105 -156) rotate(8) scale(.62)">
          <path
            d="M-16-6L-15-33M-6-8L-5-37M5-8L6-37M14-5L16-32"
            stroke={BONE}
            strokeWidth="7"
            strokeLinecap="round"
          />
          <path d="M-18-8Q0-16 17-8Q17 8 0 8T-18-8Z" fill={BONE} />
          {FINGERS.map((joints, i) => (
            <Bones key={i} joints={joints} hasClaw />
          ))}
        </g>
      </g>
      <g className="skeleton-head">
        <g transform="translate(0 -158) rotate(-7) scale(.86)">
          <Skull />
        </g>
      </g>
    </>
  )
}
