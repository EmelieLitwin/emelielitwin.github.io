interface Props {
  y: number
  width: number
  height: number
}

/** Three banks of fog that drift past each other. Its middle is in x 0. */
export default function Fog({ y, width, height }: Props) {
  return (
    <>
      <defs>
        <radialGradient id="fog-bank">
          <stop stopColor="#b9a6e0" stopOpacity="0.42" />
          <stop offset="0.55" stopColor="#9c86cc" stopOpacity="0.16" />
          <stop offset="1" stopColor="#9c86cc" stopOpacity="0" />
        </radialGradient>
      </defs>
      {[-0.3, 0.28, 0].map((x, i) => (
        <ellipse
          key={x}
          className="fog"
          cx={x * width}
          cy={y + (i - 1) * height * 0.14}
          rx={width * (0.34 + i * 0.07)}
          ry={height / 2}
          fill="url(#fog-bank)"
          style={{ animationDelay: `${i * -5}s` }}
        />
      ))}
    </>
  )
}
