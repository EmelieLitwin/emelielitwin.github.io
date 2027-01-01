import { useEffect } from 'react'

/** Shows another icon in the browser tab for as long as the component is on the page. */
export function useFavicon(svg: string) {
  useEffect(() => {
    const icon = document.querySelector<HTMLLinkElement>('link[rel="icon"][type="image/svg+xml"]')
    const original = icon?.getAttribute('href')
    icon?.setAttribute('href', `data:image/svg+xml,${encodeURIComponent(svg)}`)
    return () => {
      if (original) icon?.setAttribute('href', original)
    }
  }, [svg])
}
