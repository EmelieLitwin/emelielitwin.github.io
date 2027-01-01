import { project, side } from './bricks'

const horn = project(4, 8.8, 10)

/** The eye, the nostril and the horn. They sit on the top layer of the head. */
export default function UnicornFace() {
  return (
    <>
      <g transform={side(6, 8.5, 8.6)}>
        <circle r="1" fill="#10275c" />
        <circle cx="0.3" cy="0.34" r="0.3" fill="#fff" />
        <circle cx="-0.3" cy="-0.4" r="0.15" fill="#fff" />
      </g>
      <circle r="0.24" fill="#10275c" transform={side(5, 11.3, 8.3)} />
      <g transform={`translate(${horn.x} ${horn.y}) scale(1.2)`} className="brick-yellow">
        <path d="M-11 0L0-74L11 0A11 6.400 0 0 1-11 0Z" className="brick-top" />
        <path d="M0-74L11 0A11 6.400 0 0 1 2 6.300Z" className="brick-right" />
        <path
          d="M-8.800-14Q0-5 8.800-14M-6.400-31Q0-24 6.400-31M-4-47Q0-42 4-47"
          fill="none"
          stroke="#e09600"
          strokeWidth="2.400"
        />
      </g>
    </>
  )
}
