import Bats from './Bats'
import graveyard from './pictures/graveyard.webp'

/** The bottom of the page: a skeleton climbs out of its grave below a house where someone is home. */
export default function Graveyard() {
  return (
    <div className="graveyard" aria-hidden="true">
      <img src={graveyard} alt="" width="2000" height="600" loading="lazy" />
      <Bats count={2} seed={400} />
    </div>
  )
}
