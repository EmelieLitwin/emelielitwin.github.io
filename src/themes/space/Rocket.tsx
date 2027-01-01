/** A small rocket that points up, drawn around its own middle and about 60 tall. */
export default function Rocket() {
  return (
    <>
      <path d="M-7 20Q0 52 7 20Z" className="rocket-flame" />
      <path d="M-9 4L-20 22L-8 19ZM9 4L20 22L8 19Z" className="space-coral" />
      <path d="M0-32C14-20 15 4 9 21H-9C-15 4-14-20 0-32Z" className="space-cream" />
      <path d="M0-32C6-27 9.500-20 11-13H-11C-9.500-20-6-27 0-32Z" className="space-coral" />
      <circle cy="-2" r="6" className="space-navy" />
      <circle cy="-2" r="4" className="space-teal" />
    </>
  )
}
