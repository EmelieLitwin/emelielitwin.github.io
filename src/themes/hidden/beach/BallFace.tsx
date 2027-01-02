/** A shiny beach ball with a radius of 44, for the logo and the hero. */
export default function BallFace() {
  return (
    <>
      <circle r="44" fill="#fff" />
      <path d="M-6 -9Q-23.8 0.8 -44 -1.5A44 44 0 0 1 -9.9 -42.9Q-13.4 -25.3 -6 -9Z" className="float-pink" />
      <path d="M-6 -9Q6.4 -27.1 27.1 -34.7A44 44 0 0 1 43.6 6.1Q21.2 -9.4 -6 -9Z" className="ball-yellow" />
      <path d="M-6 -9Q13.2 12.3 16.5 40.8A44 44 0 0 1 -27.1 34.7Q-9.6 16.2 -6 -9Z" className="ball-blue" />
      <circle cx="-6" cy="-9" r="6" fill="#fff" />
      <path d="M43.700 -5A44 44 0 0 1 -24 36.900A56 56 0 0 0 43.700 -5Z" className="ball-shade" />
      <path d="M36 14A39 39 0 0 1 12 36.500" className="ball-glint" />
      <path d="M-34 -12A36 36 0 0 1 -15 -32.500" className="ball-shine" />
      <path d="M-5 -36L-3 -36.300" className="ball-shine" />
    </>
  )
}
