import { useId, type MouseEvent } from 'react'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'

const WINDOW = 'M150 262H410Q430 262 430 282V382H130V282Q130 262 150 262Z'
const BODY = 'M104 246Q104 206 144 206H416Q456 206 456 246V430Q456 486 400 486H160Q104 486 104 430Z'
const RIVETS = [122, 158, 194, 230, 266, 302, 338, 374, 410, 440]
const STRAPS = [168, 204, 240, 320, 356, 392]

/** Hold on tight. */
function swing({ currentTarget }: MouseEvent<SVGSVGElement>) {
  if (prefersReducedMotion()) return
  const rotate = ['0deg', '13deg', '-11deg', '8deg', '-5deg', '2deg', '0deg']
  currentTarget.querySelector('.cabin')?.animate({ rotate }, { duration: 2600, easing: 'ease-in-out' })
}

/** A cable car on its way up, with skis on the outside and snow on the roof. */
export default function Gondola() {
  const clip = useId()

  return (
    <svg className="gondola-scene" viewBox="0 0 560 560" aria-hidden="true" focusable="false" onClick={swing}>
      <clipPath id={clip}>
        <path d={WINDOW} />
      </clipPath>
      <clipPath id={`${clip}-body`}>
        <path d={BODY} />
      </clipPath>
      <path d="M-1400-4L1900 138" className="cable" />

      <g className="cabin">
        <path d="M234 64L326 68" className="cabin-wheels" />
        <circle cx="240" cy="64" r="6" className="cabin-hub" />
        <circle cx="280" cy="66" r="6" className="cabin-hub" />
        <circle cx="320" cy="68" r="6" className="cabin-hub" />
        <path d="M280 66V150Q280 176 306 190" className="cabin-arm" />
        <path d="M276 92V140" className="cabin-arm-shine" />

        <path d={BODY} className="cabin-body" />
        <g clipPath={`url(#${clip}-body)`}>
          <path d="M104 402H456V490H104Z" className="cabin-dark" />
          <path d="M104 402H456V414H104Z" className="stripe-sun" />
          <path d="M104 414H456V426H104Z" className="stripe-orange" />
          {/* Darker to the right and under the roof, and a shine to the left */}
          <path d="M424 200H460V490H360Q424 470 424 400Z" className="cabin-shade" />
          <path d="M104 200H456V246Q280 262 104 246Z" className="cabin-shade" />
          <path d="M117 270V392" className="cabin-shine" />
          <path d="M122 440Q126 466 152 472" className="cabin-shine" />
          <path d="M280 384V490" className="cabin-seam" />
          <path d="M264 440H246M296 440H314" className="cabin-handle" />
        </g>
        {RIVETS.map((x) => (
          <circle key={x} cx={x} cy="393" r="3.500" className="cabin-rivet" />
        ))}

        <path d={WINDOW} className="cabin-window" />
        <g clipPath={`url(#${clip})`}>
          {/* Only sky, as the mountains are further down */}
          <path d="M130 340H430V384H130Z" className="window-horizon" />
          <path d="M130 310H430V340H130Z" className="window-horizon" opacity="0.5" />
          {/* The rail to hold on to */}
          <path d="M130 280H430" className="cabin-rail" />
          {STRAPS.map((x) => (
            <g key={x} transform={`translate(${x} 280)`}>
              <path d="M0 0V14" className="cabin-strap" />
              <circle cy="22" r="8" className="cabin-strap" />
            </g>
          ))}
          {/* The seats inside */}
          <path
            d="M146 384V362Q146 350 158 350H246Q258 350 258 362V384ZM302 384V362Q302 350 314 350H402Q414 350 414 362V384Z"
            className="cabin-seat"
          />
          <path d="M183 352V384M221 352V384M339 352V384M377 352V384" className="cabin-seat-seam" />
          <path d="M172 250L120 400H160L212 250ZM232 250L180 400H194L246 250Z" fill="#fff" opacity="0.4" />
          <path d="M352 250L300 400H332L384 250Z" fill="#fff" opacity="0.3" />
        </g>
        <path d="M280 262V382" className="cabin-frame" />
        <path d={WINDOW} className="cabin-frame" />
        {/* Snow on the sill */}
        <path d="M124 382Q138 372 152 378Q176 370 196 380Q206 386 196 388H128Q120 388 124 382Z" fill="#fff" />

        {/* Skis in the holder */}
        <g className="cabin-skis">
          <path d="M476 462V250Q476 236 488 232" className="ski-teal" />
          <path d="M494 462V258Q494 244 506 240" className="ski-sun" />
          <path d="M476 330V352M494 330V352" className="ski-binding" />
          <path d="M474 270V318M492 276V318" className="ski-shine" />
          <path d="M456 292H508M462 438H508" className="cabin-holder" />
        </g>

        {/* Icicles and snow on the roof */}
        <path
          d="M128 232L134 262L141 232ZM188 232L193 252L199 232ZM244 234L251 266L259 234ZM300 234L305 250L311 234ZM352 232L359 260L366 232ZM404 232L409 250L415 232ZM436 228L442 254L449 228Z"
          className="icicle"
        />
        <path
          d="M92 222C84 196 108 178 134 184C146 160 186 156 204 172C224 148 268 150 284 168C306 150 346 152 360 172C384 158 416 166 424 184C452 178 476 198 466 222C460 236 440 234 430 226C420 240 396 240 386 228C372 244 342 242 332 230C316 246 286 244 276 230C260 246 232 242 222 230C206 244 176 242 166 228C152 242 128 240 120 226C110 236 96 234 92 222Z"
          fill="#fff"
        />
        <path
          d="M92 222C90 216 91 210 93 205C102 222 114 218 122 210C134 228 156 226 168 212C182 230 208 228 222 214C238 230 262 228 276 214C292 230 318 228 332 214C348 228 372 226 386 212C400 226 420 222 430 210C442 220 456 216 466 204C468 210 468 216 466 222C460 236 440 234 430 226C420 240 396 240 386 228C372 244 342 242 332 230C316 246 286 244 276 230C260 246 232 242 222 230C206 244 176 242 166 228C152 242 128 240 120 226C110 236 96 234 92 222Z"
          className="snow-shade"
        />
        <path
          d="M150 186Q166 174 184 178M232 176Q250 166 266 174M376 184Q392 178 404 186"
          className="snow-line"
        />
      </g>
    </svg>
  )
}
