import { Daffodil } from './Flowers'

/** Marks a job with a daffodil beside the tracks of the hare. */
export default function FlowerMark({ index }: { index: number }) {
  return (
    <svg className="flower-mark" viewBox="-36 -130 72 134" focusable="false">
      <Daffodil x={0} y={0} color={index % 2 ? '#fff' : undefined} />
    </svg>
  )
}
