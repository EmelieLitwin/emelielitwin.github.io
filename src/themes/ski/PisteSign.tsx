/** The Swedish colors, from the hardest to the easiest. It was easier in the beginning. */
const PISTES = ['black', 'black', 'red', 'red', 'blue', 'green']

/** Marks a job with the sign of a ski slope. */
export default function PisteSign({ index }: { index: number }) {
  return <span className={`piste piste-${PISTES[index % PISTES.length]}`}>{index + 1}</span>
}
