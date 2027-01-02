import { useEffect, useRef, type MouseEvent } from 'react'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { useSkyBehindHeader } from '../useSkyBehindHeader'
import { createRocket, drawRocket, isBurntOut, SCENE } from './fireworks'
import city from './pictures/city.webp'
import sky from './pictures/sky.webp'
import stillFireworks from './pictures/still-fireworks.svg'

const MAX_ROCKETS = 9
/** The reflection is small and stretched out, which makes it blurry like water */
const REFLECTION = { width: 400, height: 62 }
const SLICES = 31

/** Midnight over a city by the water, with fireworks that are mirrored in it. Click to send up a rocket. */
export default function MidnightCity() {
  const scene = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const reflection = useRef<HTMLCanvasElement>(null)
  const launch = useRef<(x: number, y: number) => void>(undefined)
  const isStill = prefersReducedMotion()
  useSkyBehindHeader(scene)

  useEffect(() => {
    const context = canvas.current?.getContext('2d')
    const water = reflection.current?.getContext('2d')
    if (!scene.current || !context || !water) return

    let rockets: ReturnType<typeof createRocket>[] = []
    let frame = 0
    let next = 0

    launch.current = (x, y) => {
      rockets = [...rockets.slice(1 - MAX_ROCKETS), createRocket(x, y, performance.now() / 1000)]
    }

    const draw = (time: number) => {
      frame = requestAnimationFrame(draw)
      const now = time / 1000
      if (now > next) {
        // Beside the text, and above the roofs
        launch.current?.(960 + Math.random() * 540, 110 + Math.random() * 200)
        next = now + 0.7 + Math.random() * 1.3
      }
      rockets = rockets.filter((rocket) => !isBurntOut(rocket, now))

      context.clearRect(0, 0, SCENE.width, SCENE.height)
      context.globalCompositeOperation = 'lighter'
      rockets.forEach((rocket) => drawRocket(context, rocket, now))

      // The same picture upside down, in slices that sway more the closer they are
      const { width, height } = REFLECTION
      const from = SCENE.waterline / SLICES
      water.clearRect(0, 0, width, height)
      for (let i = 0; i < SLICES; i++) {
        const sway = Math.sin(i * 1.7 + now * 2.2) * (1 + i * 0.14)
        water.drawImage(
          context.canvas,
          0,
          SCENE.waterline - (i + 1) * from,
          SCENE.width,
          from,
          sway,
          (i * height) / SLICES,
          width,
          height / SLICES,
        )
      }
    }

    // Only when it can be seen
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame)
      if (entry.isIntersecting) frame = requestAnimationFrame(draw)
    })
    observer.observe(scene.current)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [])

  const onClick = ({ clientX, clientY }: MouseEvent) => {
    if (!canvas.current) return
    const box = canvas.current.getBoundingClientRect()
    // The picture covers its box, so one side may stick out
    const scale = Math.max(box.width / SCENE.width, box.height / SCENE.height)
    const x = (clientX - box.left - box.width / 2) / scale + SCENE.width / 2
    const y = (clientY - box.top - box.height / 2) / scale + SCENE.height / 2
    launch.current?.(x, Math.min(y, SCENE.waterline - 150))
  }

  return (
    <div ref={scene} className="midnight-city" aria-hidden="true" onClick={isStill ? undefined : onClick}>
      <img src={sky} alt="" width="1600" height="900" className="city-layer" />
      {isStill ? (
        <img src={stillFireworks} alt="" width="1600" height="900" className="city-layer" />
      ) : (
        <canvas ref={canvas} width={SCENE.width} height={SCENE.height} className="city-layer" />
      )}
      <img src={city} alt="" width="1600" height="900" className="city-layer" />
      {!isStill && (
        <svg
          className="city-layer city-water"
          viewBox={`0 0 ${SCENE.width} ${SCENE.height}`}
          preserveAspectRatio="xMidYMid slice"
          focusable="false"
        >
          <foreignObject y={SCENE.waterline} width={SCENE.width} height={SCENE.height - SCENE.waterline}>
            <canvas ref={reflection} {...REFLECTION} />
          </foreignObject>
        </svg>
      )}
    </div>
  )
}
