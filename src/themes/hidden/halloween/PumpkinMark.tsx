import Pumpkin from './Pumpkin'

/** Marks a job with a lantern, each with a face of its own. */
export default function PumpkinMark({ index }: { index: number }) {
  return (
    <svg className="pumpkin-mark" viewBox="-108 -114 216 194" focusable="false">
      <Pumpkin face={index} />
    </svg>
  )
}
