import JobToy from './JobToy'

/** Marks a job with a stop on the railway, in the color of its card, and a toy on top of the card. */
export default function Stop({ index }: { index: number }) {
  return (
    <>
      <span className={`stop stop-${(index % 3) + 1}`} />
      <JobToy index={index} />
    </>
  )
}
