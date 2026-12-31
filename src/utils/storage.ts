/** localStorage throws when the browser blocks site data, so reads and writes are guarded. */
export function readStorage(key: string): string | null {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}

export function writeStorage(key: string, value: string) {
  try {
    localStorage.setItem(key, value)
  } catch {
    // The choice still applies until the page is reloaded.
  }
}
