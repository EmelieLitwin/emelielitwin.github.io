import { useId } from 'react'

/** A soft, glossy heart that replaces the unicorn in the Valentine theme. Same look as the eyes in the portrait. */
const SHAPE =
  'M200 356C168 326 40 250 28 146C20 76 66 28 122 28C158 28 186 48 200 78C214 48 242 28 278 28C334 28 380 76 372 146C360 250 232 326 200 356Z'

export default function Heart({ className }: { className: string }) {
  // Several hearts can be on the page, and a hidden one must not lend its colors to the others
  const unique = useId()
  const id = (name: string) => `${unique}${name}`

  return (
    <svg className={className} viewBox="14 16 372 352" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={id('red')} x1="0.2" y1="0" x2="0.75" y2="1">
          <stop offset="0" stopColor="#ff7d9f" />
          <stop offset="0.45" stopColor="#ef2b61" />
          <stop offset="1" stopColor="#b5083f" />
        </linearGradient>
        <radialGradient id={id('light')} cx="0.27" cy="0.22" r="0.42">
          <stop offset="0" stopColor="#fff" stopOpacity="0.65" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={id('shade')} cx="0.42" cy="0.34" r="0.72">
          <stop offset="0.68" stopColor="#7d0430" stopOpacity="0" />
          <stop offset="1" stopColor="#7d0430" stopOpacity="0.45" />
        </radialGradient>
      </defs>
      <path d={SHAPE} fill={`url(#${id('red')})`} />
      <path d={SHAPE} fill={`url(#${id('shade')})`} />
      <path d={SHAPE} fill={`url(#${id('light')})`} />
      <path className="heart-gloss" d="M58 138C54 96 76 66 112 60" />
      <circle cx="62" cy="168" r="8" fill="#fff" opacity="0.9" />
    </svg>
  )
}
