import { GLOW, INK, INK_LIGHT, ORANGE } from './colors'

/** A witch hat, 210 wide, with the middle of the brim in the origin. */
export default function WitchHat() {
  return (
    <>
      <ellipse rx="105" ry="21" fill={INK} />
      <path
        d="M-54-2C-48-50-32-96-8-132C2-148 34-150 58-126C40-130 28-122 30-108C38-72 48-38 54-2Q0 16-54-2Z"
        fill={INK}
      />
      <path d="M-8-132C2-148 34-150 58-126C40-130 28-122 30-108Q12-112-8-132Z" fill={INK_LIGHT} />
      <path d="M-51-24Q0-8 50-24L54-2Q0 16-54-2Z" fill={ORANGE} />
      <path d="M-13-19H13V9H-13ZM-5-11V1H5V-11Z" fill={GLOW} fillRule="evenodd" />
    </>
  )
}
