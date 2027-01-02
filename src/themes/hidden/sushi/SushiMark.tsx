import SushiPiece from './SushiPiece'

/** Marks a job in the list with a piece of sushi. */
export const SushiMark = ({ index }: { index: number }) => <SushiPiece index={index} className="sushi-mark" />

/** The logo in the menu: a maki. */
export const LogoMaki = () => <SushiPiece index={1} className="logo-maki" />
