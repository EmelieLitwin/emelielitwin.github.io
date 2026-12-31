import { LEAF, VEINS, type Vine } from './ivy'

export default function IvyVine({ vine }: { vine: Vine }) {
  return (
    <>
      <path className="ivy-stem" d={vine.stem} />
      {vine.leaves.map(({ x, y, angle, size, tone }, i) => (
        <g key={i} className={`ivy-leaf ivy-tone-${tone}`} transform={`translate(${x} ${y}) rotate(${angle}) scale(${size})`}>
          <path d={LEAF} />
          <path className="ivy-veins" d={VEINS} />
        </g>
      ))}
    </>
  )
}
