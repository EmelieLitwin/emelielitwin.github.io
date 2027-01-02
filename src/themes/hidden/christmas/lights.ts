/** Where the spruce stands in the picture of 1600 x 900, with its foot in x and y */
export const SPRUCE = { x: 1252, y: 752, height: 590 }

const COUNT = 46
const round = (n: number) => Math.round(n * 10) / 10

/** The bulbs in the spruce. They go around it, and the further down the wider. */
export const LIGHTS = Array.from({ length: COUNT }, (_, i) => {
  const down = Math.sqrt((i + 0.6) / COUNT)
  return {
    x: round(SPRUCE.x + Math.sin(i * 2.4) * (4 + down * 168)),
    y: round(SPRUCE.y - SPRUCE.height * (0.97 - down * 0.86) + Math.cos(i * 2.4) * 8),
    size: round(3.2 + down * 2),
  }
})
