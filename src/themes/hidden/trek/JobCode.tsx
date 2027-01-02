/** A number that means nothing, but looks like it belongs to a ship's computer. */
export default function JobCode({ index }: { index: number }) {
  return `0${index + 1}-${(index + 47) * 1701 + 20000}`
}
