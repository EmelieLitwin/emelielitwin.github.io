import { INK, MIST, MIST_DARK } from './colors'

const ARM_UP = 'M30-12C54-30 66-50 69-76L60-94L73-85L75-108L83-86L97-101L91-78L104-82L88-64C84-34 70-4 46 16Z'
const ARM_DOWN = 'M30-16C56-12 74 2 84 24L98 32L85 34L94 48L79 41L80 56L70 40L62 48L62 32C54 22 46 18 38 18Z'

interface Props {
  /** Raises its claws */
  isScary?: boolean
}

/** A wraith in rags, about 190 tall, with its middle in the origin. */
export default function Ghost({ isScary = false }: Props) {
  const arm = isScary ? ARM_UP : ARM_DOWN
  return (
    <>
      <path d={arm} fill={MIST_DARK} />
      <path d={arm} fill={MIST} transform="scale(-1 1)" />
      <path
        d="M0-90C27-90 37-64 33-38C49-24 56 0 52 30L62 78L47 60L44 96L29 66L21 112L7 72L-5 100L-14 68L-27 94L-32 62L-50 82L-52 30C-56 0-49-24-33-38C-37-64-27-90 0-90Z"
        fill={MIST}
      />
      <path
        d="M12-88C31-80 36-60 33-38C49-24 56 0 52 30L62 78L47 60L44 96L29 66C36 30 34-4 20-26C30-46 28-72 12-88Z"
        fill={MIST_DARK}
      />
      <path
        d="M-30-8Q-36 22-32 50M-12 24Q-16 46-12 60M10 26Q12 48 8 62"
        fill="none"
        stroke={MIST_DARK}
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M-29-62Q-13-64-5-46Q-5-33-14-33Q-27-38-29-62ZM29-62Q13-64 5-46Q5-33 14-33Q27-38 29-62Z"
        fill={INK}
      />
      <path d="M0-29Q11-28 12-4Q12 34 0 36T-12-4Q-11-28 0-29Z" fill={INK} />
    </>
  )
}
