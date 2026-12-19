/** Shared origin helper for calling /api/* endpoints from the browser. */
export function apiUrl(path: string): string {
  const clean = path.startsWith('/') ? path : `/${path}`
  return typeof self !== 'undefined' && self.origin && self.origin.startsWith('http') && !self.origin.includes('localhost')
    ? `${self.origin}${clean}`
    : `https://www.fate.cx${clean}`
}
