/** Original ivy, drawn from a few numbers so that every vine looks a little different. */

export interface Leaf {
  x: number
  y: number
  angle: number
  size: number
  tone: number
}

export interface Vine {
  stem: string
  leaves: Leaf[]
}

/** A five-pointed ivy leaf. The stalk is at 0,0 and the tip points along the x axis. */
export const LEAF = 'M0 0C-3 -7 -1 -14 5 -17C8 -13 10 -11 13 -11C18 -14 22 -14 27 -12C27 -8 29 -4 40 0C29 4 27 8 27 12C22 14 18 14 13 11C10 11 8 13 5 17C-1 14 -3 7 0 0Z'
export const VEINS = 'M2 0H31M8 0L8 -9M8 0L8 9M15 0L23 -8M15 0L23 8'

/** Always gives the same numbers for the same seed, so nothing moves between renders. */
export function randomFrom(seed: number) {
  let state = seed
  return () => {
    state = (state * 16807) % 2147483647
    return state / 2147483647
  }
}

const round = (value: number) => Math.round(value * 10) / 10

/** Puts leaves on both sides of a line of points. */
export function growVine(points: [number, number][], size: number, random: () => number): Vine {
  const leaves = points.slice(1).map(([x, y], i): Leaf => {
    const [px, py] = points[i]
    const along = (Math.atan2(y - py, x - px) * 180) / Math.PI
    const side = i % 2 ? 1 : -1
    // Smaller towards the tip
    const grown = 1 - (0.5 * i) / points.length
    return {
      x: round(x),
      y: round(y),
      angle: Math.round(along + side * (45 + random() * 40)),
      size: round(size * grown * (0.75 + random() * 0.5) * 100) / 100,
      tone: Math.floor(random() * 4),
    }
  })
  return { stem: 'M' + points.map(([x, y]) => `${round(x)} ${round(y)}`).join('L'), leaves }
}

/** A vine that hangs straight down with a soft wave. */
export function hangingVine(x: number, y: number, length: number, size: number, random: () => number): Vine {
  const step = 24 * size
  const phase = random() * 6
  const points = Array.from({ length: Math.max(3, Math.round(length / step)) }, (_, i): [number, number] => {
    const down = i * step
    return [x + Math.sin(down / 46 + phase) * 10 * Math.min(1, down / 60), y + down]
  })
  return growVine(points, size, random)
}
