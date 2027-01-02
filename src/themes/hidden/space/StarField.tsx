import { useEffect, useRef } from 'react'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'

const COLORS = ['#ffffff', '#fff3c4', '#bfe9ff', '#ffc9d6']
/** One star for this many square pixels. */
const AREA_PER_STAR = 8500
const MAX_STREAK = 90
const SHOOTING_STAR_MS = 900
const TURN = Math.PI * 2

interface Star {
  /** Share of the width and the height, 0 to 1. */
  x: number
  y: number
  /** 0 is far away and hardly moves, 1 is close. */
  depth: number
  color: string
  phase: number
}

interface ShootingStar {
  x: number
  y: number
  start: number
}

const createStar = (): Star => ({
  x: Math.random(),
  y: Math.random(),
  depth: Math.random() ** 2,
  color: COLORS[Math.floor(Math.random() * COLORS.length)],
  phase: Math.random() * TURN,
})

/**
 * Stars behind the whole page. The close ones move more than the distant ones when you scroll, and
 * they turn into streaks when you do it fast. A click sends off a shooting star.
 */
export default function StarField() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const context = canvas?.getContext('2d')
    if (!canvas || !context) return

    const still = prefersReducedMotion()
    let stars: Star[] = []
    let shooting: ShootingStar[] = []
    let width = 0
    let height = 0
    let frame = 0
    let lastScroll = window.scrollY
    let speed = 0

    const drawStar = ({ x, y, depth, color, phase }: Star, time: number) => {
      const top = (((y * height - window.scrollY * (0.05 + depth * 0.35)) % height) + height) % height
      const size = 0.5 + depth * 1.6
      const streak = Math.max(-MAX_STREAK, Math.min(MAX_STREAK, speed * depth * 1.4))
      context.globalAlpha = still ? 0.8 : 0.65 + 0.35 * Math.sin(time / 900 + phase)
      context.strokeStyle = color
      context.lineWidth = size * 2
      context.beginPath()
      // The shortest line there is becomes a round dot, because of the line cap
      context.moveTo(x * width, top)
      context.lineTo(x * width, top + (streak || 0.01))
      context.stroke()
    }

    const drawShootingStar = ({ x, y, start }: ShootingStar, time: number) => {
      const progress = (time - start) / SHOOTING_STAR_MS
      const head = { x: x + progress * 420, y: y + progress * 190 }
      const tail = context.createLinearGradient(head.x, head.y, head.x - 150, head.y - 68)
      tail.addColorStop(0, '#fff3c4')
      tail.addColorStop(1, 'transparent')
      context.globalAlpha = 1 - progress
      context.strokeStyle = tail
      context.lineWidth = 4
      context.beginPath()
      context.moveTo(head.x, head.y)
      context.lineTo(head.x - 150, head.y - 68)
      context.stroke()
    }

    const draw = (time: number) => {
      speed = still ? 0 : speed * 0.85 + (window.scrollY - lastScroll) * 0.15
      lastScroll = window.scrollY
      context.clearRect(0, 0, width, height)
      stars.forEach((star) => drawStar(star, time))
      shooting = shooting.filter(({ start }) => time - start < SHOOTING_STAR_MS)
      shooting.forEach((star) => drawShootingStar(star, time))
      if (!still) frame = requestAnimationFrame(draw)
    }

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio, 2)
      // Phones change the height all the time, when the address bar comes and goes
      if (width !== window.innerWidth) {
        stars = Array.from(
          { length: Math.round((window.innerWidth * window.innerHeight) / AREA_PER_STAR) },
          createStar,
        )
      }
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width * ratio
      canvas.height = height * ratio
      context.scale(ratio, ratio)
      context.lineCap = 'round'
      if (still) draw(0)
    }

    const shoot = ({ clientX, clientY, detail }: MouseEvent) => {
      // detail is 0 when a key or a screen reader did the click
      if (detail && !still) shooting.push({ x: clientX, y: clientY, start: performance.now() })
    }

    resize()
    if (!still) frame = requestAnimationFrame(draw)
    window.addEventListener('resize', resize)
    window.addEventListener('click', shoot)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      window.removeEventListener('click', shoot)
    }
  }, [])

  return <canvas ref={ref} className="star-field" aria-hidden="true" />
}
