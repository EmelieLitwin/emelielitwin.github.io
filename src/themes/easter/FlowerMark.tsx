import { Daffodil, GrapeHyacinth, Pansy, Tulip } from './Flowers'

const FLOWERS = [Daffodil, Tulip, GrapeHyacinth, Pansy]

/** Marks a job with a spring flower beside the tracks of the hare. */
export default function FlowerMark({ index }: { index: number }) {
  const Flower = FLOWERS[index % FLOWERS.length]
  return (
    <svg className="flower-mark" viewBox="-36 -130 72 134" focusable="false">
      <Flower x={0} y={0} size={Flower === Pansy ? 1.15 : 1} />
    </svg>
  )
}
