/** A rocket on a stick, 212 high. The origin is where the stick goes into the ground. */
export default function Rocket() {
  return (
    <>
      <path d="M0-4V-118" stroke="#f3dcb8" strokeWidth="6" strokeLinecap="round" />
      <path d="M-15-176H15V-96H-15Z" fill="#e0527f" />
      <path d="M5-176H15V-96H5Z" fill="#b43366" />
      <path d="M-15-160H15V-148H-15ZM-15-124H15V-112H-15Z" fill="#f2cf82" />
      <path d="M-22-174L0-212L22-174Z" fill="#f2cf82" />
      <path d="M6-174L0-212L22-174Z" fill="#c8923f" />
      <path d="M-6-96H6V-88H-6Z" fill="#4b2a63" />
    </>
  )
}
