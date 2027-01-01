/** A flamingo on one leg. The feet are at 0,0. Now and then it bends down to look for food. */
export default function Flamingo({ x, y }: { x: number; y: number }) {
  return (
    <g className="flamingo" transform={`translate(${x} ${y})`}>
      <path className="flamingo-legs" d="M-9 -1L11 5M0 2L1 -62L-4 -120M4 -116L-24 -86L0 -72" />
      <path d="M-56 -124C-34 -156 6 -172 32 -152C46 -140 36 -118 8 -113C-16 -109 -40 -113 -56 -124Z" />
      <g className="flamingo-neck">
        <path className="flamingo-throat" d="M24 -144C58 -152 54 -184 36 -198C18 -212 24 -240 44 -240" />
        <path d="M36 -240C38 -252 56 -254 62 -244C72 -240 74 -228 67 -217C64 -224 58 -229 48 -230C40 -230 35 -234 36 -240Z" />
      </g>
    </g>
  )
}
