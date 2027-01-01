import field from './pictures/field.webp'
import StrawGoat from './StrawGoat'

/** The bottom of the page: a straw goat in a field of snow. Click on it at your own risk. */
export default function ChristmasField() {
  return (
    <div className="christmas-field" aria-hidden="true">
      <svg viewBox="0 0 2000 600" preserveAspectRatio="xMidYMax slice" focusable="false">
        <image href={field} width="2000" height="600" />
        <ellipse cx="1012" cy="536" rx="130" ry="13" fill="#5577b3" opacity="0.55" />
        <g transform="translate(1000 536) scale(1.050)">
          <StrawGoat />
        </g>
      </svg>
    </div>
  )
}
