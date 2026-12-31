/** A parasitic fungus: folded plates that break out of cracks, threads that creep over the surface, and thin stalks. */

type Random = () => number

export interface Plate {
  x: number
  y: number
  /** Which way it grows, in degrees. */
  angle: number
  d: string
  rim: string
  folds: string
  tone: number
}

const n = (value: number) => Math.round(value * 10) / 10

/** One uneven, wavy plate. Attached at 0,0 and growing along the x axis. */
export function plate(x: number, y: number, angle: number, width: number, random: Random): Plate {
  const depth = width * (0.42 + random() * 0.2)
  const steps = 7
  const edge = Array.from({ length: steps + 1 }, (_, i) => {
    const along = -1 + (2 * i) / steps
    const bump = i % 2 ? 1.12 : 0.9
    return [Math.sqrt(1 - along * along * 0.96) * depth * bump * (0.88 + random() * 0.24), (along * width) / 2]
  })
  const wave = (scale: number) =>
    edge.reduce((path, [px, py], i) => {
      if (!i) return `M${n(px * scale)} ${n(py * scale)}`
      const [qx, qy] = edge[i - 1]
      return `${path}Q${n(Math.max(px, qx) * scale * 1.14)} ${n(((py + qy) / 2) * scale)} ${n(px * scale)} ${n(py * scale)}`
    }, '')
  return {
    x: n(x),
    y: n(y),
    angle: Math.round(angle),
    d: `${wave(1)}Q${n(-depth * 0.35)} 0 ${n(edge[0][0])} ${n(edge[0][1])}Z`,
    rim: wave(0.93),
    folds: wave(0.68) + wave(0.4),
    tone: Math.floor(random() * 3),
  }
}

/** Threads that branch as they creep, like roots. */
export function threads(x: number, y: number, count: number, length: number, random: Random, from = 0, to = 360): { thick: string; thin: string } {
  const paths = { thick: '', thin: '' }
  const grow = (sx: number, sy: number, heading: number, left: number, main: boolean) => {
    let [px, py, angle] = [sx, sy, heading]
    let path = `M${n(px)} ${n(py)}`
    for (let i = 0; i < left; i++) {
      angle += (random() - 0.5) * 62
      const step = 9 + random() * 8
      const rad = (angle * Math.PI) / 180
      const [mx, my] = [px + Math.cos(rad - 0.35) * step * 0.5, py + Math.sin(rad - 0.35) * step * 0.5]
      px += Math.cos(rad) * step
      py += Math.sin(rad) * step
      path += `Q${n(mx)} ${n(my)} ${n(px)} ${n(py)}`
      if (i > 0 && left - i > 2 && random() < (main ? 0.5 : 0.18)) grow(px, py, angle + (random() < 0.5 ? -48 : 48), Math.ceil((left - i) * 0.6), false)
    }
    paths[main ? 'thick' : 'thin'] += path
  }
  for (let i = 0; i < count; i++) grow(x, y, from + ((to - from) * (i + random() * 0.6)) / count, Math.round(length * (0.65 + random() * 0.5)), true)
  return paths
}

export interface Stalk {
  stem: string
  tip: string
}

/** A thin bent stalk that swells into a bright tip. */
export function stalk(x: number, y: number, angle: number, length: number, bend: number): Stalk {
  const point = (t: number, off = 0) => {
    const rad = ((angle + bend * t) * Math.PI) / 180
    return [x + Math.cos(rad) * length * t - Math.sin(rad) * off, y + Math.sin(rad) * length * t + Math.cos(rad) * off]
  }
  const side = (t: number[], width: (t: number) => number) => t.map((v) => point(v, width(v)).map(n).join(' ')).join('L')
  const steps = [0, 0.12, 0.25, 0.4, 0.55, 0.7, 0.8]
  const thin = (t: number) => 5.5 - t * 4
  const tipSteps = [0.7, 0.77, 0.84, 0.91, 0.97, 1]
  const swell = (t: number) => 2.4 + Math.sin(((t - 0.7) / 0.3) * Math.PI) * 3.4 - (t === 1 ? 1.6 : 0)
  const shape = (at: number[], width: (t: number) => number) => `M${side(at, width)}L${side([...at].reverse(), (t) => -width(t))}Z`
  return { stem: shape(steps, thin), tip: shape(tipSteps, swell) }
}

/** A fern frond with one row of leaflets on each side. */
export function fern(x: number, y: number, angle: number, length: number, bend: number): string {
  const count = Math.round(length / 9)
  let [px, py] = [x, y]
  let path = ''
  let spine = `M${n(x)} ${n(y)}`
  for (let i = 1; i <= count; i++) {
    const t = i / count
    const heading = angle + bend * t * t
    const rad = (heading * Math.PI) / 180
    px += Math.cos(rad) * 9
    py += Math.sin(rad) * 9
    spine += `L${n(px)} ${n(py)}`
    if (t < 0.14) continue
    const size = length * 0.26 * Math.sin(Math.min(1, 0.32 + (1 - t) * 0.9) * (Math.PI / 2)) * (t < 0.3 ? t / 0.3 : 1) * (1.04 - t * 0.75)
    for (const side of [-1, 1]) {
      const leaf = ((heading + side * 62) * Math.PI) / 180
      const [tx, ty] = [px + Math.cos(leaf) * size, py + Math.sin(leaf) * size]
      const [ox, oy] = [Math.cos(rad) * 4.4, Math.sin(rad) * 4.4]
      const [mx, my] = [(px + tx) / 2, (py + ty) / 2]
      path += `M${n(px - ox)} ${n(py - oy)}Q${n(mx - ox)} ${n(my - oy)} ${n(tx)} ${n(ty)}Q${n(mx + ox)} ${n(my + oy)} ${n(px + ox)} ${n(py + oy)}Z`
    }
  }
  const back = spine.slice(1).split('L').reverse().join('L')
  return `${path}${spine}L${back}Z`
}
