import { defineConfig } from 'vite'
import { resolve } from 'node:path'
import { existsSync, readFileSync } from 'node:fs'
import { CONTENT } from '../src/content/world'
import { YEAR_ONE_CHAPTER as chapter } from '../src/content/year-one'
import { AMBIENCE, MOODS, SCENE_BEDS, FOLEY, TENSION, STINGERS } from '../src/content/sound'

// Serialize only what this edition plays. The main website, production environment,
// later chapters and unreferenced media must never be part of the export.
const cast = ['priya', 'tomas', 'june', 'marcus', 'corr', 'sofia', 'nadia', 'marisol', 'vance']
function pick<T>(table: Record<string, T>, keys: string[]) {
  return Object.fromEntries(Object.entries(table).filter(([id]) => keys.includes(id)))
}
const world = { characters: pick(CONTENT.characters, cast), chapters: { hyperchute: chapter } }
const refs = new Set(cast.concat(['build', 'film', 'world_garage']))
JSON.stringify(chapter, (_, value) => {
  if (typeof value === 'string') refs.add(value)
  return value
})
const sound = {
  AMBIENCE: pick(AMBIENCE, [...refs]), MOODS: pick(MOODS, [...refs]),
  SCENE_BEDS: pick(SCENE_BEDS, chapter.scenes.map(s => s.id)), FOLEY, TENSION, STINGERS,
}
const media = new Set<string>()
for (const id of refs) {
  if (!/^[a-z0-9_]+$/.test(id)) continue
  for (const path of [`art/${id}.webp`, `cine/${id}.mp4`]) {
    if (existsSync(resolve('public', path))) media.add(path)
  }
}
for (const def of [TENSION, ...Object.values(sound.AMBIENCE), ...Object.values(sound.MOODS),
  ...Object.values(sound.SCENE_BEDS), ...Object.values(FOLEY), ...Object.values(STINGERS)]) {
  for (let i = 1; i <= (def.takes ?? 1); i++) {
    const file = `sfx/${def.id}${i === 1 ? '' : '_' + i}.mp3`
    if (existsSync(resolve('public', file))) media.add(file)
  }
}

export default defineConfig({
  root: 'year-one', base: './', publicDir: false, envPrefix: 'YEAR_ONE_PUBLIC_',
  build: {
    outDir: '../dist-year-one', emptyOutDir: true, assetsInlineLimit: 0,
    // Keep web integrations outside the graph. An unexpected live import fails the build below.
    rollupOptions: {
      external: /^\.\/(cloud|landing|claim|pay|wallet|passkey)$/,
      treeshake: { moduleSideEffects: 'no-external' },
    },
  },
  plugins: [{
    name: 'year-one-content',
    load(id) {
      if (id === resolve('src/content/world.ts')) return 'export const CONTENT=' + JSON.stringify(world)
      if (id === resolve('src/content/sound.ts')) {
        return Object.entries(sound).map(([key, def]) =>
          'export const ' + key + '=' + JSON.stringify(def, (k, v) => k === 'prompt' ? undefined : v)).join(';')
      }
    },
    generateBundle(_, bundle) {
      for (const chunk of Object.values(bundle)) {
        if (chunk.type !== 'chunk') continue
        const imports = [...chunk.imports, ...chunk.dynamicImports]
        if (imports.length) throw new Error('Unexpected import: ' + imports)
        const webOnly = chunk.code.match(/supabase|\/api\/|USDC|h_bridge_y2|coinbase|ethereum|whop|passkey/i)
        if (webOnly) throw new Error('Unexpected web integration in ' + chunk.fileName + ': ' + webOnly[0])
      }
      this.emitFile({ type: 'asset', fileName: 'fonts.txt', source: readFileSync('year-one/fonts.txt') })
      for (const fileName of media) this.emitFile({ type: 'asset', fileName, source: readFileSync(resolve('public', fileName)) })
    },
  }],
})
