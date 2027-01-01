/** The left page. The right one is the same, but mirrored */
function Page() {
  return (
    <>
      <path d="M55 13Q38 1 8 6V49Q38 44 55 55Z" className="brick-top" />
      <path d="M55 13Q48 8 40 6V46Q49 49 55 55Z" className="brick-left" opacity="0.6" />
      <path
        d="M15 16Q31 14 46 21M15 25Q31 23 46 30M15 34Q24 33 34 35"
        fill="none"
        stroke="#33343a"
        strokeWidth="3.200"
        strokeLinecap="round"
      />
    </>
  )
}

/** An open book. Curved pages can't be built of studs, so it's drawn by itself. */
export default function Book() {
  return (
    <>
      <g className="brick-blue">
        <path d="M55 8Q36-5 2 0V57H108V0Q74-5 55 8Z" className="brick-top" />
        <path d="M2 53H108V57Q108 60 105 60H5Q2 60 2 57Z" className="brick-right" />
      </g>
      <g className="brick-white">
        <Page />
        <g transform="matrix(-1 0 0 1 110 0)">
          <Page />
        </g>
      </g>
      <path d="M78 2H88V26L83 21L78 26Z" fill="#d91f1f" />
    </>
  )
}
