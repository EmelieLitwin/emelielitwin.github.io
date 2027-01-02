import { useEffect, useRef } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import './NeonRain.css'

/** One drop for every so many square pixels. */
const AREA_PER_DROP = 15000
/** How far a drop drifts to the left for every pixel it falls. */
const WIND = 0.13
/** Where the feet of the unicorn are in its drawing, which is where the street begins. */
const FEET = 0.845
/** How long a ring on the street lasts, in seconds. */
const RING_TIME = 0.9

interface Drop {
  x: number
  y: number
  length: number
  speed: number
  opacity: number
  /** Where on the street it lands. */
  ground: number
}

interface Ring {
  x: number
  y: number
  age: number
  size: number
}

const between = (min: number, max: number) => min + Math.random() * (max - min)

/** Light rain over the start of the dark theme. Each drop makes a ring on the wet street. */
export default function NeonRain() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')
    const hero = canvas?.parentElement
    if (!canvas || !context || !hero || reducedMotion) return

    let width = 0
    let height = 0
    let street = { top: 0, bottom: 0 }
    let drops: Drop[] = []
    let rings: Ring[] = []
    let frame = 0
    let previous = 0

    const newDrop = (y: number): Drop => {
      const near = Math.random()
      return {
        x: between(0, width + height * WIND),
        y,
        length: 16 + near * 30,
        speed: 330 + near * 240,
        opacity: 0.07 + near * 0.15,
        ground: between(street.top + 8, street.bottom),
      }
    }

    const measure = () => {
      const sign = hero.querySelector('.neon-sign')?.getBoundingClientRect()
      const box = hero.getBoundingClientRect()
      const ratio = Math.min(window.devicePixelRatio, 2)
      width = box.width
      height = box.height
      canvas.width = width * ratio
      canvas.height = height * ratio
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
      const top = sign ? sign.top - box.top + sign.height * FEET : height * 0.75
      street = { top, bottom: Math.min(height - 12, top + (sign?.height ?? 300) * 0.45) }
      rings = []
      drops = Array.from({ length: Math.round((width * height) / AREA_PER_DROP) }, () =>
        newDrop(between(-height * 0.3, street.top)),
      )
    }

    const draw = (time: number) => {
      const seconds = Math.min((time - previous) / 1000, 0.05)
      previous = time
      context.clearRect(0, 0, width, height)
      context.strokeStyle = '#c4ecff'
      context.lineWidth = 1

      drops = drops.map((drop) => {
        const y = drop.y + drop.speed * seconds
        const x = drop.x - drop.speed * WIND * seconds
        if (y + drop.length > drop.ground) {
          rings.push({ x: x - drop.length * WIND, y: drop.ground, age: 0, size: between(6, 15) })
          return newDrop(between(-height * 0.3, -50))
        }
        context.globalAlpha = drop.opacity
        context.beginPath()
        context.moveTo(x, y)
        context.lineTo(x - drop.length * WIND, y + drop.length)
        context.stroke()
        return { ...drop, x, y }
      })

      rings = rings.filter((ring) => ring.age < RING_TIME)
      rings.forEach((ring) => {
        const part = ring.age / RING_TIME
        context.globalAlpha = 0.3 * (1 - part)
        context.beginPath()
        context.ellipse(
          ring.x,
          ring.y,
          2 + ring.size * part,
          (2 + ring.size * part) * 0.24,
          0,
          0,
          Math.PI * 2,
        )
        context.stroke()
        ring.age += seconds
      })

      frame = requestAnimationFrame(draw)
    }

    // It only rains while you can see it
    const visible = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame)
      if (!entry.isIntersecting) return
      previous = performance.now()
      frame = requestAnimationFrame(draw)
    })
    const resize = new ResizeObserver(measure)
    resize.observe(hero)
    visible.observe(hero)

    return () => {
      cancelAnimationFrame(frame)
      visible.disconnect()
      resize.disconnect()
    }
  }, [reducedMotion])

  return <canvas ref={canvasRef} className="neon-rain" aria-hidden="true" />
}
