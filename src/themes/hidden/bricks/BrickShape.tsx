import { brickPaths, type Brick } from './bricks'

interface BrickShapeProps {
  brick: Brick
  layer: number
  /** Without, when another brick hides them. */
  hasStuds?: boolean
}

/** One brick, with its three visible sides and its studs. */
export default function BrickShape({ brick, layer, hasStuds = true }: BrickShapeProps) {
  const { left, right, top, shine, studSides, studTops } = brickPaths(brick, layer)
  return (
    <g className={`brick brick-${brick.color}`}>
      <path d={left} className="brick-left" />
      <path d={right} className="brick-right" />
      <path d={top} className="brick-top" />
      <path d={shine} className="brick-shine" />
      {hasStuds && (
        <>
          <path d={studSides} className="brick-left" />
          <path d={studTops} className="brick-stud" />
        </>
      )}
    </g>
  )
}
