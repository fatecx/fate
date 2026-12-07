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
  // Original 6 hero loops
  'world_four_minutes',
  'world_garage',
  'prologue_garage',
  'cut_year_two',
  'cut_first_light',
  'cut_s_year_two_night',
  // Full pass — Prologues, Act-climax cutscenes, and Landmark scenes
  'prologue_corridor',
  'prologue_dispatch',
  'prologue_street',
  'prologue_below',
  'prologue_t_cape',
  'prologue_t_problem',
  'prologue_s_dream',
  'cut_chute_launch',
  'cut_richmond_451',
  'cut_meridian_ipo',
  'cut_first_walk',
  'cut_ring_alive',
  'cut_s_hulls',
  'cut_s_buoys',
  'cut_s_flag',
  'cut_s_empty_chair',
  'cut_s_unmask',
  'world_first_drop',
  'world_s_blockade',
])

export function cineUrl(id: string | null | undefined): string | null {
  return id && CINE_LOOPS.has(id) ? pubUrl(`cine/${id}.mp4`) : null
}

export function sfxUrl(id: string): string {
  return pubUrl(`sfx/${id}.mp3`)
}
