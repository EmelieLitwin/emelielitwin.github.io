import { getPalm } from './palmShape'

const palm = getPalm('small')

/** The figure in the browser tab and in the theme picker. */
export default `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1040 1040"><defs><linearGradient id="g" x2="0" y2="1"><stop stop-color="#3b63d6"/><stop offset=".3" stop-color="#9b55c6"/><stop offset=".55" stop-color="#f648ac"/><stop offset=".8" stop-color="#eb6a7c"/><stop offset="1" stop-color="#e28f48"/></linearGradient></defs><rect width="1040" height="1040" rx="220" fill="url(#g)"/><path transform="translate(148 30)" d="${palm.trunk}${palm.fronds.join('')}"/></svg>`
