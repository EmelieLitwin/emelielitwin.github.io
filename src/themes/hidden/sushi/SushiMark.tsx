import SushiPiece from './SushiPiece'

/** The pieces in SushiPiece that the jobs have, in the order of their cards in sushi.css. */
const JOBS = [0, 6, 2, 3, 4, 5]

/** Marks a job in the list with a piece of sushi. */
export const SushiMark = ({ index }: { index: number }) => (
  <SushiPiece index={JOBS[index % JOBS.length]} className="sushi-mark" />
)

/** The logo in the menu: a maki. */
export const LogoMaki = () => <SushiPiece index={1} className="logo-maki" />
