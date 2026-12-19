/**
 * The sound stage — WebAudio decks, all reads, no writes.
 * Missing files are silence — audio never blocks play.
 */
import { AMBIENCE, MOODS, TENSION, STINGERS, FOLEY, SCENE_BEDS } from '../content/sound'
import type { SoundDef } from '../content/sound'
import { sfxUrl } from './assets'

const SOUND_KEY = 'fate-sound'
const MUSIC_FADE = 2.5
const AMB_FADE = 1.6
const TENSION_FADE = 2.5
const TAKE_XFADE = 3.5
const CUT_OUT = 0.25
const CUT_IN = 0.6
const FILM_EXIT_OUT = 0.6
const FILM_EXIT_IN = 1.2
const AMB_GONE_BY = 13

let ctx: AudioContext | null = null
let master: GainNode | null = null
const buffers = new Map<string, Promise<AudioBuffer | null>>()

interface Lane {
  src: AudioBufferSourceNode
  gain: GainNode
  id: string
  file: string
}

let stageGen = 0
let musicLane: Lane | null = null
let ambLane: Lane | null = null
let tensionLane: Lane | null = null
let tensionOn = false

let wantMood: string | null = null
let wantTakeKey = ''
let wantAmbChain: SoundDef[] = []
let wantAmbKey = ''
let curAmbKey = ''
let wantTension = false

export function soundEnabled(): boolean {
  try {
    return localStorage.getItem(SOUND_KEY) !== 'off'
  } catch {
    return true
  }
}

export function setSoundEnabled(on: boolean): void {
  try {
    if (on) localStorage.removeItem(SOUND_KEY)
    else localStorage.setItem(SOUND_KEY, 'off')
  } catch {
    /* ignore */
  }
  if (!master || !ctx) return
  const now = ctx.currentTime
  master.gain.cancelScheduledValues(now)
  master.gain.setValueAtTime(master.gain.value, now)
  master.gain.linearRampToValueAtTime(on ? 1 : 0, now + 0.4)
  if (on) void reconcile()
}

function ensureCtx(): AudioContext | null {
  if (ctx) return ctx
  try {
    ctx = new AudioContext()
    master = ctx.createGain()
    master.gain.value = soundEnabled() ? 1 : 0
    master.connect(ctx.destination)
  } catch {
    ctx = null
  }
  return ctx
}

function loadBuffer(id: string): Promise<AudioBuffer | null> {
  const cached = buffers.get(id)
  if (cached) {
    // True LRU: move hit to the most-recent slot.
    buffers.delete(id)
    buffers.set(id, cached)
    return cached
  }
  const p = fetch(sfxUrl(id))
    .then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(new Error(String(r.status)))))
    .then((ab) => (ctx ? ctx.decodeAudioData(ab) : null))
    .catch(() => {
      // Do not permanently poison the cache on a transient network failure.
      if (buffers.get(id) === p) buffers.delete(id)
      return null
    })
  if (buffers.size >= 12) buffers.delete(buffers.keys().next().value!)
  buffers.set(id, p)
  return p
}

function stopLane(lane: Lane | null, fade: number): void {
  if (!lane || !ctx) return
  const at = ctx.currentTime
  lane.gain.gain.cancelScheduledValues(at)
  lane.gain.gain.setValueAtTime(lane.gain.gain.value, at)
  lane.gain.gain.linearRampToValueAtTime(0, at + fade)
  const src = lane.src
  window.setTimeout(() => {
    try {
      src.stop()
      src.disconnect()
    } catch {
      /* already stopped */
    }
  }, fade * 1000 + 120)
}

async function startLoop(def: SoundDef, fade: number, mode: 'loop' | 'once', gen: number): Promise<Lane | null> {
  const c = ensureCtx()
  if (!c || !master) return null
  const buf = await loadBuffer(def.id)
  if (!buf || !c || !master || gen !== stageGen) return null
  const src = c.createBufferSource()
  src.buffer = buf
  const gain = c.createGain()
  const g = gain.gain
  const t0 = c.currentTime
  g.setValueAtTime(0, t0)
  src.connect(gain)
  gain.connect(master)
  if (mode === 'loop') {
    src.loop = true
    src.loopStart = Math.min(0.12, buf.duration / 8)
    src.loopEnd = buf.duration - Math.min(0.12, buf.duration / 8)
    const span = Math.max(0, src.loopEnd - src.loopStart - 0.5)
    src.start(0, src.loopStart + Math.random() * span)
    g.linearRampToValueAtTime(def.gain, t0 + fade)
  } else {
    const total = Math.max(0.2, Math.min(buf.duration, AMB_GONE_BY))
    const inEnd = Math.min(fade, total * 0.35)
    const holdEnd = Math.max(inEnd, total - Math.min(2.0, total * 0.35))
    src.start(0)
    g.linearRampToValueAtTime(def.gain, t0 + inEnd)
    g.setValueAtTime(def.gain, t0 + holdEnd)
    g.linearRampToValueAtTime(0, t0 + total)
    src.stop(t0 + total + 0.25)
  }
  return { src, gain, id: def.id, file: def.id }
}

let takeTimer = 0

function takeFile(def: SoundDef, n: number): string {
  return n <= 1 ? def.id : `${def.id}_${n}`
}

/** Stable take from a scene id. Same scene, same file, every restart. */
export function takeIndex(key: string, total: number): number {
  if (total <= 1) return 1
  let h = 2166136261
  for (let i = 0; i < key.length; i++) {
    h ^= key.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return ((h >>> 0) % total) + 1
}

function isFilmId(id: string | null): boolean {
  if (!id) return false
  return Object.values(MOODS).some((m) => m.id === id && m.film)
}

async function startMusicCycle(def: SoundDef, file: string, fadeIn: number, gen: number): Promise<Lane | null> {
  const c = ensureCtx()
  if (!c || !master) return null
  let buf = await loadBuffer(file)
  if (!buf && file !== def.id) buf = await loadBuffer(def.id)
  if (!buf || !c || !master || gen !== stageGen) return null
  const src = c.createBufferSource()
  src.buffer = buf
  const gain = c.createGain()
  const t0 = c.currentTime
  gain.gain.setValueAtTime(0, t0)
  src.connect(gain)
  gain.connect(master)
  if (def.film) {
    src.loop = true
    src.loopStart = Math.min(0.12, buf.duration / 8)
    src.loopEnd = buf.duration - Math.min(0.12, buf.duration / 8)
  }
  src.start(0)
  gain.gain.linearRampToValueAtTime(def.gain, t0 + fadeIn)
  const lane: Lane = { src, gain, id: def.id, file }
  if (def.film) return lane
  let handedOff = false
  const handoff = (): void => {
    if (handedOff || musicLane !== lane || !ctx || gen !== stageGen) return
    handedOff = true
    void startMusicCycle(def, file, TAKE_XFADE, gen).then((next) => {
      if (!next) return
      if (musicLane === lane && gen === stageGen) {
        stopLane(lane, TAKE_XFADE)
        musicLane = next
      } else {
        stopLane(next, 0.1)
      }
    })
  }
  window.clearTimeout(takeTimer)
  takeTimer = window.setTimeout(handoff, Math.max(4000, (buf.duration - TAKE_XFADE) * 1000))
  src.onended = handoff
  return lane
}

let applying = false
let refreshRequested = false

async function reconcile(): Promise<void> {
  if (!ctx || !soundEnabled()) return
  if (applying) {
    refreshRequested = true
    return
  }
  applying = true
  refreshRequested = false
  const gen = stageGen
  const intoFilm = isFilmId(wantMood) && musicLane?.id !== wantMood
  const outOfFilm = isFilmId(musicLane?.id ?? null) && !isFilmId(wantMood)
  const musicOut = intoFilm ? CUT_OUT : outOfFilm ? FILM_EXIT_OUT : MUSIC_FADE
  const musicIn = intoFilm ? CUT_IN : outOfFilm ? FILM_EXIT_IN : MUSIC_FADE
  const ambOut = intoFilm ? CUT_OUT : AMB_FADE
  const ambIn = intoFilm ? CUT_IN : AMB_FADE
  try {
    const def = wantMood ? Object.values(MOODS).find((m) => m.id === wantMood) : undefined
    const targetFile = def ? takeFile(def, takeIndex(wantTakeKey || def.id, def.takes ?? 1)) : null
    if (targetFile !== (musicLane?.file ?? null)) {
      window.clearTimeout(takeTimer)
      stopLane(musicLane, musicOut)
      musicLane = null
      if (def && targetFile) {
        const next = await startMusicCycle(def, targetFile, musicIn, gen)
        if (next) {
          if (gen === stageGen && wantMood === def.id) musicLane = next
          else stopLane(next, 0.1)
        }
      }
    }
    if (gen !== stageGen) return
    if (wantAmbKey !== curAmbKey) {
      const targetKey = wantAmbKey
      const chain = wantAmbChain.slice()
      stopLane(ambLane, ambOut)
      ambLane = null
      curAmbKey = ''
      for (const candidate of chain) {
        const next = await startLoop(candidate, ambIn, 'once', gen)
        if (gen !== stageGen || wantAmbKey !== targetKey) {
          if (next) stopLane(next, 0.1)
          break
        }
        if (next) {
          ambLane = next
          curAmbKey = targetKey
          break
        }
      }
      if (!ambLane && gen === stageGen && wantAmbKey === targetKey) curAmbKey = targetKey
    }
    if (gen !== stageGen) return
    if (wantTension !== tensionOn) {
      if (wantTension && !tensionLane) {
        const next = await startLoop(TENSION, TENSION_FADE, 'loop', gen)
        if (next) {
          if (gen === stageGen && wantTension) {
            tensionLane = next
            tensionOn = true
          } else {
            stopLane(next, 0.1)
          }
        }
      } else if (!wantTension) {
        if (tensionLane) {
          stopLane(tensionLane, intoFilm ? CUT_OUT : TENSION_FADE)
          tensionLane = null
        }
        tensionOn = false
      }
    }
  } finally {
    applying = false
  }
  if (refreshRequested) void reconcile()
}

export interface StageState {
  mood: keyof typeof MOODS | null
  ambience: string | null
  scene?: string | null
  takeKey?: string | null
  tension: boolean
}

export function setStage(s: StageState): void {
  wantMood = s.mood ? MOODS[s.mood]?.id ?? null : null
  wantTakeKey = s.takeKey || s.scene || wantMood || ''
  const chain: SoundDef[] = []
  const sceneBed = s.scene ? SCENE_BEDS[s.scene] : undefined
  if (sceneBed) chain.push(sceneBed)
  const room = s.ambience ? AMBIENCE[s.ambience] : undefined
  if (room) chain.push(room)
  wantAmbChain = chain
  wantAmbKey = chain.map((d) => d.id).join('|')
  wantTension = s.tension
  if (ctx) void reconcile()
}

export function resetStage(): void {
  stageGen++
  if (applying) refreshRequested = true
  wantMood = null
  wantTakeKey = ''
  wantAmbChain = []
  wantAmbKey = ''
  curAmbKey = ''
  wantTension = false
  window.clearTimeout(takeTimer)
  stopLane(musicLane, 0.2)
  stopLane(ambLane, 0.2)
  stopLane(tensionLane, 0.2)
  musicLane = null
  ambLane = null
  tensionLane = null
  tensionOn = false
  stung.clear()
}

export function sceneSound(sceneId: string): void {
  playOnce(SCENE_BEDS[sceneId])
}

const stung = new Set<string>()
export function stinger(name: keyof typeof STINGERS, onceKey?: string): void {
  if (onceKey) {
    if (stung.has(onceKey)) return
    stung.add(onceKey)
  }
  playOnce(STINGERS[name])
}

let lastFoley = 0
export function foley(name: keyof typeof FOLEY): void {
  const now = Date.now()
  if (now - lastFoley < 400) return
  lastFoley = now
  playOnce(FOLEY[name])
}

export function crisisPulse(urgent = false): void {
  if (!soundEnabled()) return
  const c = ensureCtx()
  if (!c || !master || c.state !== 'running') return
  const now = c.currentTime
  const beat = (offset: number, startHz: number, endHz: number, peak: number): void => {
    const osc = c.createOscillator()
    const g = c.createGain()
    osc.type = 'sine'
    osc.frequency.setValueAtTime(startHz, now + offset)
    osc.frequency.exponentialRampToValueAtTime(endHz, now + offset + 0.14)
    g.gain.setValueAtTime(0.0001, now + offset)
    g.gain.linearRampToValueAtTime(peak, now + offset + 0.02)
    g.gain.exponentialRampToValueAtTime(0.0001, now + offset + 0.22)
    osc.connect(g)
    g.connect(master!)
    osc.start(now + offset)
    osc.stop(now + offset + 0.24)
  }
  const level = urgent ? 0.24 : 0.14
  beat(0, urgent ? 66 : 56, 34, level)
  beat(0.17, urgent ? 58 : 48, 30, level * 0.72)
}

export function crisisDrop(): void {
  if (!soundEnabled()) return
  const c = ensureCtx()
  if (!c || !master || c.state !== 'running') return
  const now = c.currentTime
  const osc = c.createOscillator()
  const g = c.createGain()
  osc.type = 'triangle'
  osc.frequency.setValueAtTime(88, now)
  osc.frequency.exponentialRampToValueAtTime(34, now + 0.45)
  g.gain.setValueAtTime(0.0001, now)
  g.gain.linearRampToValueAtTime(0.18, now + 0.03)
  g.gain.exponentialRampToValueAtTime(0.0001, now + 0.52)
  osc.connect(g)
  g.connect(master)
  osc.start(now)
  osc.stop(now + 0.55)
}

let holdNodes: { osc: OscillatorNode; gain: GainNode } | null = null

export function holdToneStart(durationMs = 1100): void {
  holdToneStop(false)
  if (!soundEnabled()) return
  const c = ensureCtx()
  if (!c || !master || c.state !== 'running') return
  const now = c.currentTime
  const dur = Math.max(0.3, durationMs / 1000)
  const osc = c.createOscillator()
  const gain = c.createGain()
  osc.type = 'sine'
  osc.frequency.setValueAtTime(72, now)
  osc.frequency.exponentialRampToValueAtTime(168, now + dur)
  gain.gain.setValueAtTime(0.0001, now)
  gain.gain.linearRampToValueAtTime(0.14, now + dur)
  osc.connect(gain)
  gain.connect(master)
  osc.start(now)
  holdNodes = { osc, gain }
}

export function holdToneStop(committed: boolean): void {
  const c = ctx
  if (holdNodes && c) {
    const now = c.currentTime
    const { osc, gain } = holdNodes
    holdNodes = null
    try {
      gain.gain.cancelScheduledValues(now)
      gain.gain.setValueAtTime(Math.max(0.0001, gain.gain.value), now)
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.08)
      osc.stop(now + 0.1)
    } catch {
      /* already stopped */
    }
  } else {
    holdNodes = null
  }
  if (committed && soundEnabled() && c && master && c.state === 'running') {
    const now = c.currentTime
    const osc = c.createOscillator()
    const g = c.createGain()
    osc.type = 'sine'
    osc.frequency.setValueAtTime(110, now)
    osc.frequency.exponentialRampToValueAtTime(38, now + 0.18)
    g.gain.setValueAtTime(0.0001, now)
    g.gain.linearRampToValueAtTime(0.26, now + 0.012)
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.22)
    osc.connect(g)
    g.connect(master)
    osc.start(now)
    osc.stop(now + 0.25)
  }
}

function playOnce(def: SoundDef | undefined): void {
  if (!def || !soundEnabled()) return
  const c = ctx
  if (!c || !master || c.state !== 'running') return
  const gen = stageGen
  void loadBuffer(def.id).then((buf) => {
    if (!buf || !c || !master || gen !== stageGen || c.state !== 'running') return
    const src = c.createBufferSource()
    src.buffer = buf
    const gain = c.createGain()
    gain.gain.value = def.gain
    src.connect(gain)
    gain.connect(master)
    src.start()
  })
}

export function igniteOnFirstGesture(): void {
  const detach = (): void => {
    window.removeEventListener('pointerdown', ignite, true)
    window.removeEventListener('keydown', ignite, true)
  }
  const ignite = (): void => {
    const c = ensureCtx()
    if (!c) return
    void c.resume().then(() => {
      if (c.state === 'running') detach()
      void reconcile()
    }).catch(() => { /* wait for a gesture the browser accepts */ })
  }
  window.addEventListener('pointerdown', ignite, true)
  window.addEventListener('keydown', ignite, true)
}
