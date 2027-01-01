import { Daffodil, Tulip } from './Flowers'

/** Marks a job with a flower beside the tracks of the hare. */
export default function FlowerMark({ index }: { index: number }) {
  const Flower = index % 2 ? Tulip : Daffodil
  return (
    <svg className="flower-mark" viewBox="-34 -124 68 128" focusable="false">
      <Flower x={0} y={0} color={index % 4 === 1 ? '#ff8fbd' : '#b9a2ff'} />
    </svg>
  )
}
