import Bloom from './Bloom'
import { BLOOM_NAMES } from './blooms'

/** Marks a job with one of the seven kinds of flowers that you pick on Midsummer night. */
export default function FlowerMark({ index }: { index: number }) {
  const side = index % 2 ? -1 : 1
  return (
    <svg className="flower-mark" viewBox="-36 -36 72 124" focusable="false">
      <g transform={`scale(${side} 1)`}>
        <path d="M0 0Q10 40 0 86" className="stem" />
        <path d="M4 58Q26 54 32 34Q10 34 4 58ZM4 66Q-18 64-26 46Q-4 44 4 66Z" className="leaf" />
      </g>
      <Bloom name={BLOOM_NAMES[index % BLOOM_NAMES.length]} size={1.35} />
    </svg>
  )
}
