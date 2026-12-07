/** Public file URL. Vite `base` is `/` on fate.cx and `./` on the itch zip,
 *  so a leading slash would 404 inside itch's iframe. */
export function pubUrl(path: string): string {
  const p = path.replace(/^\//, '')
  const base = import.meta.env.BASE_URL || '/'
  return base.endsWith('/') ? `${base}${p}` : `${base}/${p}`
}

export function artUrl(id: string): string {
  return pubUrl(`art/${id}.webp`)
}

/** Hero prints that have seamless 4s locked-camera looping cinemagraphs in public/cine/. */
export const CINE_LOOPS = new Set([
  'world_four_minutes',
  'world_garage',
  'prologue_garage',
  'cut_year_two',
  'cut_first_light',
  'cut_s_year_two_night',
])

export function cineUrl(id: string | null | undefined): string | null {
  return id && CINE_LOOPS.has(id) ? pubUrl(`cine/${id}.mp4`) : null
}

export function sfxUrl(id: string): string {
  return pubUrl(`sfx/${id}.mp3`)
}
