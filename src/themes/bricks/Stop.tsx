/** Marks a job with a stop on the railway, in the color of its card. */
export default function Stop({ index }: { index: number }) {
  return <span className={`stop stop-${(index % 3) + 1}`} />
}
