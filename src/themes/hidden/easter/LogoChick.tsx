/** The logo in the menu: a chick that looks up from its egg. */
export default function LogoChick() {
  return (
    <svg className="logo-chick" viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <path
        d="M24 5C33 5 39 11 39 19C42 18.500 42.500 21.500 40 22C42 23.500 40.500 25.500 38.500 25V34H9.500V25C7.500 25.500 6 23.500 8 22C5.500 21.500 6 18.500 9 19C9 11 15 5 24 5Z"
        className="chick-body"
      />
      <ellipse cx="17" cy="19" rx="2.300" ry="2.900" className="ink" />
      <ellipse cx="31" cy="19" rx="2.300" ry="2.900" className="ink" />
      <circle cx="17.800" cy="17.900" r="0.800" fill="#fff" />
      <circle cx="31.800" cy="17.900" r="0.800" fill="#fff" />
      <path
        d="M12 21.200h2.500q1.200 0 1.200 1.200t-1.200 1.200H12q-1.200 0-1.200-1.200T12 21.200ZM33.500 21.200H36q1.200 0 1.200 1.200T36 23.600H33.500q-1.200 0-1.200-1.200t1.200-1.200ZM20.800 21.800Q22.600 21.400 24 19.800Q25.400 21.400 27.200 21.800Q26 24 24 24T20.800 21.800Z"
        className="chick-blush"
      />
      <path
        d="M13.500 13C14.500 7 18.500 3 24 3S33.500 7 34.500 13L31 10.500L27.500 13L24 10.500L20.500 13L17 10.500Z"
        fill="#ff9cc4"
      />
      <path
        d="M6.500 25L12 29L18 25L24 29.500L30 25L36 29L41.500 25C45 37 36 46.500 24 46.500S3 37 6.500 25Z"
        fill="#ff9cc4"
      />
      <path
        d="M13.500 37.500H34.600"
        stroke="#fff"
        strokeWidth="3.400"
        strokeDasharray="0.100 6.900"
        strokeLinecap="round"
      />
    </svg>
  )
}
