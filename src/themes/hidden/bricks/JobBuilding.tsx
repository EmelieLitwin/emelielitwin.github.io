import BrickShape from './BrickShape'
import Flowers from './Flowers'
import { BUILDINGS } from './buildings'
import { project, side, type Brick } from './bricks'

const LAWN: Brick = { x: -1, y: -1, w: 9, d: 14, color: 'mint', height: 0.35 }
const WHEELS = [1.6, 5.2, 9.8]
const TRUCK = 1
const YARN_SHOP = 5

/** True if no brick in the layer above hides the studs. */
const isOpen = (layers: Brick[][], { x, y, w, d }: Brick, layer: number) =>
  !layers[layer + 1]?.some((b) => b.x <= x && b.y <= y && b.x + b.w >= x + w && b.y + b.d >= y + d)

/** Where the job is, built of bricks on a lawn of its own. */
export default function JobBuilding({ index }: { index: number }) {
  const kind = index % BUILDINGS.length
  const layers = BUILDINGS[kind]

  return (
    <svg className="job-building" viewBox="-358 -262 462 448" focusable="false">
      <BrickShape brick={LAWN} layer={-0.35} />
      {kind === YARN_SHOP && (
        <g className="needles">
          <path d="M-5-3.600L5 4.400M5-3.600L-5 4.400" transform={side(1, 6, 9)} />
        </g>
      )}
      {layers.map((bricks, layer) =>
        bricks.map((brick) => (
          <BrickShape
            key={`${layer} ${brick.x} ${brick.y}`}
            brick={brick}
            layer={layer}
            hasStuds={isOpen(layers, brick, layer)}
          />
        )),
      )}
      {kind === TRUCK &&
        WHEELS.map((y) => (
          <g key={y} transform={side(5, y, 0.5)}>
            <circle r="1.150" className="wheel" />
            <circle r="0.520" className="wheel-hub" />
          </g>
        ))}
      {kind !== TRUCK && <Flowers {...project(7, 1.2, 0)} color={index % 2 ? 'sky' : 'yellow'} />}
      {kind !== TRUCK && <Flowers {...project(7, 10.6, 0)} isTurned color={index % 2 ? 'yellow' : 'sky'} />}
    </svg>
  )
}
