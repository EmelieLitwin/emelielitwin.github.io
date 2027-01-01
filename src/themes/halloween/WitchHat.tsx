import { EMBER, GLOW, INK, INK_LIGHT } from './colors'

/** A worn witch hat, 220 wide, with the middle of the brim in the origin. */
export default function WitchHat() {
  return (
    <>
      <path
        d="M-112 4C-96-16-50-22 0-22S98-16 112 6L96 8L90 16L74 13L62 21L40 17L24 23L2 19L-20 24L-42 17L-58 22L-76 13L-88 17L-96 8Z"
        fill={INK}
      />
      <path
        d="M-56-4C-50-44-44-62-34-84L-40-96L-26-104C-16-130 8-150 46-148L78-132C54-136 40-130 30-114L38-102L34-92C42-62 50-34 56-4Q0 14-56-4Z"
        fill={INK}
      />
      <path d="M-26-104C-16-130 8-150 46-148L78-132C54-136 40-130 30-114Q4-116-26-104Z" fill={INK_LIGHT} />
      <path d="M-53-25Q0-8 52-25L56-4Q0 14-56-4Z" fill={EMBER} />
      <path d="M-14-20H14V9H-14ZM-6-12V1H6V-12Z" fill={GLOW} fillRule="evenodd" />
    </>
  )
}
