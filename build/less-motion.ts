import type { AtRule, ChildNode, Plugin } from 'postcss'

/** On <html> when the visitor has chosen less motion on the page. :where keeps the weight of the selector. */
const CHOICE = ":where([data-motion='less'])"

function onThePage(selector: string) {
  if (selector.startsWith(':root')) return selector.replace(':root', `:root${CHOICE}`)
  if (/^html\b/.test(selector)) return selector.replace('html', `html${CHOICE}`)
  // The themes may leave out html in front of the attribute
  if (selector.startsWith('[data-theme')) return CHOICE + selector
  return `${CHOICE} ${selector}`
}

/**
 * Makes everything under `@media (prefers-reduced-motion: reduce)` count for the choice on the page too,
 * so that the styles only have to say it once.
 */
export default function lessMotion(): Plugin {
  return {
    postcssPlugin: 'less-motion',
    OnceExit(root) {
      root.walkAtRules('media', (media: AtRule) => {
        if (media.params !== '(prefers-reduced-motion: reduce)') return
        const copies = (media.nodes ?? [])
          .filter((node: ChildNode) => node.type === 'rule')
          .map((rule) => rule.clone({ selectors: rule.selectors.map(onThePage) }))
        media.after(copies)
      })
    },
  }
}
