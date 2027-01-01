/** The same number between 0 and 1 every time for a seed, so that the drawings do not change */
export const vary = (seed: number) => {
  const number = Math.sin(seed * 127.1 + 11.7) * 43758.5453
  return number - Math.floor(number)
}
