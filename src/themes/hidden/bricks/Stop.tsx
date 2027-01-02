import JobBuilding from './JobBuilding'

/** Marks a job with a stop on the railway, in the color of its card, and a building beside it. */
export default function Stop({ index }: { index: number }) {
  return (
    <>
      <span className={`stop stop-${(index % 3) + 1}`} />
      <JobBuilding index={index} />
    </>
  )
}
