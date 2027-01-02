import Bauble from './Bauble'

/** Marks a job with a ball that hangs on the string of lights. */
export default function BaubleMark({ index }: { index: number }) {
  return (
    <svg className="bauble-mark" viewBox="-46 -64 92 110" focusable="false">
      <Bauble kind={index} />
    </svg>
  )
}
