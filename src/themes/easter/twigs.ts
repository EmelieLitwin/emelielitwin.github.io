/** Grows birch twigs that fork again and again. They look the same every time. */

const STEMS = 15
/** Degrees from straight up, for the stems furthest out */
const SPREAD = 62

type Level = 'stem' | 'branch' | 'shoot'
const NEXT = { stem: 'branch', branch: 'shoot', shoot: null } as const

/** A number from 0 to 1 that seems random, but is the same for the same seed */
const vary = (seed: number) => {
  const value = Math.sin(seed * 127.1) * 43758.5453
  return value - Math.floor(value)
}

const round = (value: number) => value.toFixed(1)

function growTwigs() {
  const paths: Record<Level, string> = { stem: '', branch: '', shoot: '' }
  let buds = ''

  const addBud = (x: number, y: number, angle: number) => {
    const [dx, dy] = [Math.sin(angle) * 11, -Math.cos(angle) * 11]
    buds += `M${round(x)} ${round(y)}q${round(dx / 2 + dy / 2.6)} ${round(dy / 2 - dx / 2.6)} ${round(dx)} ${round(dy)}q${round(-dx / 2 - dy / 2.6)} ${round(-dy / 2 + dx / 2.6)} ${round(-dx)} ${round(-dy)}Z`
  }

  const grow = (x: number, y: number, angle: number, length: number, level: Level, seed: number) => {
    const bend = (vary(seed) - 0.5) * 0.36
    const at = (t: number) => ({
      x: x + Math.sin(angle + bend * t) * length * t,
      y: y - Math.cos(angle + bend * t) * length * t,
    })
    const [middle, end] = [at(0.5), at(1)]
    paths[level] +=
      `M${round(x)} ${round(y)}L${round(middle.x)} ${round(middle.y)}L${round(end.x)} ${round(end.y)}`
    addBud(end.x, end.y, angle + bend)

    const next = NEXT[level]
    const forks = level === 'stem' ? [0.34, 0.48, 0.62, 0.75, 0.88] : [0.4, 0.7]
    forks.forEach((t, i) => {
      const fork = at(t)
      const side = (i + Math.floor(seed)) % 2 ? 1 : -1
      const turn = angle + side * (0.42 + vary(seed + i + 1) * 0.3)
      if (next) grow(fork.x, fork.y, turn, length * (0.46 - t * 0.2), next, seed * 1.7 + i + 3)
      else addBud(fork.x, fork.y, turn)
    })
  }

  for (let i = 0; i < STEMS; i++) {
    const part = (i / (STEMS - 1)) * 2 - 1
    const angle = (part * SPREAD * Math.PI) / 180
    grow(part * 34, -150, angle, 400 + vary(i + 5) * 90 - Math.abs(part) * 70, 'stem', i + 1)
  }
  return { ...paths, buds }
}

export const TWIGS = growTwigs()
