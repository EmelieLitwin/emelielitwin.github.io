/** The logo in the menu: two glasses of champagne. They meet when you point at them. */
export default function LogoGlasses() {
  return (
    <svg className="logo-glasses" viewBox="-52 -52 104 104" aria-hidden="true" focusable="false">
      <g transform="translate(-23 2) rotate(13)">
        <Glass />
      </g>
      <g transform="translate(23 2) rotate(-13)">
        <Glass />
      </g>
    </svg>
  )
}

function Glass() {
  return (
    <g className="logo-glass">
      <path d="M-15-44H15C18-18 12 4 0 6C-12 4-18-18-15-44Z" fill="#fff" fillOpacity=".28"></path>
      <path d="M-16-31H16C16-12 10 2 0 3C-10 2-16-12-16-31Z" fill="#f2cf82"></path>
      <path d="M-16-31Q-8-36 0-31T16-31V-27Q8-23 0-27T-16-27Z" fill="#fff4d8"></path>
      <path
        d="M-6-18h.1M5-12h.1M-1-5h.1M7-21h.1"
        stroke="#fff"
        strokeWidth="4.500"
        strokeLinecap="round"
      ></path>
      <path
        d="M-15-44C-18-18-12 4 0 6C12 4 18-18 15-44M0 6V38M-15 40H15"
        fill="none"
        stroke="#fff"
        strokeWidth="4.500"
        strokeLinecap="round"
      ></path>
    </g>
  )
}
