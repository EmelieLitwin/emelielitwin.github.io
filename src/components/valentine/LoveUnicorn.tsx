import Unicorn from '../ui/Unicorn'
import { HEART } from './heartShape'

/** Hearts on their way from the horn to the tail: size, how far from the middle of the stream, and tone. */
const STREAM = [
  { size: 64, off: 0, tone: 1 },
  { size: 40, off: -46, tone: 3 },
  { size: 84, off: 26, tone: 2 },
  { size: 48, off: 62, tone: 3 },
  { size: 58, off: -30, tone: 1 },
  { size: 36, off: 44, tone: 2 },
  { size: 76, off: -12, tone: 3 },
  { size: 44, off: 30, tone: 1 },
  { size: 54, off: -52, tone: 2 },
]
const SECONDS = 9

/** The unicorn in pink, with hearts streaming from its horn. */
export default function LoveUnicorn({ className }: { className: string }) {
  return (
    <div className={className}>
      <svg className="heart-stream" viewBox="0 -140 1000 1000" aria-hidden="true" focusable="false">
        {STREAM.map(({ size, off, tone }, i) => (
          <g
            key={i}
            className={`stream-heart logo-part-${tone}`}
            style={{ animationDuration: `${SECONDS}s`, animationDelay: `${(-i * SECONDS) / STREAM.length}s` }}
          >
            <path d={HEART} transform={`translate(0 ${off}) scale(${size / 48}) translate(-24 -23)`} />
          </g>
        ))}
      </svg>
      <Unicorn className="love-unicorn-body" />
    </div>
  )
}
