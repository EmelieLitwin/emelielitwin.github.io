/** The size of the picture that everything is placed in */
export const SCENE = { width: 1600, height: 900, waterline: 655 }

const CLIMB = 0.9 // seconds
const GRAVITY = 34
const COLORS = [
  ['#f2cf82', '#fff4d8'],
  ['#ff8fb1', '#ffd9e4'],
  ['#a9d8ff', '#ffffff'],
  ['#b79bff', '#f2cf82'],
]

interface Spark {
  x: number
  y: number
  color: number
}

interface Rocket {
  x: number
  y: number
  startX: number
  start: number
  colors: string[]
  sparks: Spark[]
  /** How long it glows, how fast the sparks slow down, and how long their tails are, in seconds */
  life: number
  drag: number
  tail: number
}

const between = (min: number, max: number) => min + Math.random() * (max - min)

export function createRocket(x: number, y: number, now: number): Rocket {
  const isWillow = Math.random() < 0.35
  const count = isWillow ? 70 : 90
  const speed = between(isWillow ? 190 : 260, isWillow ? 250 : 360)
  return {
    x,
    y,
    startX: x + between(-50, 50),
    start: now,
    // The willow is always gold
    colors: COLORS[isWillow ? 0 : Math.floor(Math.random() * COLORS.length)],
    sparks: Array.from({ length: count }, (_, i) => {
      const angle = (i / count) * Math.PI * 2 + between(-0.06, 0.06)
      // As if it was a ball: most of them near the edge
      const length = speed * Math.sqrt(1 - Math.random() ** 2.2)
      return { x: Math.cos(angle) * length, y: Math.sin(angle) * length, color: i % 2 }
    }),
    life: isWillow ? 3 : 2.1,
    drag: isWillow ? 1.5 : 1.9,
    tail: isWillow ? 0.55 : 0.22,
  }
}

export const isBurntOut = ({ start, life }: Rocket, now: number) => now - start > CLIMB + life

/** Draws a rocket as it looks at a certain time: first on its way up, then as a ball of sparks. */
export function drawRocket(context: CanvasRenderingContext2D, rocket: Rocket, now: number) {
  const age = now - rocket.start - CLIMB
  context.lineCap = 'round'

  if (age < 0) {
    const climb = (time: number) => {
      const part = 1 - (1 - Math.min(1, Math.max(0, 1 + time / CLIMB))) ** 2
      return [
        rocket.startX + (rocket.x - rocket.startX) * part,
        SCENE.waterline + (rocket.y - SCENE.waterline) * part,
      ] as const
    }
    context.globalAlpha = 0.8
    context.strokeStyle = '#ffe3a8'
    context.lineWidth = 2.5
    context.beginPath()
    context.moveTo(...climb(age - 0.12))
    context.lineTo(...climb(age))
    context.stroke()
    return
  }

  const fade = Math.max(0, 1 - age / rocket.life)
  const reach = (time: number) => (1 - Math.exp(-rocket.drag * time)) / rocket.drag
  const head = reach(age)
  const end = reach(Math.max(0, age - rocket.tail))
  const fallen = (GRAVITY * age * age) / 2
  const tailFallen = (GRAVITY * Math.max(0, age - rocket.tail) ** 2) / 2

  rocket.colors.forEach((color, colorIndex) => {
    context.beginPath()
    for (const spark of rocket.sparks) {
      if (spark.color !== colorIndex) continue
      // They crackle before they go out
      if (fade < 0.35 && Math.random() > fade * 2.6) continue
      context.moveTo(rocket.x + spark.x * end, rocket.y + spark.y * end + tailFallen)
      context.lineTo(rocket.x + spark.x * head, rocket.y + spark.y * head + fallen)
    }
    context.strokeStyle = color
    // A wide faint line under a thin one looks like a glow
    context.globalAlpha = fade * 0.18
    context.lineWidth = 9
    context.stroke()
    context.globalAlpha = Math.min(1, fade * 1.5)
    context.lineWidth = 2.2
    context.stroke()
  })
}
