/** Marks a job with a picture of what the level is about. The pictures are in arcade.css. */
export default function LevelMark({ index }: { index: number }) {
  return <span className={`level-mark level-mark-${index + 1}`} />
}
