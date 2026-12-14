/**
 * FATE play surface — split stage per DESIGN.md §8.
 * The engine decides; this file only renders true state and forwards choices.
 */
import './style.css'
import { CONTENT } from '../content/world'
import { FILLERS, BLUR_FILLERS } from '../content/fillers'
import { newGame, reduce, getScene, choiceLegal, spendBlocked, negotiationStep, negotiationBeforeAnswer, visiblePrompts } from '../engine/reduce'
import { evalPred } from '../engine/predicates'
import { normalizeSave } from '../engine/save'
import { resolveScene } from '../engine/live'
import type { Effect } from '../engine/effects'
import type { GameState } from '../engine/types'
import type { ConfrontationBeat, SceneDef } from '../content/schema'
import { COMPANY_ORDER as CHAPTERS, netBurn, runwayWeeks } from '../engine/types'
import type { Session } from '@supabase/supabase-js'
import { cloudLoad, cloudPush, flushCloud, pickSave, getSession, signOut, founderLabel, pushFounder, pushDecisions, fetchDecisionSplit, supa } from './cloud'
import { passkeySupported, passkeyRegister, passkeyLogin } from './passkey'
import { feeCents, claimFeeReceipt, claimPendingFee, WHOP_PLAN_ID } from './fee'
import { renderLanding } from './landing'
import { earnedBadge, hasNegGate, lockCopy } from './locks'
import {
  setStage,
  resetStage,
  stinger,
  foley,
  sceneSound,
  soundEnabled,
  setSoundEnabled,
  igniteOnFirstGesture,
  crisisPulse,
  crisisDrop,
  holdToneStart,
  holdToneStop,
  type StageState,
} from './audio'
import { auditedScore } from '../engine/audit'
import { MOODS } from '../content/sound'
import { makeFmt } from '../../scripts/map/format'
import { artUrl, cineUrl } from './assets'
import { calendarFor, fmtMoney, simHudHtml } from './simhud'
import {
  buildMemoryToasts,
  buildSceneBeats,
  characterScar,
  contractualPreview,
  formatBeatHtml,
  traitUnlocked,
  type MemoryToast,
  type StageBeat,
  type TransitionCarry,
} from './stage'

function saveKey(uid: string): string {
  return `fate-save-u-${uid}`
}

interface BeatRec {
  kind: 'scene' | 'you' | 'outcome' | 'week' | 'chapter' | 'divider'
  title?: string
  speakerName?: string
  prose?: string
  leadIn?: string
  filler?: string
  text?: string
  /** 'you' beats: what the choice did, engine truth rendered as quiet pills. */
  pills?: { t: string; bad?: boolean }[]
  company?: string
  endingTitle?: string
  span?: string
  stake?: string
  /** Week beats: bank balance stamped when the week turned. */
  bank?: string
  /** Chapter memoir cards: the record of the life just closed. */
  kindLabel?: string
  weeks?: number
  score?: number
  cred?: number
  cash?: number
}

interface Save {
  st: GameState
  transcript: BeatRec[]
}

const app = document.getElementById('app')!

let transcript: BeatRec[] = []
let st: GameState

/** Scene def resolved against live state: the first matching `vary` overlay
 *  replaces its listed fields. Every render path reads scenes through this. */
function liveScene(sceneId: string): SceneDef {
  return resolveScene(getScene(CONTENT, st.company.id, sceneId), st)
}
let typing = false
let session: Session | null = null
// What the filing fee actually settled at, in cents — promo codes shrink it,
// a 100%-off code zeroes it (and a $0 filing has nothing to withdraw).
let paidCents: number | null = null

// ---- local shell (Tauri desktop, itch.io HTML5) ------------------------------
// Biography in localStorage. Desktop has no checkout. itch.io takes the $20
// filing fee at their storefront — Whop is skipped so nobody pays twice.
const DESKTOP =
  typeof window !== 'undefined' &&
  (location.protocol === 'tauri:' || (location.hostname === 'tauri.localhost' && '__TAURI_INTERNALS__' in window))
const ITCH = import.meta.env.VITE_ITCH === '1'
const DEV_DEMO =
  import.meta.env.DEV &&
  typeof window !== 'undefined' &&
  new URLSearchParams(location.search).has('play')
const LOCAL_LIFE = DESKTOP || ITCH || DEV_DEMO
const LOCAL_UID = DESKTOP ? 'desktop' : ITCH ? 'itch' : 'dev'

// Stage mode: 'drama' (full-bleed Wolf-Among-Us stage) vs 'classic' (split paper reader)
const STAGE_MODE_KEY = 'fate-stage-mode'
function preferredStage(): 'drama' | 'classic' {
  try {
    const q = new URLSearchParams(location.search).get('mode')
    if (q === 'classic' || q === 'drama') return q
    const saved = localStorage.getItem(STAGE_MODE_KEY)
    if (saved === 'classic' || saved === 'drama') return saved
  } catch {
    /* ignore */
  }
  return 'drama'
}
// Both readers use the same negotiation controls and the same engine actions.
function inNegotiation(): boolean {
  return st?.phase === 'playing' && !!liveScene(st.company.queue[0]).confrontation?.length
}

function stageMode(): 'drama' | 'classic' {
  return inNegotiation() ? 'drama' : preferredStage()
}

function setStageMode(mode: 'drama' | 'classic'): void {
  try {
    const url = new URL(location.href)
    if (url.searchParams.has('mode')) {
      url.searchParams.set('mode', mode)
      history.replaceState(null, '', url)
    }
    localStorage.setItem(STAGE_MODE_KEY, mode)
  } catch {
    /* ignore */
  }
}

/** The id this machine's biography is saved under (null = signed out on web). */
function saveUid(): string | null {
  return session ? session.user.id : LOCAL_LIFE ? LOCAL_UID : null
}

// ---- persistence -----------------------------------------------------------
// The signed founder's biography: localStorage cache + cloud row, immutable.

function warnSave(message: string, retryable = true): void {
  let banner = document.getElementById('saveWarning')
  if (!banner) {
    banner = document.createElement('div')
    banner.id = 'saveWarning'
    banner.setAttribute('role', 'alert')
    document.body.appendChild(banner)
  }
  banner.textContent = message
  if (session && retryable) {
    const retry = document.createElement('button')
    retry.textContent = 'Retry sync'
    retry.onclick = async () => {
      retry.disabled = true
      try {
        await flushCloud()
        banner?.remove()
        if (st?.phase === 'epilogue' || st?.phase === 'complete') void pushChapterClose()
      } catch {
        retry.disabled = false
      }
    }
    banner.appendChild(retry)
  }
  const dismiss = document.createElement('button')
  dismiss.textContent = 'Dismiss'
  dismiss.onclick = () => banner?.remove()
  banner.appendChild(dismiss)
}

document.addEventListener('fate-save-error', (event) => warnSave((event as CustomEvent<string>).detail))

function persist(sync = true): void {
  const uid = saveUid()
  if (!uid) return
  const blob = { st, transcript } satisfies Save
  try {
    localStorage.setItem(saveKey(uid), JSON.stringify(blob))
    if (!session) document.getElementById('saveWarning')?.remove()
  } catch {
    if (!session) warnSave('This device could not save your progress. Free up storage before closing the game.')
  }
  if (session && sync) cloudPush(blob, uid)
}

// An unreadable biography must never be mistaken for an empty slot.
function validateSave(save: Save): Save {
  const state = save?.st
  const company = state?.company
  const chapter = CONTENT.chapters[company?.id]
  const invalid = () => new Error('This biography needs recovery. Contact dev@fate.cx before continuing.')
  const validReplies = (beats: SceneDef['confrontation'], prompts: unknown) =>
    beats && Array.isArray(prompts) && prompts.length > 0 &&
    prompts.every((p, i) => Number.isInteger(p) && beats[i]?.prompts[p])
  if (!chapter || CHAPTERS[state.chapter] !== company.id || !Array.isArray(company.queue) ||
      !Array.isArray(company.capTable) || !Array.isArray(company.fuses) || !Array.isArray(company.seen) ||
      !company.flags || !state.world?.rels || !state.world.flags || !Array.isArray(state.world.corpses) ||
      !Array.isArray(state.history) || !Array.isArray(state.ledger?.completed) ||
      !Array.isArray(save.transcript) || !Number.isInteger(state.epoch) || !Number.isFinite(state.seed) ||
      !Number.isInteger(company.foundedEpoch) || company.foundedEpoch > state.epoch ||
      ![company.treasury, company.weeklyBurn, company.weeklyRevenue, company.stress, state.world.reputation,
        state.ledger.founderScore].every(Number.isFinite) ||
      (state.revision !== undefined && !Number.isSafeInteger(state.revision)) ||
      !['playing', 'epilogue', 'complete'].includes(state.phase)) throw invalid()
  if (!company.capTable.some((s) => s?.who === 'founder') ||
      company.capTable.some((s) => typeof s?.who !== 'string' || !Number.isFinite(s.pct)) ||
      company.fuses.some((f) => typeof f?.sceneId !== 'string' || !Number.isInteger(f.expiresEpoch)) ||
      state.history.some((h) => typeof h?.scene !== 'string' || !Number.isInteger(h.epoch) || !Number.isInteger(h.choice) ||
        (h.prompts !== undefined && (!Array.isArray(h.prompts) || !h.prompts.every(Number.isInteger)))) ||
      state.world.corpses.some((c) => !CHAPTERS.includes(c?.company)) ||
      save.transcript.some((b) => !b?.kind || (b.kind === 'chapter' && !CHAPTERS.some((id) => id === b.company)) ||
        (b.pills && (!Array.isArray(b.pills) || b.pills.some((p) => typeof p?.t !== 'string'))) ||
        [b.weeks, b.cash, b.cred, b.score].some((n) => n !== undefined && !Number.isFinite(n)))) throw invalid()
  const closed = state.phase !== 'playing'
  if (state.ledger.completed.length !== state.chapter + Number(closed) ||
      company.status !== (closed ? 'ended' : 'active') ||
      company.endingId !== (closed ? state.ledger.completed.at(-1)?.endingId : undefined) ||
      (state.phase === 'complete' && state.chapter !== CHAPTERS.length - 1) ||
      state.ledger.completed.some((row, i) => CHAPTERS[i] !== row?.company || !Number.isInteger(row.epoch) ||
        !CONTENT.chapters[row.company].endings.some((ending) => ending.id === row.endingId))) throw invalid()
  for (const row of state.ledger.completed) {
    if (row.interrupted === undefined) continue
    const beats = CONTENT.chapters[row.company].scenes.find((s) => s.id === row.interrupted?.scene)?.confrontation
    if (!validReplies(beats, row.interrupted?.prompts)) throw invalid()
  }
  if (!closed) {
    if (!company.queue.length || company.queue.some((id) => !chapter.scenes.some((s) => s.id === id))) throw invalid()
    const prompts = company.negotiation?.prompts
    if (company.negotiation !== undefined) {
      const beats = getScene(CONTENT, company.id, company.queue[0]).confrontation
      if (!validReplies(beats, prompts) || !Number.isFinite(company.flags[`neg_${company.queue[0]}`])) throw invalid()
    }
  }
  return { ...save, st: normalizeSave(state, CONTENT) }
}

function load(uid: string): Save | null {
  let raw: string | null
  try {
    raw = localStorage.getItem(saveKey(uid))
  } catch {
    if (!session) throw new Error('Local storage is unavailable. Enable it to save this biography.')
    return null
  }
  return raw === null ? null : validateSave(JSON.parse(raw) as Save)
}

function clearSave(): void {
  const uid = saveUid()
  if (!uid) return
  try {
    localStorage.removeItem(saveKey(uid))
  } catch {
    /* ignore */
  }
}

// ---- helpers ---------------------------------------------------------------

function chapterTitle(id: string): string {
  return CONTENT.chapters[id as keyof typeof CONTENT.chapters].title
}

function nextChapterName(): string {
  const next = CHAPTERS[st.chapter + 1]
  return CONTENT.chapters[next].title
}

function hueFor(id: string): number {
  let h = 0
  for (const c of id) h = (h * 31 + c.charCodeAt(0)) % 360
  return h
}

function fmtRunway(suffix = ''): string {
  const rw = runwayWeeks(st.company)
  if (st.company.treasury < 0) return 'IN ARREARS'
  if (!Number.isFinite(rw)) return netBurn(st.company) < 0 ? 'PROFITABLE' : 'BREAK-EVEN'
  return String(Math.max(1, Math.ceil(rw))) + suffix
}

function fuseInfo(): { remaining: number; total: number } | null {
  const sceneId = st.company.queue[0]
  const f = st.company.fuses.find((x) => x.sceneId === sceneId)
  const def = liveScene(sceneId)
  if (!f || !def) return null
  return { remaining: Math.max(1, f.expiresEpoch - st.epoch), total: def.fuseEpochs ?? 1 }
}

// ---- the cast --------------------------------------------------------------
// Characters unlock in the header as the founder meets them. "Met" is true
// state: a relationship exists, a seen scene had them speak — or they are
// speaking right now (a face on screen is a face you've met).

interface CastEntry {
  id: string
  met: boolean
  metOrder: number // lower = met earlier; Infinity = unmet
}

function castRoster(): CastEntry[] {
  const chapter = CONTENT.chapters[st.company.id]
  const relIds = Object.keys(st.world.rels)
  const seenSpeakers = new Set<string>()
  for (const sid of st.company.seen) {
    const sp = chapter.scenes.find((s) => s.id === sid)?.speaker
    if (sp) seenSpeakers.add(sp)
  }
  const onScreen = st.phase === 'playing' && st.company.queue[0]
    ? chapter.scenes.find((s) => s.id === st.company.queue[0])?.speaker
    : undefined
  if (onScreen) seenSpeakers.add(onScreen)
  const ids = new Set<string>([...relIds.filter((id) => st.world.rels[id]?.met), ...seenSpeakers])
  // Roster = everyone met this life + this chapter's still-unmet speakers, as shadows.
  for (const s of chapter.scenes) if (s.speaker) ids.add(s.speaker)
  const entries: CastEntry[] = []
  for (const id of ids) {
    if (!CONTENT.characters[id]) continue
    const met = st.world.rels[id]?.met === true || seenSpeakers.has(id)
    const order = id === onScreen ? 1000 : relIds.indexOf(id) // the current face is the freshest
    entries.push({ id, met, metOrder: met ? (order === -1 ? 999 : order) : Infinity })
  }
  return entries.sort((a, b) => a.metOrder - b.metOrder)
}

function castFaceHtml(id: string, cls = 'cast-face', veiled = false): string {
  const ch = CONTENT.characters[id]
  // Veiled faces never leak the initial — if the print is missing, a ? holds the frame.
  return `<span class="${cls}${veiled ? ' veiled' : ''}"><i>${veiled ? '?' : esc(ch.name[0])}</i><img src="${artUrl(id)}" alt="" onerror="this.remove()"></span>`
}

/** The protagonist's token — no portrait by design; the biography is the face. */
function youFaceHtml(cls = 'cast-face'): string {
  return `<span class="${cls} you"><i>YOU</i></span>`
}

/** Header cluster: you, the last faces met, and the word. */
function castClusterHtml(): string {
  const met = castRoster().filter((c) => c.met)
  const faces = met.slice(-2).reverse().map((c) => castFaceHtml(c.id)).join('')
  const shadow = met.length === 0 ? `<span class="cast-face shadow"><i>?</i></span>` : ''
  return `<button class="cast" id="castToggle" title="The cast — everyone this life has met">
    ${youFaceHtml()}${faces}${shadow}<span class="cast-word">CAST ▾</span>
  </button>`
}

function standingChip(id: string): string {
  const r = st.world.rels[id]
  if (!r) return ''
  if (r.standing === 'ally') return `<span class="cchip ally">ALLY</span>`
  if (r.standing === 'hostile') return `<span class="cchip hostile">HOSTILE</span>`
  const lean = r.affinity + r.respect
  if (lean >= 3) return `<span class="cchip warm">WARM</span>`
  if (lean <= -3) return `<span class="cchip cold">COLD</span>`
  return ''
}

function castPanelHtml(): string {
  const roster = castRoster()
  const met = roster.filter((c) => c.met)
  const unmet = roster.filter((c) => !c.met)
  const pastCos = st.world.corpses
    .map((c) => `<div class="cast-role past-co">Ex-founder — ${esc(chapterTitle(c.company))}, INC.</div>`)
    .join('')
  const youRow = `<div class="cast-row">
    ${youFaceHtml('cast-face lg')}
    <div class="cast-meta">
      <div class="cast-name">YOU <span class="cchip">${founderPct()}%</span></div>
      <div class="cast-role">Founder — ${esc(chapterTitle(st.company.id))}, INC.</div>
      ${pastCos}
      <div class="cast-blurb">The founder of record. Every scar in this biography is yours.</div>
    </div>
  </div>`
  const rows = met
    .map((c) => {
      const ch = CONTENT.characters[c.id]
      const stake = st.company.capTable.find((s) => s.who === c.id)?.pct ?? 0
      const stakeTag = stake > 0 ? `<span class="cchip">${stake.toFixed(stake % 1 ? 1 : 0)}%</span>` : ''
      const scar = characterScar(c.id, st)
      const scarTag = scar ? `<span class="cchip scar scar-${scar.tone}">${esc(scar.label)}</span>` : ''
      const unlocked = traitUnlocked(c.id, st)
      const traitHtml = ch.hiddenTrait
        ? unlocked
          ? `<div class="cast-trait unlocked"><i>READ</i> ${esc(ch.hiddenTrait)}</div>`
          : `<div class="cast-trait veiled">Still reading them — earn their trust or cross them to see what moves them.</div>`
        : ''
      return `<div class="cast-row${scar ? ` scarred scar-${scar.tone}` : ''}" data-cast-id="${esc(c.id)}">
        ${castFaceHtml(c.id, 'cast-face lg')}
        <div class="cast-meta">
          <div class="cast-name">${esc(ch.name)} ${standingChip(c.id)}${stakeTag}${scarTag}</div>
          <div class="cast-role">${esc(ch.role)}</div>
          <div class="cast-blurb">${esc(ch.blurb)}</div>
          ${traitHtml}
        </div>
      </div>`
    })
    .join('')
  // The unmet appear in the flesh but veiled — only the next few, fading out.
  // New faces land on top; the tail dissolves before it can count the cast.
  const shadowRows = unmet
    .slice(0, 3)
    .map((c) => {
      const ch = CONTENT.characters[c.id]
      return `<div class="cast-row unmet">
        ${castFaceHtml(c.id, 'cast-face lg', true)}
        <div class="cast-meta">
          <div class="cast-name veiled-name" aria-hidden="true">${esc(ch.name)}</div>
          <div class="cast-role">${esc(ch.role)}</div>
        </div>
      </div>`
    })
    .join('')
  return `
  <div class="inc-title">THE CAST · IN ORDER OF APPEARANCE</div>
  <div class="cast-list">${youRow}${rows}</div>
  ${shadowRows ? `<div class="cast-soon">${shadowRows}</div>` : ''}`
}

/**
 * One authored line of world texture for a turned week. Deterministic:
 * same life, same week -> same line (epoch × seed hash over the eligible
 * pool). The renderer never rolls dice; it only reads state.
 */
function weekFillerText(deltaWeeks: number): string {
  const pool =
    deltaWeeks > 2
      ? BLUR_FILLERS.slice()
      : FILLERS.filter((f) => !f.when || evalPred(f.when, st))
  const src = pool.length ? pool : FILLERS.filter((f) => !f.when)
  if (!src.length) return ''
  const h = (Math.imul(st.epoch + 1, 2654435761) ^ st.seed) >>> 0
  return src[h % src.length].text
}

// ---- room-aware ambient canvas (diegetic risograph life; respects reduced motion) ----
let dramaAtmoMode: 'portrait' | 'steam' | 'weather' | 'night' | 'space' | 'interior' = 'interior'

function atmoModeFor(ambience: string | undefined, isPortrait: boolean): typeof dramaAtmoMode {
  if (isPortrait) return 'portrait'
  switch (ambience) {
    case 'garage':
    case 'warehouse':
    case 'cafe':
      return 'steam'
    case 'street':
    case 'wind':
    case 'crowd':
    case 'accident':
      return 'weather'
    case 'night':
      return 'night'
    case 'mission':
    case 'moonlink':
    case 'cleanroom':
      return 'space'
    default:
      return 'interior'
  }
}

function startAmbient(canvas: HTMLCanvasElement): void {
  if (canvas.dataset.live) return // this card was re-seated, not rebuilt — its loop still runs
  canvas.dataset.live = '1'
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  let w = 0
  let h = 0
  const resize = (): void => {
    w = canvas.width = canvas.offsetWidth * devicePixelRatio
    h = canvas.height = canvas.offsetHeight * devicePixelRatio
  }
  resize()
  if (!reduced) window.addEventListener('resize', resize)
  const dpr = devicePixelRatio
  const motes = Array.from({ length: 34 }, () => ({
    x: Math.random(),
    y: Math.random(),
    vx: (Math.random() - 0.5) * 0.00018,
    vy: 0.00012 + Math.random() * 0.00032,
    r: (0.7 + Math.random() * 1.5) * dpr,
    ph: Math.random() * Math.PI * 2,
  }))
  const wisps = Array.from({ length: 14 }, (_, i) => ({
    x: 0.08 + ((i * 0.071) % 0.84),
    y: Math.random(),
    vy: 0.00045 + Math.random() * 0.00045,
    r: (26 + Math.random() * 44) * dpr,
    ph: Math.random() * Math.PI * 2,
  }))
  const streaks = Array.from({ length: 24 }, () => ({
    x: Math.random(),
    y: Math.random(),
    v: 0.0045 + Math.random() * 0.004,
    len: (14 + Math.random() * 20) * dpr,
  }))
  // Subtle distant courier drone gliding quietly across upper sky in outdoor/night prints
  const drone = { x: -0.12, y: 0.16, dir: 1, cooldown: 140 }

  if (reduced) {
    drawFrame(0)
    return
  }
  let t = 0
  ;(function loop() {
    if (!canvas.isConnected) {
      window.removeEventListener('resize', resize)
      return
    }
    t += 1
    drawFrame(t)
    requestAnimationFrame(loop)
  })()

  function drawDrone(time: number): void {
    if (drone.cooldown > 0) {
      drone.cooldown -= 1
      return
    }
    drone.x += 0.00055 * drone.dir
    const dy = Math.sin(time * 0.03) * 0.006
    const px = drone.x * w
    const py = (drone.y + dy) * h
    if (drone.x > 1.15 || drone.x < -0.15) {
      drone.dir = Math.random() > 0.5 ? 1 : -1
      drone.x = drone.dir === 1 ? -0.1 : 1.1
      drone.y = 0.1 + Math.random() * 0.16
      drone.cooldown = 260 + Math.floor(Math.random() * 340)
      return
    }
    ctx!.save()
    ctx!.translate(px, py)
    ctx!.fillStyle = 'rgba(20, 22, 26, 0.55)'
    // Tiny quad silhouette
    ctx!.fillRect(-7 * dpr, -1.5 * dpr, 14 * dpr, 2.5 * dpr)
    ctx!.fillRect(-10 * dpr, -3 * dpr, 5 * dpr, 1 * dpr)
    ctx!.fillRect(5 * dpr, -3 * dpr, 5 * dpr, 1 * dpr)
    // Soft blinking burnt-orange tail LED
    const blink = 0.45 + 0.55 * Math.sin(time * 0.16)
    ctx!.fillStyle = `rgba(225, 108, 28, ${0.75 * blink})`
    ctx!.beginPath()
    ctx!.arc(-drone.dir * 5 * dpr, 0, 1.5 * dpr, 0, Math.PI * 2)
    ctx!.fill()
    ctx!.restore()
  }

  function drawFrame(time: number): void {
    ctx!.clearRect(0, 0, w, h)
    const mode = dramaAtmoMode

    if (mode === 'portrait') {
      // Ultra-quiet archival dust motes only — never distract across faces
      for (let i = 0; i < 14; i++) {
        const d = motes[i]
        const x = ((d.x + time * d.vx * 0.6) % 1 + 1) % 1
        const y = (d.y + time * d.vy * 0.5) % 1
        ctx!.fillStyle = 'rgba(130, 108, 78, 0.12)'
        ctx!.beginPath()
        ctx!.arc(x * w, y * h, d.r * 0.85, 0, Math.PI * 2)
        ctx!.fill()
      }
      return
    }

    if (mode === 'steam') {
      // Soft rising laundromat / garage / espresso steam wisps from lower half
      for (const p of wisps) {
        const prog = ((p.y - time * p.vy) % 1 + 1) % 1
        const fade = Math.sin(prog * Math.PI) * (0.55 + 0.45 * (1 - prog))
        const px = (p.x + Math.sin(time * 0.012 + p.ph) * 0.025) * w
        const py = (0.35 + prog * 0.7) * h
        const rad = p.r * (0.75 + (1 - prog) * 0.65)
        const g = ctx!.createRadialGradient(px, py, 0, px, py, rad)
        g.addColorStop(0, `rgba(246, 241, 228, ${0.14 * fade})`)
        g.addColorStop(1, 'rgba(246, 241, 228, 0)')
        ctx!.fillStyle = g
        ctx!.beginPath()
        ctx!.arc(px, py, rad, 0, Math.PI * 2)
        ctx!.fill()
      }
      // Subtle warm floating embers/motes
      for (let i = 0; i < 16; i++) {
        const d = motes[i]
        const y = ((d.y - time * d.vy * 0.9) % 1 + 1) % 1
        const x = ((d.x + Math.sin(time * 0.015 + d.ph) * 0.015) % 1 + 1) % 1
        ctx!.fillStyle = 'rgba(220, 150, 90, 0.18)'
        ctx!.beginPath()
        ctx!.arc(x * w, y * h, d.r, 0, Math.PI * 2)
        ctx!.fill()
      }
      return
    }

    if (mode === 'weather') {
      // Fine diagonal wind/drizzle hairlines + occasional tiny distant sky drone
      ctx!.strokeStyle = 'rgba(235, 232, 222, 0.18)'
      ctx!.lineWidth = 0.8 * dpr
      ctx!.beginPath()
      for (const s of streaks) {
        const y = (s.y + time * s.v) % 1.1 - 0.05
        const x = ((s.x - time * s.v * 0.22) % 1 + 1) % 1
        ctx!.moveTo(x * w, y * h)
        ctx!.lineTo(x * w - s.len * 0.22, y * h + s.len)
      }
      ctx!.stroke()
      drawDrone(time)
      return
    }

    if (mode === 'night') {
      // Quiet warm streetlamp dust + occasional distant amber drone blinker
      for (let i = 0; i < 20; i++) {
        const d = motes[i]
        const x = ((d.x + time * d.vx) % 1 + 1) % 1
        const y = ((d.y - time * d.vy * 0.6) % 1 + 1) % 1
        const tw = 0.55 + 0.45 * Math.sin(time * 0.04 + d.ph)
        ctx!.fillStyle = `rgba(238, 174, 102, ${0.18 * tw})`
        ctx!.beginPath()
        ctx!.arc(x * w, y * h, d.r, 0, Math.PI * 2)
        ctx!.fill()
      }
      drawDrone(time)
      return
    }

    if (mode === 'space') {
      // Quiet starlight & telemetry glints only (no distracting horizontal scan bar)
      for (let i = 0; i < 24; i++) {
        const d = motes[i]
        const tw = 0.4 + 0.6 * Math.sin(time * 0.03 + d.ph)
        const y = ((d.y - time * d.vy * 0.25) % 1 + 1) % 1
        ctx!.fillStyle = i % 5 === 0 ? `rgba(235, 130, 58, ${0.22 * tw})` : `rgba(230, 234, 240, ${0.18 * tw})`
        ctx!.beginPath()
        ctx!.arc(d.x * w, y * h, d.r * 0.85, 0, Math.PI * 2)
        ctx!.fill()
      }
      return
    }

    // Default interior (office / boardroom / corp / exchange): warm sunlit dust motes
    for (const d of motes) {
      const x = ((d.x + time * d.vx + Math.sin(time * 0.01 + d.ph) * 0.008) % 1 + 1) % 1
      const y = (d.y + time * d.vy * 0.65) % 1
      ctx!.fillStyle = `hsla(${hueFor(st?.company.id ?? 'fate')}, 32%, 56%, 0.16)`
      ctx!.beginPath()
      ctx!.arc(x * w, y * h, d.r, 0, Math.PI * 2)
      ctx!.fill()
    }
  }
}

// ---- render -----------------------------------------------------------------

function esc(s: string): string {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}

/** The clock, as people say it: which year of the company, which week of that year. */
function clockLabel(state = st): string {
  const w = state.epoch - state.company.foundedEpoch
  return `YEAR ${Math.floor(w / 52) + 1} · WEEK ${(w % 52) + 1}`
}

// ---- the header flap — the clock rests; when the STORY MOVES ROOMS the tag
// flips to the new place for a breath, then flips back to time. Fires only on
// a real change of location, so the motion keeps its meaning.
const ROOM_PLACES: Record<string, string> = {
  boardroom: 'THE BOARDROOM',
  cafe: 'THE DINER',
  cleanroom: 'THE CLEANROOM',
  corp: 'THE TOWER',
  exchange: 'THE EXCHANGE',
  expo: 'THE EXPO FLOOR',
  garage: 'THE GARAGE',
  hangar: 'THE HANGAR',
  hearing: 'THE HEARING ROOM',
  hotel: 'THE HOTEL',
  mission: 'MISSION CONTROL',
  moonlink: 'MOON UPLINK',
  roadshow: 'THE ROADSHOW',
  street: 'THE STREET',
  warehouse: 'THE WAREHOUSE',
}
let lastPlace = ''
let flipTimer = 0
function placeOf(sceneId: string): string | null {
  const scene = liveScene(sceneId)
  if (scene.place) return scene.place.toUpperCase()
  const amb = scene.ambience ?? ''
  if (amb === 'office') return `${chapterTitle(st.company.id).toUpperCase()} HQ`
  return ROOM_PLACES[amb] ?? null
}
function flashPlace(sceneId: string): void {
  const place = placeOf(sceneId)
  if (!place || place === lastPlace) return
  lastPlace = place
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const swap = (text: string, on: boolean): void => {
    const tag = document.querySelector('.weektag') as HTMLElement | null
    if (!tag) return
    if (reduced) {
      tag.textContent = text
      tag.classList.toggle('place', on)
      return
    }
    tag.classList.add('wt-out')
    window.setTimeout(() => {
      const t = document.querySelector('.weektag') as HTMLElement | null
      if (!t) return
      t.textContent = text
      t.classList.toggle('place', on)
      t.classList.remove('wt-out')
      t.classList.add('wt-in')
      window.setTimeout(() => t.classList.remove('wt-in'), 260)
    }, 210)
  }
  window.clearTimeout(flipTimer)
  swap(place, true)
  flipTimer = window.setTimeout(() => swap(clockLabel(), false), reduced ? 2400 : 4000)
}

function dramaRailHtml(): string {
  return `
  <header class="rail drama-rail">
    <div class="wordmark"><span class="wm-pip" aria-hidden="true"></span>FATE, INC.</div>
    <div class="rail-right">
      <button class="logbtn" id="logToggle" title="Biography log (L)">LOG</button>
      ${castClusterHtml()}
      <button class="chap" id="coToggle" title="Company papers, account, settings"><span class="chap-label">${esc(chapterTitle(st.company.id))}, INC. ▾</span></button>
    </div>
  </header>`
}

function railHtml(): string {
  if (stageMode() === 'drama') return dramaRailHtml()
  const rw = runwayWeeks(st.company)
  const danger = rw < 10
  const arrears = st.company.treasury < 0
  const stress = Math.round(st.company.stress)
  const rep = st.world.reputation
  const profitable = netBurn(st.company) < 0
  const cells = Array.from({ length: 10 }, (_, k) => {
    const filled = stress > k * 10
    return `<i class="${filled ? (k >= 7 ? 'on hot' : 'on') : ''}"></i>`
  }).join('')
  const runwayBlock = arrears
    ? `<div class="runway danger"><b>—</b><span>IN<br/>ARREARS</span></div>`
    : Number.isFinite(rw)
      ? `<div class="runway ${danger ? 'danger' : ''}"><b>${fmtRunway()}</b><span>RUNWAY<br/>WEEKS</span></div>`
      : `<div class="runway"><b>${profitable ? '+' : '='}</b><span>${profitable ? 'PROFIT-<br/>ABLE' : 'BREAK-<br/>EVEN'}</span></div>`
  return `
  <header class="rail">
    <div class="wordmark"><img class="wm-mark" src="/favicon.svg" alt="">FATE, INC.</div>
    <div class="weektag">${clockLabel()}</div>
    <div class="rail-meters">
      ${runwayBlock}
      <div class="stressbox">
        <div class="mlabel"><span>STRESS</span><span>${stress}</span></div>
        <div class="stresscells">${cells}</div>
      </div>
      <div class="repchip" title="Bank balance">${fmtMoney(st.company.treasury)}</div>
      <div class="repchip" title="Credibility — opens and closes doors across your whole life">CRED ${rep >= 0 ? '+' : ''}${rep}</div>
    </div>
    <div class="rail-right">
      ${castClusterHtml()}
      <button class="chap" id="coToggle" title="Company papers, account, settings"><span class="chap-label">${esc(chapterTitle(st.company.id))}, INC. ▾</span></button>
    </div>
  </header>`
}

/** Snapshot previous meter values so refreshRail() can flash real deltas. */
interface MeterSnap {
  epoch: number
  founded: number
  cashFlow: number
  runway: number
  stress: number
  treasury: number
  rep: number
  stake: number
}
let prevMeters: MeterSnap | null = null
let clockRollTimer = 0
/** Queued time-jump animation played the moment the stage returns after a cutscene or chapter skip. */
let pendingClockRoll: { from: number; to: number } | null = null

function snapMeters(): MeterSnap {
  const f = st.company.capTable.find((s) => s.who === 'founder')?.pct ?? 100
  return {
    epoch: st.epoch,
    founded: st.company.foundedEpoch,
    cashFlow: -netBurn(st.company),
    runway: runwayWeeks(st.company),
    stress: Math.round(st.company.stress),
    treasury: st.company.treasury,
    rep: st.world.reputation,
    stake: f,
  }
}

function animateStationClock(fromEpoch: number, toEpoch: number): void {
  window.clearInterval(clockRollTimer)
  const cell = document.getElementById('ledgerDateCell')
  const dateEl = document.getElementById('scDate')
  const pipsEl = document.getElementById('scPips')
  const bar = document.getElementById('yearHorizon') as HTMLElement | null
  if (!cell || !dateEl) return

  const delta = toEpoch - fromEpoch
  if (delta <= 0) return

  const fromCal = calendarFor(fromEpoch)
  const toCal = calendarFor(toEpoch)
  const crossedYear = toCal.yearNum > fromCal.yearNum

  const syncPips = (q: number): void => {
    if (!pipsEl) return
    pipsEl.querySelectorAll('i').forEach((el, idx) => el.classList.toggle('on', idx < q))
  }

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduced || delta <= 2) {
    cell.classList.remove('date-tick', 'year-crossed')
    void cell.offsetWidth
    cell.classList.add(crossedYear ? 'year-crossed' : 'date-tick')
    return
  }

  // Multi-week/month jump: visibly roll the calendar across the passing months!
  const steps = Math.min(18, Math.max(8, Math.round(delta / 2)))
  let step = 0
  dateEl.textContent = fromCal.monthYear
  if (bar) bar.style.width = `${fromCal.yearPct}%`
  syncPips(fromCal.monthQuarter)
  cell.classList.add('date-rolling')
  const tick = (): void => {
    step++
    const ep = step >= steps ? toEpoch : Math.round(fromEpoch + (delta * step) / steps)
    const cal = calendarFor(ep)
    dateEl.textContent = cal.monthYear
    if (bar) bar.style.width = `${cal.yearPct}%`
    syncPips(cal.monthQuarter)
    if (step >= steps) {
      window.clearInterval(clockRollTimer)
      cell.classList.remove('date-rolling')
      cell.classList.add(crossedYear ? 'year-crossed' : 'date-tick')
    }
  }
  clockRollTimer = window.setInterval(tick, 62)
}

function pulseCell(stat: string, good: boolean): void {
  const el = document.querySelector(`#simStrip [data-stat="${stat}"]`)
  if (!el) return
  const cls = good ? 'cell-good' : 'cell-bad'
  el.classList.remove('cell-good', 'cell-bad')
  void (el as HTMLElement).offsetWidth
  el.classList.add(cls)
  window.setTimeout(() => el.classList.remove(cls), 900)
}

/** Re-render the nav rail and Company Ledger Header, pulsing moved cells in place (zero shift). */
function refreshRail(): void {
  const before = prevMeters
  const now = snapMeters()
  prevMeters = now

  const rail = document.querySelector('.rail')
  if (rail) rail.outerHTML = railHtml()
  const sim = document.getElementById('simStrip')
  if (sim) sim.outerHTML = simHudHtml(st, CONTENT.characters, esc)

  if (!before || stageMode() !== 'drama') return
  if (now.epoch > before.epoch) {
    animateStationClock(before.epoch, now.epoch)
  }
  if (now.treasury !== before.treasury) pulseCell('bank', now.treasury > before.treasury)
  if (now.cashFlow !== before.cashFlow) {
    pulseCell('cashflow', now.cashFlow > before.cashFlow)
  } else if (Number.isFinite(before.runway) && Number.isFinite(now.runway)) {
    const dr = Math.ceil(now.runway) - Math.ceil(before.runway)
    if (dr !== 0) pulseCell('cashflow', dr > 0)
  }
  if (now.stress !== before.stress) pulseCell('stress', now.stress < before.stress)
  if (now.rep !== before.rep) pulseCell('cred', now.rep > before.rep)
  if (+(now.stake - before.stake).toFixed(1) !== 0) pulseCell('stake', now.stake > before.stake)
}

// ---- incorporation paper -----------------------------------------------------

const BANKS: Record<string, string> = {
  hyperchute: 'First Flats Savings & Loan',
  teleport: 'Ceres Federal Trust',
  skyline: 'Anchor & Vantage',
}

function founderPct(): string {
  const f = st.company.capTable.find((s) => s.who === 'founder')
  return Number((f?.pct ?? 100).toFixed(1)).toString()
}

/** First-name tag for relationship pills — honorifics stripped. */
function pillName(who: string): string {
  const name = CONTENT.characters[who]?.name ?? who
  const skip = new Set(['dr.', 'cmdr.', 'mrs.', 'mr.', 'ms.', 'sen.', 'senator', 'sheikh', 'ambassador', 'admiral', 'your'])
  const tok = name.split(/\s+/).find((t) => !skip.has(t.toLowerCase()))
  return (tok ?? who).toUpperCase()
}

/** What the choice did, as quiet engine-truth pills. Score and flags stay
 *  invisible — gating must read as reality, never as points. */
function effectPills(effects: readonly Effect[]): { t: string; bad?: boolean }[] {
  const pills: { t: string; bad?: boolean }[] = []
  const rel = new Map<string, number>()
  for (const fx of effects) {
    switch (fx.e) {
      case 'treasury':
        if (fx.d) pills.push({ t: `${fx.d > 0 ? '+' : ''}${fmtMoney(fx.d)}`, bad: fx.d < 0 })
        break
      case 'revenue':
        if (fx.d) pills.push({ t: `REVENUE ${fx.d > 0 ? '+' : ''}${fmtMoney(fx.d)}/wk`, bad: fx.d < 0 })
        break
      case 'burn':
        if (fx.d) pills.push({ t: `BURN ${fx.d > 0 ? '+' : ''}${fmtMoney(fx.d)}/wk`, bad: fx.d > 0 })
        break
      case 'stress':
        if (fx.d) pills.push({ t: `STRESS ${fx.d > 0 ? '+' : '−'}${Math.abs(fx.d)}`, bad: fx.d > 0 })
        break
      case 'rep':
        if (fx.d) pills.push({ t: `CRED ${fx.d > 0 ? '+' : '−'}${Math.abs(fx.d)}`, bad: fx.d < 0 })
        break
      case 'buyout':
        pills.push({ t: `${pillName(fx.who)} BOUGHT OUT` })
        break
      case 'stake':
        if (fx.d > 0) pills.push({ t: `${pillName(fx.who)} +${fx.d}% STAKE`, bad: true })
        break
      case 'rel':
        rel.set(fx.who, (rel.get(fx.who) ?? 0) + (fx.aff ?? 0) + (fx.resp ?? 0))
        break
      default:
        break
    }
  }
  for (const [who, d] of rel) if (d !== 0) pills.push({ t: `${pillName(who)} ${d > 0 ? '↑' : '↓'}`, bad: d < 0 })
  return pills
}

function pillsHtml(pills: { t: string; bad?: boolean }[] | undefined, live = false): string {
  if (!pills?.length) return ''
  return `<div class="fxpills${live ? ' live' : ' past'}">${pills
    .map((p, i) => `<span class="fxpill${p.bad ? ' bad' : ''}"${live ? ` style="animation-delay:${120 + i * 90}ms"` : ''}>${esc(p.t)}</span>`)
    .join('')}</div>`
}


function incDate(): string {
  return calendarFor(st.company.foundedEpoch).fullDate
}

function counselLine(): string {
  const f = st.company.flags
  if (f['lawyer_ally']) return 'Tomás Reyes <span class="dim">— of counsel, 1%</span>'
  if (f['legal_solid']) return 'Tomás Reyes <span class="dim">— retained</span>'
  if (f['diy_legal']) return 'Pro se <span class="dim">— downloaded templates</span>'
  return 'None yet'
}

function advisorLine(): string {
  const stake = st.company.capTable.find((s) => s.who === 'priya')?.pct ?? 0
  if (stake > 0) return `Priya Raghavan <span class="dim">— ${stake.toFixed(stake % 1 ? 1 : 0)}%</span>`
  if (st.company.flags['priya_waitlist']) return 'Priya Raghavan <span class="dim">— waitlisted</span>'
  return 'None yet'
}

function teamLine(): string {
  const hires: string[] = []
  const { flags, seen, id } = st.company
  if (id === 'teleport') {
    if (seen.includes('t_pact') && !flags.farrokh_gone) hires.push('Omid Farrokh')
    if (flags.june_seat) hires.push('June Park')
    if (flags.sofia_firmware || flags.sofia_hired_boxed) hires.push('Sofia Brandt')
    if ((flags.cass_chief || flags.cass_contract) && !flags.blamed_cass) hires.push('Cass Rivera')
  }
  if (id === 'skyline') {
    if (seen.includes('s_b_lab') || (seen.includes('s_entry') && !flags.verified_first)) hires.push('Anders Voss')
    if (seen.includes('s_mateo')) hires.push('Mateo Reyes')
  }
  if (flags.sofia_resolved && !flags.sofia_gone) {
    const mode = st.company.flags['sofia_full'] ? 'full-time' : st.company.flags['sofia_equity'] ? 'equity deal' : 'contract'
    hires.push(`Sofia Brandt <span class="dim">— flight controls, ${mode}</span>`)
  }
  return hires.length ? hires.join('<br>') : 'Just you'
}

function capTableLines(): string {
  return st.company.capTable
    .slice()
    .sort((a, b) => b.pct - a.pct)
    .map((s) => {
      const label = s.who === 'founder' ? 'You' : (CONTENT.characters[s.who]?.name ?? s.who)
      return `<div class="capline"><span>${esc(label)}</span><span>${s.pct.toFixed(s.pct % 1 ? 1 : 0)}%</span></div>`
    })
    .join('')
}

function incPanelHtml(): string {
  const c = st.company
  const blurb = CONTENT.chapters[c.id as keyof typeof CONTENT.chapters].blurb
  return `
  <div class="inc-title">${esc(chapterTitle(c.id))}, INC.</div>
  ${blurb ? `<div class="inc-blurb">${esc(blurb)}</div>` : ''}
  <div class="inc-grid">
    <span>Started</span><b>${incDate()}</b>
    <span>Founder</span><b>You <span class="dim">— ${founderPct()}% stake</span></b>
    <span>Bank</span><b>${BANKS[c.id] ?? '—'} <span class="dim">· ${fmtMoney(c.treasury)}</span></b>
    ${c.id === 'hyperchute' ? `<span>Counsel</span><b>${counselLine()}</b>
    <span>Advisor</span><b>${advisorLine()}</b>` : ''}
    <span>Team</span><b>${teamLine()}</b>
  </div>
  <div class="inc-cap"><div class="mlabel" style="margin-bottom:6px"><span>CAP TABLE</span><span>${fmtRunway(' WKS RUNWAY')}</span></div>${capTableLines()}</div>`
}

// Dev tools ride the build flag — never shipped once the launch checklist runs.
function DEV_TOOLS(): boolean {
  return import.meta.env.DEV && import.meta.env.VITE_DEV_TOOLS === '1'
}

/** THE FILING GUARANTEE window: first company, papers not yet stamped. */
function preStamp(state = st): boolean {
  if (!state || state.phase !== 'playing') return false
  if (state.company.id !== 'hyperchute' || state.ledger.completed.length > 0) return false
  if (state.company.seen.includes('h_tomas_terms') || state.history.some((h) => h.scene === 'h_tomas_terms')) return false
  const f = state.company.flags
  return !(f.legal_solid === true || f.lawyer_ally === true || f.diy_legal === true)
}

function canWithdraw(state = st): boolean {
  return !!session && !LOCAL_LIFE && (paidCents ?? 0) > 0 && preStamp(state)
}

function decisionWarning(sceneId: string): string {
  const chapter = CONTENT.chapters[st.company.id]
  let message = ''
  if (sceneId === 'h_tomas_terms' && canWithdraw())
    message = 'Any answer to Tomás makes your filing fee nonrefundable. To withdraw first, open HYPERCHUTE, INC.'
  if (sceneId === chapter.burnout)
    message = 'If stress reaches 100 again after this decision, the company closes.'
  if (sceneId === chapter.insolvency)
    message = 'This is your last rescue. If the company ends another week at $0 or below, it closes.'
  return message ? `<div class="decision-warning">${message}</div>` : ''
}

/** '$20' / '$10' / '$8.40' — the fee as it actually settled (promo codes shrink it). */
function fmtFee(cents: number): string {
  return cents % 100 === 0 ? `$${cents / 100}` : `$${(cents / 100).toFixed(2)}`
}

function accountHtml(): string {
  const feeBack = fmtFee(paidCents ?? 2000)
  const who = session
    ? `<b class="addr">${esc(founderLabel(session))}</b>`
    : LOCAL_LIFE
      ? `<b class="addr">LOCAL FOUNDER</b>`
      : `<b>—</b>`
  return `
  <div class="inc-account">
    <div class="inc-grid">
      <span>Founder ID</span>${who}
      <span>Stage</span><b>${inNegotiation() ? 'NEGOTIATION' : `<button class="paction inline" id="actStageMode">${stageMode() === 'drama' ? 'DRAMA' : 'CLASSIC'}</button>`}</b>
      <span>Sound</span><b><button class="paction inline" id="actSound">${soundEnabled() ? 'ON' : 'OFF'}</button></b>
    </div>
    <div class="pactions">
      ${session ? '<button class="paction" id="actLogout">LOG OUT</button>' : ''}
      ${st?.phase === 'playing' ? `<button class="paction danger" id="actSurrender">DECLARE BANKRUPTCY</button>` : ''}
      ${canWithdraw() ? `<button class="paction danger" id="actWithdraw">WITHDRAW THE FILING — ${feeBack} BACK</button>` : ''}
      ${DEV_TOOLS() && st?.phase === 'playing' ? `<button class="paction danger" id="actDevSkip">SKIP CHAPTER (DEV)</button>` : ''}
      ${DEV_TOOLS() ? `<button class="paction danger" id="actDevRestart">RESTART (DEV)</button>` : ''}
    </div>
    <div class="inc-law">${canWithdraw() ? 'Withdraw before answering Tomás or closing Hyperchute.' : 'One signature, one life. The biography is permanent.'}</div>
  </div>`
}

function transcriptHtml(): string {
  // The whole transcript is history — render fully, faded; nothing hides on hover.
  return transcript
    .map((b) => {
      switch (b.kind) {
        case 'chapter': {
          // Enriched memoir cards carry the record; older saves fall back to one line.
          const chNo = ['ONE', 'TWO', 'THREE'][(CHAPTERS as readonly string[]).indexOf(b.company ?? '')] ?? ''
          const outcome = b.kindLabel
            ? `<div class="memoir-outcome">${esc(b.kindLabel)} — “${esc(b.endingTitle ?? '')}”</div>`
            : `<div class="memoir-line">${esc(b.endingTitle ?? '')} · ${esc(b.stake ?? '')}% stake before exit</div>`
          const stats = b.kindLabel
            ? `<div class="memoir-stats">
                <span><b>${b.weeks ?? '—'}</b> weeks</span>
                <span><b>${esc(b.stake ?? '')}%</b> stake before exit</span>
                <span><b>${b.cash !== undefined ? fmtMoney(b.cash) : '—'}</b> company balance</span>
                <span><b>${(b.cred ?? 0) >= 0 ? '+' : ''}${b.cred ?? '—'}</b> cred</span>
                <span><b>${b.score ?? '—'}</b> founder score</span>
              </div>
              ${LOCAL_LIFE ? '' : '<a class="memoir-link" href="/ledger" target="_blank" rel="noopener">FOUNDERS LEDGER ↗</a>'}`
            : ''
          return `<section class="memoir past">
            <div class="beat-kicker">CHAPTER ${chNo} · ${esc(b.span ?? '')}</div>
            <h2 class="beat-title">${esc(chapterTitle(b.company!))}, INC.</h2>
            ${outcome}${stats}
          </section>`
        }
        case 'week': {
          // Newer saves store the formatted label; older ones stored a raw epoch.
          const wk = String(b.text ?? '')
          const label = wk.includes('·') ? wk : `WEEK ${Number(wk) + 1}`
          const bank = b.bank ? ` · ${esc(b.bank)}` : ''
          return `<div class="weekbeat past"><div class="weekmark">— ${esc(label)}${bank} —</div>${
            b.filler ? `<div class="filler">${esc(b.filler)}</div>` : ''
          }</div>`
        }
        case 'you':
          return `<div class="youbtn past">${esc(b.text ?? '')}</div>${pillsHtml(b.pills)}`
        case 'divider':
          return `<div class="era past"><span>${esc(b.text ?? '')}</span></div>`
        case 'outcome':
          return `<div class="outcome past">${esc(b.prose ?? '')}</div>`
        default:
          return `<section class="beat past">
            ${b.leadIn ? `<div class="leadin">${esc(b.leadIn)}</div>` : ''}
            <p class="beat-prose">${esc(b.prose ?? '')}</p>
          </section>`
      }
    })
    .join('')
}

function cardHtml(): string {
  const sceneId = st.company.queue[0]
  if (!sceneId) return '<aside class="scene-card"></aside>'
  const scene = liveScene(sceneId)
  const speaker = scene.speaker ? CONTENT.characters[scene.speaker] : null
  const name = speaker?.name ?? 'THE WORLD'
  const role = speaker?.role ?? ''
  const initial = name === 'THE WORLD' ? '∴' : name[0]
  const artId = scene.art ?? scene.speaker ?? null
  // A name belongs on the card only when the card is that character's face —
  // a scene print stays anonymous even if someone is speaking over it.
  const onPortrait = !scene.art && !!scene.speaker
  const fuse = fuseInfo()
  const fuseLine =
    fuse && fuse.total > 0
      ? `<div class="np-fuse">ANSWER WITHIN ${fuse.remaining} WEEK${fuse.remaining === 1 ? '' : 'S'}</div>`
      : ''
  const cap =
    onPortrait || fuseLine
      ? `<div class="card-cap">${onPortrait ? `<div class="cap-title">${esc(name)}</div>${role ? `<div class="cap-sub">${esc(role)}</div>` : ''}` : ''}${fuseLine}</div>`
      : ''
  return `
  <aside class="scene-card">
    <canvas class="card-canvas"></canvas>
    <div class="portrait"><span class="sigil">${initial}</span>${
      artId ? `<img class="portrait-img" src="${artUrl(artId)}" alt="" onerror="this.remove()">` : ''
    }</div>
    ${cap}
  </aside>`
}

const fmt = makeFmt(CONTENT.characters)

// ---- effect chips — the declared cost/gain of a choice, worn on its sleeve ----

/** Renders explicit contractual terms ONLY (cash, equity, revenue, burn).
 *  Stress, cred, and relationship consequences stay hidden until committed so
 *  players read the room instead of shopping green/red pills. On crisis and
 *  reckoning scenes, chips vanish completely — raw stakes only. */
function fxChips(effects: readonly Effect[], hideAll = false): string {
  if (hideAll) return ''
  const { money, stake, rev, burn } = contractualPreview(effects)
  const chips: string[] = []
  const chip = (good: boolean, label: string): void => {
    chips.push(`<span class="fx ${good ? 'good' : 'bad'}">${label}</span>`)
  }
  if (money) chip(money > 0, `${money > 0 ? '+' : '−'} cash`)
  if (stake) chip(stake < 0, `${stake > 0 ? '−' : '+'} equity`)
  if (rev) chip(rev > 0, `${rev > 0 ? '+' : '−'} revenue`)
  if (burn) chip(burn < 0, `${burn > 0 ? '+' : '−'} burn`)
  return chips.length ? `<span class="fx-row">${chips.join('')}</span>` : ''
}

// The treaty vote has already happened. The player reads its single legal result.
function continueIndex(scene: SceneDef): number {
  if (scene.choices.length === 1) return 0
  return scene.id === 's_vote_count' ? scene.choices.findIndex((c) => choiceLegal(st, c)) : -1
}

function choicesInner(sceneId: string): string {
  const scene = liveScene(sceneId)
  const continuation = continueIndex(scene)
  return decisionWarning(sceneId) + scene.choices
    .map((c, i) => {
      if (continuation >= 0 && continuation !== i) return ''
      const legal = choiceLegal(st, c)
      let req = ''
      let dead = false
      if (!legal) {
        if (spendBlocked(st, c)) {
          req = `<span class="req">needs money the account doesn't have</span>`
        } else if (c.requires) {
          const copy = lockCopy(c.requires, st, fmt.name)
          if (copy.closed.length) {
            // A door your past sealed — visible forever, permanently shut.
            dead = true
            req = `<span class="req closed">door closed — ${esc(copy.closed.join(' · '))}</span>`
          } else {
            req = `<span class="req">needs ${esc(copy.needs.join(' · '))}</span>`
          }
        }
      }
      const kbd = continuation >= 0 ? '<kbd class="kbd">space</kbd>' : ''
      return `<button class="choice${legal ? '' : ' locked'}${dead ? ' dead' : ''}" data-i="${i}"><span class="c-label">${esc(c.label)}</span>${fxChips(c.effects)}${kbd}${req}</button>`
    })
    .join('')
}

// ---- live-scene plumbing -----------------------------------------------------

/** Chat-style reveal queue — prose lands one line at a time, in story order. */
let revealQueue: HTMLElement[] = []
let revealTimer = 0
let pendingEl: HTMLElement | null = null

function finishTyping(): void {
  typing = false
  window.clearTimeout(revealTimer)
  for (const p of revealQueue) {
    p.classList.add('on')
    p.parentElement?.classList.add('on')
  }
  revealQueue = []
  if (pendingEl) pendingEl.style.visibility = 'visible'
}

/** Sentence splitter — zero-width breaks after end punctuation, so no text is
 *  ever lost. Built at runtime so engines without lookbehind fall back to
 *  whole-paragraph reveals instead of crashing the bundle. */
let SENT_BREAK: RegExp | null = null
try {
  SENT_BREAK = new RegExp('(?<=[.!?\\u2026]["\'\\u201d\\u2019)]?\\s)(?<!\\b(?:Mr|Mrs|Ms|Dr|St)\\.\\s)')
} catch {
  SENT_BREAK = null
}

/** Split a block's text into hidden paragraph/line spans, ready to fade in. */
function makeParas(el: HTMLElement, text: string): HTMLElement[] {
  el.textContent = ''
  const lines: HTMLElement[] = []
  for (const t of text.split(/\n{2,}/)) {
    const para = document.createElement('span')
    para.className = 'fadepara'
    for (const line of SENT_BREAK ? t.split(SENT_BREAK) : [t]) {
      const s = document.createElement('span')
      s.className = 'fadeline'
      s.textContent = line
      para.appendChild(s)
      lines.push(s)
    }
    el.appendChild(para)
  }
  return lines
}

/** Replace the left card for the scene being mounted — the face matches the voice.
 *  Decode-before-swap: the old print holds until the new one can paint, so an
 *  empty frame never shows. Superseded swaps are dropped. */
let cardSwapN = 0
function refreshCard(): void {
  if (!document.querySelector('.scene-card')) return
  const holder = document.createElement('div')
  holder.innerHTML = cardHtml()
  const next = holder.querySelector('.scene-card') as HTMLElement
  const img = next?.querySelector('.portrait-img') as HTMLImageElement | null
  // Identical card — same print, same caption — keeps the mounted one, but
  // only once its print has actually painted. A cold image that arrives late
  // must go through the decode-wait swap so it fades in instead of popping.
  const mounted = document.querySelector('.scene-card')
  const mountedImg = mounted?.querySelector('.portrait-img') as HTMLImageElement | null
  const same = !!mounted && !!next && mounted.innerHTML === next.innerHTML
  if (same && (!mountedImg || mountedImg.complete)) return
  const n = ++cardSwapN
  const swap = (): void => {
    if (n !== cardSwapN) return // a newer scene already claimed the card
    const cur = document.querySelector('.scene-card')
    if (!cur || !next) return
    cur.replaceWith(next)
    seatedCard = next
    const canvas = next.querySelector('.card-canvas') as HTMLCanvasElement | null
    if (canvas) startAmbient(canvas)
  }
  // decode() resolves in a microtask when the bitmap is already warm; on
  // failure we swap anyway and the img's onerror reveals the sigil.
  if (img?.decode) img.decode().then(swap, swap)
  else swap()
}

/** Append the next scene skeleton and fade it in line by line.
 *  Headings live in the backend and the map only — in play, the story is one
 *  unbroken stream. */
function mountScene(story: HTMLElement, sceneId: string, preSegs: { el: HTMLElement; text: string }[] = []): void {
  refreshCard()
  // Don't flip the top rail in drama mode — place + date live cleanly on the art slate.
  if (stageMode() !== 'drama') flashPlace(sceneId)
  const scene = liveScene(sceneId)
  sceneSound(sceneId) // the scene's one diegetic action — the pour, the pen, the train
  const tpl = document.createElement('template')
  tpl.innerHTML = `<section class="beat">
    ${scene.leadIn ? `<div class="leadin"></div>` : ''}
    <p class="beat-prose"></p>
  </section><div class="choices" style="visibility:hidden"></div>`
  story.appendChild(tpl.content)

  const beat = story.querySelector('.beat:last-of-type')!
  const segs = [...preSegs]
  const leadEl = beat.querySelector('.leadin') as HTMLElement | null
  if (leadEl && scene.leadIn) segs.push({ el: leadEl, text: scene.leadIn })
  segs.push({ el: beat.querySelector('.beat-prose') as HTMLElement, text: scene.prose })
  pendingEl = story.querySelector('.choices:last-of-type')
  if (pendingEl) pendingEl.innerHTML = choicesInner(sceneId)

  if (continueIndex(scene) >= 0) pendingEl?.classList.add('bridge')
  revealQueue = segs.flatMap((s) => makeParas(s.el, s.text))
  typing = true
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    finishTyping()
    story.scrollTop = story.scrollHeight
    return
  }
  const step = (): void => {
    if (!typing) return
    const p = revealQueue.shift()
    if (!p) {
      finishTyping()
      return
    }
    p.classList.add('on')
    p.parentElement?.classList.add('on')
    story.scrollTop = story.scrollHeight // pin while the stream lands
    // Reading-paced: longer lines hold a beat longer.
    const wait = Math.min(620, 220 + (p.textContent?.length ?? 0) * 4)
    revealTimer = window.setTimeout(revealQueue.length ? step : finishTyping, wait)
  }
  step()
}

let renderedChapter = -1

// ---- the sound stage: music by era, tension by meters, rooms by scene --------

/** Which mood bed plays. Chapter era data — time and drama, never per scene. */
function moodOf(): string {
  for (const era of CONTENT.chapters[st.company.id].eras ?? []) {
    if (evalPred(era.when, st)) return era.mood
  }
  return 'build'
}

/** The danger stem: ticking fades in only when death is actually close —
 *  arrears, six weeks, or a founder about to break. Rare or it's wallpaper. */
function tensionNow(): boolean {
  return st.company.treasury < 0 || runwayWeeks(st.company) < 6 || st.company.stress >= 85
}

function filmMood(id?: string | null): StageState['mood'] {
  return (id && MOODS[id] ? id : 'film') as StageState['mood']
}

/** Reconcile the decks with the moment. Film mode overrides the room. */
function applyStage(film = false): void {
  if (!st) return
  if (film || st.phase !== 'playing') {
    setStage({ mood: 'film', takeKey: 'film', ambience: null, tension: false })
    return
  }
  const sceneId = st.company.queue[0]
  const scene = sceneId ? liveScene(sceneId) : null
  if (scene?.kind === 'cutscene') {
    setStage({
      mood: filmMood(scene.mood),
      takeKey: scene.id,
      ambience: null,
      tension: false,
    })
    return
  }
  setStage({
    mood: (scene?.mood && MOODS[scene.mood] ? scene.mood : moodOf()) as StageState['mood'],
    takeKey: sceneId ?? 'play',
    ambience: null, // in play, rooms are one-shot scene events, not beds
    scene: null,
    accent: null,
    tension: tensionNow(),
  })
}

// The seated card survives full shell rebuilds — the panel never sits blank
// while the next print loads; it keeps the old one until the new one decodes.
let seatedCard: HTMLElement | null = null

// ---- dramatic full-bleed stage ("Wolf Among Us × Citizen Sleeper") -----------
let dramaBeats: StageBeat[] = []
let dramaIndex = 0
let dramaSceneId = ''
let dramaArtCur = ''
let dramaSlateCur = ''
let dramaBgSlot: 0 | 1 = 0
let dramaSwapN = 0
let dramaLocked = false

// ---- High-Stakes systems: 5-notch Tug-of-War Axis, Hold-to-Seal ink stamp, Inflection rooms ----
const HOLD_MS = 1050
let activeHold: { btn: HTMLElement; idx: number; start: number; raf: number; key?: string } | null = null
let suppressClickUntil = 0

let confrontStep = -1 // -1 = regular prose beats; 0..N-1 = active negotiation exchange
let confrontPhase: 'prompt' | 'reply' = 'prompt'
let confrontDoneScene = ''
let confrontReplySpeaker: string | undefined
let confrontReplyText = ''

let axisScore = 0 // -2 .. +2
let axisDelta = 0
let axisNote = ''

function cancelHold(): void {
  if (!activeHold) return
  cancelAnimationFrame(activeHold.raf)
  activeHold.btn.classList.remove('cs-holding')
  const fill = activeHold.btn.querySelector<HTMLElement>('.cs-hold-fill')
  if (fill) fill.style.width = '0%'
  activeHold = null
  holdToneStop(false)
}

function beginHold(btn: HTMLElement, idx: number, key?: string): void {
  if (dramaLocked || overlayOpen() || btn.classList.contains('locked')) return
  if (activeHold?.btn === btn) return
  cancelHold()
  btn.classList.add('cs-holding')
  const fill = btn.querySelector<HTMLElement>('.cs-hold-fill')
  const start = performance.now()
  holdToneStart(HOLD_MS)

  const step = (now: number): void => {
    if (!activeHold || activeHold.btn !== btn || !btn.isConnected || dramaLocked || overlayOpen()) {
      cancelHold()
      return
    }
    const pct = Math.min(1, (now - start) / HOLD_MS)
    if (fill) fill.style.width = `${(pct * 100).toFixed(1)}%`
    if (pct >= 1) {
      activeHold = null
      btn.classList.remove('cs-holding')
      holdToneStop(true)
      suppressClickUntil = performance.now() + 450
      chooseDrama(idx)
      return
    }
    activeHold.raf = requestAnimationFrame(step)
  }
  activeHold = { btn, idx, start, raf: requestAnimationFrame(step), key }
}

function axisBarHtml(scene: SceneDef, score: number, delta: number, note: string, locked: boolean): string {
  const ax = scene.axis ?? { left: 'LOST', right: 'HELD' }
  const zone = score <= -2 ? 'n2' : score === -1 ? 'n1' : score === 0 ? 'z0' : score === 1 ? 'p1' : 'p2'
  const deltaCls = delta < 0 ? 'neg' : delta > 0 ? 'pos' : 'neu'
  const statusLabel = locked
    ? score >= 1
      ? 'STRONG POSITION · HOLD TO SEAL'
      : score <= -1
        ? 'BACK FOOT · HOLD TO SEAL'
        : 'EVEN · HOLD TO SEAL'
    : 'NEGOTIATION · LIVE'
  const notches = [-2, -1, 0, 1, 2]
    .map((n) => {
      const on = n === score
      const litNeg = score < 0 && n < 0 && n >= score
      const litPos = score > 0 && n > 0 && n <= score
      const cls = [
        'cs-axis-notch',
        n === 0 ? 'center' : '',
        on ? 'on' : '',
        litNeg ? 'lit-neg' : '',
        litPos ? 'lit-pos' : '',
      ]
        .filter(Boolean)
        .join(' ')
      const lbl = n > 0 ? `+${n}` : `${n}`
      return `<span class="${cls}" data-n="${n}"><i class="cs-axis-pip"></i><em class="cs-axis-idx">${lbl}</em></span>`
    })
    .join('')

  return `
    <div class="cs-axis-wrap zone-${zone}${locked ? ' locked' : ''}" id="csAxisBar">
      <div class="cs-axis-meta">
        <span class="cs-axis-label"><i class="cs-axis-dot"></i>${esc(statusLabel)}</span>
        ${note ? `<span class="cs-axis-delta ${deltaCls}">${esc(note)}</span>` : ''}
      </div>
      <div class="cs-axis-row">
        <span class="cs-axis-pole left${score <= -1 ? ' hot' : ''}">${esc(ax.left)}</span>
        <div class="cs-axis-notches" role="meter" aria-label="Negotiation leverage" aria-valuemin="-2" aria-valuemax="2" aria-valuenow="${score}">${notches}</div>
        <span class="cs-axis-pole right${score >= 1 ? ' hot' : ''}">${esc(ax.right)}</span>
      </div>
    </div>`
}

function dramaChoicesInner(sceneId: string): string {
  const scene = liveScene(sceneId)

  const continuation = continueIndex(scene)
  if (continuation >= 0) {
    const label = scene.choices[continuation].label
    return `<div class="cs-bridge-bar">
      <button class="cs-continue choice" data-i="${continuation}"><span>${esc(label)}</span><span class="cs-arrow">▸</span><kbd class="kbd">space</kbd></button>
    </div>`
  }

  const isCrisis = scene.stakes === 'crisis'
  const isReckoning = scene.stakes === 'reckoning'
  const isHighStakes = isCrisis || isReckoning
  const hideChips = isHighStakes
  const afterConfront = confrontDoneScene === sceneId

  const visibleEntries: { c: SceneDef['choices'][number]; origIdx: number; legal: boolean; dead: boolean; req: string }[] = []
  scene.choices.forEach((c, i) => {
    const legal = choiceLegal(st, c)
    let req = ''
    let dead = false
    if (!legal) {
      if (spendBlocked(st, c)) {
        req = `<span class="req">needs money the account doesn’t have</span>`
      } else if (c.requires) {
        const copy = lockCopy(c.requires, st, fmt.name)
        if (copy.closed.length) {
          dead = true
          req = `<span class="req closed">door closed — ${esc(copy.closed.join(' · '))}</span>`
        } else {
          req = `<span class="req">needs ${esc(copy.needs.join(' · '))}</span>`
        }
      }
    }
    // After a Negotiation sets the table, hide options closed or bypassed by the negotiation bar.
    if (afterConfront && !legal && (dead || hasNegGate(c.requires))) return
    visibleEntries.push({ c, origIdx: i, legal, dead, req })
  })

  const gridCls = visibleEntries.length === 3 ? 'cs-grid cs-grid-3' : 'cs-grid cs-grid-2'
  const cards = visibleEntries
    .map(({ c, origIdx, legal, dead, req }, visIdx) => {
      const needsHold = isHighStakes && legal
      const holdAttr = needsHold ? ' data-hold="1"' : ''
      const holdUi = needsHold ? '<span class="cs-hold-fill" aria-hidden="true"></span>' : ''
      const earned = legal ? earnedBadge(c.requires, st, fmt.name) : null
      return `<button class="cs-choice choice${legal ? '' : ' locked'}${dead ? ' dead' : ''}${needsHold ? ' cs-reckoning-choice' : ''}${isCrisis && legal ? ' cs-crisis-choice' : ''}${earned ? ' cs-lev-btn' : ''}" data-i="${origIdx}" data-key="${visIdx + 1}"${holdAttr}>
        ${holdUi}
        <span class="cs-num">${visIdx + 1}</span>
        <span class="cs-choice-body">
          ${earned ? `<span class="cs-lev-tag">★ ${esc(earned)}</span>` : ''}
          <span class="c-label">${esc(c.label)}</span>
          ${needsHold ? '<span class="cs-hold-hint">HOLD TO SEAL</span>' : ''}
          ${fxChips(c.effects, hideChips)}
          ${req}
        </span>
      </button>`
    })
    .join('')

  const headHtml =
    afterConfront && scene.axis
      ? axisBarHtml(scene, axisScore, axisDelta, axisNote, true)
      : isHighStakes
        ? `<div class="cs-choice-head reckoning"><span class="cs-prompt-tag reckoning">${isReckoning ? 'POINT OF NO RETURN · HOLD TO SEAL' : 'HIGH STAKES · HOLD TO SEAL'}</span></div>`
        : `<div class="cs-choice-head"><span class="cs-prompt-tag">YOUR CALL</span></div>`

  return `
    ${headHtml}
    ${decisionWarning(sceneId)}
    <div class="${gridCls}">${cards}</div>`
}

function setDramaBackdrop(artId: string | null, isPortrait: boolean): void {
  const bg0 = document.getElementById('csBg0') as HTMLImageElement | null
  const bg1 = document.getElementById('csBg1') as HTMLImageElement | null
  if (!bg0 || !bg1) return
  const src = artId ? artUrl(artId) : ''
  if (!src || src === dramaArtCur) return

  const vis = dramaBgSlot === 0 ? bg0 : bg1
  const hid = dramaBgSlot === 0 ? bg1 : bg0
  const nextSlot: 0 | 1 = dramaBgSlot === 0 ? 1 : 0
  const n = ++dramaSwapN

  hid.classList.remove('cs-pan-a', 'cs-pan-b', 'cs-portrait-frame', 'cs-print-snap')
  if (isPortrait) hid.classList.add('cs-portrait-frame')
  hid.src = src

  const syncCineVideo = (): void => {
    const vid = document.getElementById('csCineVid') as HTMLVideoElement | null
    if (!vid) return
    const vsrc = !window.matchMedia('(prefers-reduced-motion: reduce)').matches ? cineUrl(artId) : null
    if (!vsrc) {
      vid.style.opacity = '0'
      vid.pause()
      vid.removeAttribute('src')
      vid.dataset.cur = ''
      return
    }
    if (vid.dataset.cur === vsrc) {
      vid.style.opacity = '1'
      void vid.play().catch(() => {})
      return
    }
    vid.dataset.cur = vsrc
    vid.style.opacity = '0'
    vid.classList.toggle('cs-portrait-frame', isPortrait)
    vid.src = vsrc
    vid.oncanplay = () => {
      if (vid.dataset.cur !== vsrc || !vid.isConnected) return
      vid.style.opacity = '1'
      void vid.play().catch(() => {})
    }
    vid.onerror = () => {
      vid.style.opacity = '0'
    }
  }

  const commit = (): void => {
    if (n !== dramaSwapN || !hid.isConnected) return
    dramaArtCur = src
    dramaBgSlot = nextSlot
    void hid.offsetWidth
    // Crisp risograph press-registration settle — clean direct crossfade, zero lopsided flash
    hid.classList.add('cs-print-snap')
    hid.style.zIndex = '2'
    vis.style.zIndex = '1'
    hid.style.opacity = '1'
    syncCineVideo()
    window.setTimeout(() => {
      if (n !== dramaSwapN || !vis.isConnected) return
      vis.style.opacity = '0'
    }, 420)
  }

  if (hid.decode) hid.decode().then(commit, () => { hid.style.opacity = '0' })
  else commit()
}

function updateDramaSlate(sceneId: string, beat: StageBeat): void {
  const slate = document.getElementById('csSlate')
  if (!slate) return
  const isOutcome = beat.kind === 'outcome'
  const place = isOutcome ? (beat.place ?? null) : (beat.place ?? placeOf(sceneId))
  // Never spoil the incoming scene's fuse timer while still showing the previous scene's OUTCOME.
  const fuse = isOutcome ? null : fuseInfo()
  const fuseHtml =
    fuse && fuse.total > 0
      ? `<div class="cs-fuse"><span class="cs-fuse-dot"></span>ANSWER WITHIN ${fuse.remaining} WEEK${fuse.remaining === 1 ? '' : 'S'}<span class="cs-fuse-bar"><i style="width:${Math.max(12, Math.round((fuse.remaining / fuse.total) * 100))}%"></i></span></div>`
      : ''
  // Art corner stays pure location + active fuse; time lives in the Ledger Date box.
  const placeHtml = place ? `<div class="cs-place-pill">${esc(place)}</div>` : ''
  const nextKey = `${place ?? ''}|${fuse?.remaining ?? ''}`
  slate.innerHTML = `${placeHtml}${fuseHtml}`
  if (dramaSlateCur && nextKey !== dramaSlateCur) {
    slate.classList.remove('cut-in')
    void slate.offsetWidth
    slate.classList.add('cut-in')
  }
  dramaSlateCur = nextKey
}

function showDrawer(panel: HTMLElement): void {
  const rail = document.querySelector('.rail')
  if (rail) panel.style.setProperty('--rail-bottom', `${Math.round(rail.getBoundingClientRect().bottom + 8)}px`)
  panel.hidden = false
  panel.scrollTop = 0
}

function openCastPanel(focusId?: string): void {
  const panel = document.getElementById('coPanel')
  if (!panel) return
  toggleLog(false)
  const wasCast = !panel.hidden && panel.classList.contains('cast-mode')
  if (wasCast && !focusId) {
    panel.hidden = true
    return
  }
  panel.classList.add('cast-mode')
  panel.innerHTML = castPanelHtml()
  showDrawer(panel)
  if (focusId) {
    const row = panel.querySelector<HTMLElement>(`[data-cast-id="${CSS.escape(focusId)}"]`)
    if (row) {
      row.classList.add('focus')
      row.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
    }
  }
}

function toggleLog(force?: boolean): void {
  const panel = document.getElementById('csLog')
  if (!panel) return
  const nextOpen = force !== undefined ? force : panel.hidden
  panel.hidden = !nextOpen
  if (nextOpen) {
    document.getElementById('coPanel')?.setAttribute('hidden', '')
    panel.innerHTML = `
      <div class="cs-panel-head">
        <span>THE BIOGRAPHY · ${esc(chapterTitle(st.company.id))}, INC.</span>
        <button class="cs-close" id="csLogClose" title="Close (Esc)">✕</button>
      </div>
      <div class="cs-log-body" id="csLogBody">${transcriptHtml() || '<div class="cs-log-empty">Your record opens here. Every choice stays permanent.</div>'}</div>`
    const body = document.getElementById('csLogBody')
    if (body) body.scrollTop = body.scrollHeight
  }
}

function pushDramaToasts(toasts: MemoryToast[], pills: { t: string; bad?: boolean }[]): void {
  const box = document.getElementById('csToasts')
  if (!box) return
  if (!toasts.length && !pills.length) return

  const wrap = document.createElement('div')
  wrap.className = 'cs-toast-group'

  for (const t of toasts) {
    const el = document.createElement('div')
    el.className = `cs-toast cs-toast-${t.tone}`
    const face = t.who ? castFaceHtml(t.who, 'cast-face sm') : `<span class="cs-toast-dot">◆</span>`
    el.innerHTML = `${face}<span class="cs-toast-text">${esc(t.headline)}</span>`
    wrap.appendChild(el)
  }

  if (pills.length) {
    const strip = document.createElement('div')
    strip.className = 'cs-toast-pills'
    strip.innerHTML = pills
      .map((p) => `<span class="cs-tpill${p.bad ? ' bad' : ''}">${esc(p.t)}</span>`)
      .join('')
    wrap.appendChild(strip)
  }

  box.prepend(wrap)
  // Keep stack clean: max 2 active groups
  while (box.children.length > 2) box.lastElementChild?.remove()

  window.setTimeout(() => {
    wrap.classList.add('out')
    window.setTimeout(() => wrap.remove(), 500)
  }, 4600)
}

const ADVANCE_HINT_KEY = 'fate.advanceHintSeen'
let advanceHintSeen = (() => {
  try {
    return localStorage.getItem(ADVANCE_HINT_KEY) === '1'
  } catch {
    return false
  }
})()
function markAdvanceHintSeen(): void {
  if (advanceHintSeen) return
  advanceHintSeen = true
  try {
    localStorage.setItem(ADVANCE_HINT_KEY, '1')
  } catch {}
  document.getElementById('csAdvanceHint')?.classList.add('out')
}

function applyStakesShell(scene: SceneDef | null): void {
  const shell = document.querySelector('.drama-shell')
  if (!shell) return
  shell.classList.toggle('stakes-crisis', scene?.stakes === 'crisis')
  shell.classList.toggle('stakes-reckoning', scene?.stakes === 'reckoning')
}

function showConfrontationBeat(step: number, phase: 'prompt' | 'reply' = 'prompt'): void {
  cancelHold()
  const scene = liveScene(dramaSceneId)
  const list = scene.confrontation ?? []
  const beat: ConfrontationBeat | undefined = list[step]
  if (!beat) {
    finishConfrontation()
    return
  }
  confrontStep = step
  confrontPhase = phase

  const wrap = document.getElementById('csBeatWrap')
  const controls = document.getElementById('csControls')
  const choicesEl = document.getElementById('csChoices')
  const deck = document.getElementById('csDeck')
  if (!wrap || !controls || !choicesEl || !deck) return

  const activeSpeakerId = phase === 'reply' ? (confrontReplySpeaker ?? beat.speaker ?? scene.speaker) : (beat.speaker ?? scene.speaker)
  const speaker = activeSpeakerId ? CONTENT.characters[activeSpeakerId] ?? null : null
  const artId = phase === 'reply'
    ? (activeSpeakerId ?? beat.art ?? scene.art ?? null)
    : (beat.art ?? activeSpeakerId ?? scene.art ?? null)
  const isPortrait = !!(activeSpeakerId && artId === activeSpeakerId)

  setDramaBackdrop(artId, isPortrait)
  const slate = document.getElementById('csSlate')
  if (slate) {
    const placeLabel = beat.place ?? placeOf(dramaSceneId) ?? scene.title
    slate.innerHTML = `<div class="cs-place-pill crisis-pill">${esc(placeLabel)}</div><div class="cs-fuse live-tag"><span class="cs-fuse-dot"></span>NEGOTIATION · ${step + 1}/${list.length}</div>`
  }
  dramaAtmoMode = atmoModeFor(scene.ambience, isPortrait)

  const speakerBadge =
    speaker && activeSpeakerId
      ? `<div class="cs-speaker-row">
          ${castFaceHtml(activeSpeakerId, 'cast-face cs-speaker-face')}
          <div class="cs-speaker-meta">
            <span class="cs-speaker-name">${esc(speaker.name)}</span>
            ${standingChip(activeSpeakerId)}
            ${speaker.role ? `<span class="cs-speaker-role">${esc(speaker.role)}</span>` : ''}
          </div>
        </div>`
      : `<div class="cs-beat-tag crisis-tag">NEGOTIATION · ${step + 1} / ${list.length}</div>`

  const bodyText = phase === 'reply' ? confrontReplyText : beat.prose
  wrap.innerHTML = `
    <div class="cs-card cs-kind-dialogue cs-is-dialogue cs-is-crisis cs-is-confrontation">
      <div class="cs-landmark crisis"><span>${esc(scene.title)} · NEGOTIATION</span></div>
      ${speakerBadge}
      <p class="cs-text">${formatBeatHtml(bodyText, esc)}</p>
    </div>`

  const pips = list
    .map(
      (_, i) =>
        `<span class="cs-pip${i === step ? ' on' : i < step ? ' done' : ''}" aria-hidden="true"></span>`,
    )
    .join('')

  if (phase === 'prompt') {
    if (step !== negotiationStep(st, scene)) return
    const openingMods = (scene.axis?.startMods ?? [])
      .filter((m) => step === 0 && evalPred(m.when, st))
      .map((m) => `${m.delta > 0 ? '+' : ''}${m.delta} ${m.reason}`)
    const pull = beat.pull ?? -1
    axisScore = negotiationBeforeAnswer(st, scene)
    axisDelta = pull
    const spkShort = (speaker?.name ?? 'THE ROOM').split(' ')[0].toUpperCase()
    const pullTag = pull < 0 ? `${pull} ${spkShort} PRESSES` : pull > 0 ? `+${pull} OPENING` : 'HOLDING LINE'
    axisNote = [...openingMods, pullTag].join(' · ')
    if (pull < 0) crisisPulse(axisScore <= -2)

    const available = visiblePrompts(CONTENT, st).map((origIdx) => ({ p: beat.prompts[origIdx], origIdx }))

    const gridCls = available.length === 3 ? 'cs-grid cs-grid-3' : 'cs-grid cs-grid-2'
    const buttons = available
      .map(
        ({ p, origIdx }, visIdx) => `<button class="cs-choice cs-confront-btn cs-crisis-choice${p.leverageTag ? ' cs-lev-btn' : ''}" data-ci="${origIdx}" data-key="${visIdx + 1}">
          <span class="cs-num">${visIdx + 1}</span>
          <span class="cs-choice-body">
            ${p.leverageTag ? `<span class="cs-lev-tag">★ ${esc(p.leverageTag)}</span>` : ''}
            <span class="c-label">${esc(p.label)}</span>
          </span>
        </button>`,
      )
      .join('')
    choicesEl.innerHTML = `
      ${axisBarHtml(scene, axisScore, axisDelta, axisNote, false)}
      <div class="${gridCls}">${buttons}</div>`
    choicesEl.hidden = false
    deck.classList.add('deciding')
    controls.innerHTML = `
      <div class="cs-bar">
        <span class="cs-nav-spacer"></span>
        <div class="cs-pips">${pips}</div>
        <span class="cs-choose-cue">1–${available.length} TO ANSWER</span>
      </div>`
    const stageEl = document.getElementById('csStage')
    if (stageEl) stageEl.classList.remove('can-advance')
  } else {
    choicesEl.innerHTML = axisBarHtml(scene, axisScore, axisDelta, axisNote, false)
    choicesEl.hidden = false
    deck.classList.add('deciding')
    controls.innerHTML = `
      <div class="cs-bar">
        <span class="cs-nav-spacer"></span>
        <div class="cs-pips">${pips}</div>
        <button class="cs-next-btn" id="csConfrontNext">${step + 1 < list.length ? 'NEXT EXCHANGE' : 'MOVE TO THE TABLE'} <span>▸</span><kbd class="kbd">space</kbd></button>
      </div>`
    const stageEl = document.getElementById('csStage')
    if (stageEl) stageEl.classList.add('can-advance')
  }
  revealBeat(deck)
}

function pickConfrontationPrompt(promptIndex: number): void {
  if (dramaLocked || confrontStep < 0 || confrontPhase !== 'prompt' || st.phase !== 'playing') return
  const scene = liveScene(dramaSceneId)
  const beat = scene.confrontation?.[confrontStep]
  if (!beat) return
  const p = beat.prompts[promptIndex]
  if (!p) return
  if (negotiationStep(st, scene) !== confrontStep || !visiblePrompts(CONTENT, st).includes(promptIndex)) return

  // Apply deterministic Negotiation step in the engine — the engine owns both the 5-notch bar and effects.
  const swing = p.swing ?? 1
  const pills = effectPills(p.effects ?? [])
  st = reduce(CONTENT, st, { t: 'confront', step: confrontStep, prompt: promptIndex })
  const fxToasts = buildMemoryToasts(p.effects ?? [], CONTENT.characters, chapterTitle(st.company.id), st)
  axisScore = Number(st.company.flags[`neg_${scene.id}`])
  axisDelta = swing
  if (p.leverageTag && swing > 0) {
    axisNote = `+${swing} ${p.leverageTag}`
  } else if (swing >= 2) {
    axisNote = `+${swing} STRONG PUSH`
  } else if (swing === 1) {
    axisNote = '+1 HELD GROUND'
  } else if (swing < 0) {
    axisNote = `${swing} LOST GROUND`
  } else {
    axisNote = 'EVEN GROUND'
  }
  if (swing < 0) crisisPulse(axisScore <= -2)

  refreshRail()
  const shell = document.querySelector('.drama-shell')
  if (shell) shell.classList.toggle('tension-hot', tensionNow())
  confrontReplySpeaker = p.replySpeaker ?? beat.speaker ?? scene.speaker
  confrontReplyText = p.reply
  if (confrontStep === 0) {
    transcript.push({ kind: 'scene', title: scene.title, leadIn: scene.leadIn, prose: scene.prose })
  }
  transcript.push(
    { kind: 'scene', speakerName: beat.speaker ? CONTENT.characters[beat.speaker]?.name : 'THE ROOM', prose: beat.prose },
    { kind: 'you', text: p.label, pills },
    { kind: 'outcome', prose: p.reply },
  )
  persist()

  const toasts: MemoryToast[] = []
  if (p.flash) {
    toasts.push({ who: confrontReplySpeaker, headline: p.flash, tone: p.flashTone ?? 'warn' })
  }
  if (!toasts.length && fxToasts.length) toasts.push(...fxToasts)
  if (toasts.length || pills.length) pushDramaToasts(toasts, pills)

  showConfrontationBeat(confrontStep, 'reply')
}

function finishConfrontation(): void {
  confrontStep = -1
  confrontDoneScene = dramaSceneId
  const fresh = liveScene(dramaSceneId)
  const initial = getScene(CONTENT, st.company.id, dramaSceneId)
  const speaker = fresh.speaker ? CONTENT.characters[fresh.speaker] : null
  const beats = buildSceneBeats({ ...fresh, leadIn: undefined }, speaker, placeOf(dramaSceneId))
  // Show the entire updated offer. Only repeat the last beat if the terms didn't change.
  dramaBeats = fresh.prose === initial.prose ? beats.slice(-1) : beats
  showDramaBeat(0)
}

function advanceConfrontation(): void {
  if (confrontStep < 0 || confrontPhase !== 'reply') return
  const scene = liveScene(dramaSceneId)
  const list = scene.confrontation ?? []
  if (confrontStep + 1 < list.length) {
    showConfrontationBeat(confrontStep + 1, 'prompt')
  } else {
    finishConfrontation()
  }
}

// After scrolling down to a choice, read the next beat from its first line.
function revealBeat(deck: HTMLElement): void {
  if (deck.parentElement) deck.parentElement.scrollTop = 0
  const bounds = deck.getBoundingClientRect()
  const footer = document.getElementById('csControls')
  // On a phone the whole page scrolls. Keep the question and its answers together.
  if (bounds.top < 0 || (footer && deck.classList.contains('deciding') &&
      matchMedia('(max-width: 780px)').matches && bounds.bottom > footer.getBoundingClientRect().top)) {
    deck.scrollIntoView({ block: 'start' })
  }
}

function showDramaBeat(index: number): void {
  if (!dramaBeats.length) return
  cancelHold()
  confrontStep = -1
  dramaIndex = Math.max(0, Math.min(index, dramaBeats.length - 1))
  const beat = dramaBeats[dramaIndex]
  const isLast = dramaIndex === dramaBeats.length - 1
  const scene = liveScene(dramaSceneId)
  applyStakesShell(scene)

  setDramaBackdrop(beat.artId, beat.isPortrait)
  updateDramaSlate(dramaSceneId, beat)
  if (beat.kind !== 'outcome') {
    dramaAtmoMode = atmoModeFor(scene.ambience, beat.isPortrait)
  }

  const wrap = document.getElementById('csBeatWrap')
  const controls = document.getElementById('csControls')
  const choicesEl = document.getElementById('csChoices')
  const deck = document.getElementById('csDeck')
  if (!wrap || !controls || !choicesEl || !deck) return

  const isCrisis =
    scene.stakes === 'crisis' ||
    scene.id.endsWith('_insolvency') ||
    scene.id.endsWith('_burnout') ||
    scene.id === 'h_permit_wall' ||
    scene.id === 't_coup_vote' ||
    scene.id === 's_treaty_vote'
  const isReckoning = scene.stakes === 'reckoning'
  const isHighStakes = scene.stakes === 'crisis' || scene.stakes === 'reckoning'
  const hasPendingConfrontation = !!(scene.confrontation?.length && confrontDoneScene !== dramaSceneId)
  const showTitle =
    beat.kind !== 'outcome' &&
    (scene.landmark || isCrisis || isReckoning) &&
    (dramaIndex === 0 || (dramaIndex === 1 && dramaBeats[0]?.kind === 'outcome'))
  const stakesBadge =
    scene.confrontation?.length
      ? ' · NEGOTIATION'
      : scene.stakes === 'reckoning'
        ? ' · POINT OF NO RETURN'
        : scene.stakes === 'crisis'
          ? ' · HIGH STAKES'
          : ''
  const landmarkHead = showTitle
    ? `<div class="cs-landmark${isCrisis ? ' crisis' : ''}${isReckoning ? ' reckoning' : ''}"><span>${esc(scene.title)}${stakesBadge}</span></div>`
    : ''

  const isDialogue = beat.kind === 'dialogue'
  const speakerMet = !!beat.speakerId && !!st.world.rels[beat.speakerId]?.met
  const speakerBadge =
    isDialogue && beat.speakerId && beat.speakerName
      ? `<div class="cs-speaker-row${speakerMet ? ' clickable' : ''}"${speakerMet ? ` data-open-cast="${esc(beat.speakerId)}" title="Open ${esc(beat.speakerName)} in Cast"` : ''}>
          ${castFaceHtml(beat.speakerId, 'cast-face cs-speaker-face')}
          <div class="cs-speaker-meta">
            <span class="cs-speaker-name">${esc(beat.speakerName)}</span>
            ${standingChip(beat.speakerId)}
            ${beat.speakerRole ? `<span class="cs-speaker-role">${esc(beat.speakerRole)}</span>` : ''}
          </div>
        </div>`
      : beat.kind === 'outcome'
        ? `<div class="cs-beat-tag outcome-tag">OUTCOME</div>`
        : beat.kind === 'leadin' && !showTitle
          ? `<div class="cs-beat-tag">${esc(calendarFor(st.epoch).monthYear)}${beat.place ? ` · ${esc(beat.place)}` : ''}</div>`
          : ''

  // On the final decision beat, clicking a met speaker's portrait opens their Cast dossier.
  const artFrame = document.querySelector<HTMLElement>('.cs-art-frame')
  if (artFrame) {
    if (isLast && !hasPendingConfrontation && beat.isPortrait && beat.speakerId && speakerMet) {
      artFrame.dataset.openCast = beat.speakerId
      artFrame.title = `Open ${beat.speakerName ?? 'dossier'} in Cast`
    } else {
      delete artFrame.dataset.openCast
      artFrame.removeAttribute('title')
    }
  }

  wrap.innerHTML = `
    <div class="cs-card cs-kind-${beat.kind}${isDialogue ? ' cs-is-dialogue' : ''}${isCrisis && beat.kind !== 'outcome' ? ' cs-is-crisis' : ''}${isReckoning && beat.kind !== 'outcome' ? ' cs-is-reckoning' : ''}">
      ${landmarkHead}
      ${speakerBadge}
      <p class="cs-text">${formatBeatHtml(beat.text, esc)}</p>
    </div>`

  // Progress pips + back/next controls
  const pips = dramaBeats
    .map(
      (_, i) =>
        `<button class="cs-pip${i === dramaIndex ? ' on' : i < dramaIndex ? ' done' : ''}" data-beat="${i}" aria-label="Beat ${i + 1}"></button>`,
    )
    .join('')

  const backBtn =
    dramaIndex > 0 ? `<button class="cs-nav-btn" id="csPrev" title="Previous beat (←)">◂</button>` : `<span class="cs-nav-spacer"></span>`
  const continuation = continueIndex(scene)
  const simpleContinue = continuation >= 0 && scene.choices[continuation].label === 'Continue'

  if (isLast && !hasPendingConfrontation && !simpleContinue) {
    choicesEl.innerHTML = dramaChoicesInner(dramaSceneId)
    choicesEl.hidden = false
    deck.classList.add('deciding')
  } else {
    choicesEl.hidden = true
    choicesEl.innerHTML = ''
    deck.classList.remove('deciding')
  }

  const visibleChoiceCount = choicesEl.querySelectorAll('.choice').length
  const nextBtn = !isLast
    ? `<button class="cs-next-btn" id="csNext">NEXT <span>▸</span><kbd class="kbd">space</kbd></button>`
    : hasPendingConfrontation
      ? `<button class="cs-next-btn crisis-enter" id="csEnterConfront">ENTER NEGOTIATION <span>▸</span><kbd class="kbd">space</kbd></button>`
      : simpleContinue
        ? `<button class="cs-next-btn" id="csContinue" data-i="${continuation}">CONTINUE <span>▸</span><kbd class="kbd">space</kbd></button>`
        : continuation >= 0
          ? `<span class="cs-choose-cue">CLICK ANYWHERE · SPACE</span>`
          : isHighStakes
            ? `<span class="cs-choose-cue reckoning-cue">HOLD 1–${visibleChoiceCount} TO SEAL</span>`
            : `<span class="cs-choose-cue">1–${visibleChoiceCount} TO CHOOSE</span>`
  const advanceHint =
    !isLast && !advanceHintSeen
      ? `<div class="cs-advance-hint" id="csAdvanceHint">CLICK ANYWHERE TO ADVANCE · OR PRESS SPACE</div>`
      : ''

  controls.innerHTML = `
    <div class="cs-bar">
      ${backBtn}
      <div class="cs-pips">${pips}</div>
      ${nextBtn}
    </div>
    ${advanceHint}`

  const stageEl = document.getElementById('csStage')
  if (stageEl) {
    const canAdvance = !isLast || hasPendingConfrontation || continuation >= 0
    stageEl.classList.toggle('can-advance', canAdvance)
  }
  revealBeat(deck)
}

function mountDramaScene(sceneId: string, carry?: TransitionCarry | null): void {
  cancelHold()
  confrontStep = -1
  confrontPhase = 'prompt'
  confrontDoneScene = ''
  axisScore = 0
  axisDelta = 0
  axisNote = ''
  dramaSceneId = sceneId
  dramaLocked = false
  if (stageMode() !== 'drama') flashPlace(sceneId)
  sceneSound(sceneId)

  const scene = liveScene(sceneId)
  if (scene.stakes === 'crisis' || scene.stakes === 'reckoning') {
    crisisDrop()
  }
  const speaker = scene.speaker ? CONTENT.characters[scene.speaker] ?? null : null
  const place = placeOf(sceneId)

  dramaBeats = buildSceneBeats(scene, speaker, place, carry)
  const answered = negotiationStep(st, scene)
  if (answered) {
    // Show the last committed reply without charging its effects a second time.
    axisScore = Number(st.company.flags[`neg_${scene.id}`])
    const beat = scene.confrontation?.[answered - 1]
    const chosen = st.company.negotiation?.prompts[answered - 1]
    if (!beat || chosen === undefined) {
      finishConfrontation() // older saves stored only the final bar
      return
    }
    const p = beat.prompts[chosen]
    confrontReplySpeaker = p.replySpeaker ?? beat.speaker ?? scene.speaker
    confrontReplyText = p.reply
    applyStakesShell(scene)
    showConfrontationBeat(answered - 1, 'reply')
    return
  }
  showDramaBeat(0)

  // Warm the next possible scene art subtly in background
  for (const c of scene.choices) {
    if (!c.goto) continue
    const nxt = CONTENT.chapters[st.company.id].scenes.find((s) => s.id === c.goto)
    const art = nxt?.art ?? nxt?.speaker
    if (art && !ART_CACHE.has(art)) {
      const img = new Image()
      img.src = artUrl(art)
      img.decode?.().catch(() => {})
      ART_CACHE.set(art, img)
    }
  }
}

function renderDramaPlaying(carry?: TransitionCarry): void {
  const sceneId = st.company.queue[0]
  dramaArtCur = ''
  dramaSlateCur = ''
  dramaBgSlot = 0
  prevMeters = snapMeters()
  app.innerHTML = `
    <div class="shell drama-shell${tensionNow() ? ' tension-hot' : ''}">
      <div class="inc-panel" id="coPanel" hidden></div>
      <main class="cs-split" id="csStage">
        <aside class="cs-art-pane">
          <div class="cs-art-frame">
            <img class="cs-bg" id="csBg0" alt="" style="opacity:0">
            <img class="cs-bg" id="csBg1" alt="" style="opacity:0">
            <video class="cs-cine-vid" id="csCineVid" autoplay loop muted playsinline style="opacity:0"></video>
            <canvas class="cs-atmo"></canvas>
            <div class="cs-art-veil"></div>
            <div class="cs-stress-edge"></div>
            <div class="cs-slate" id="csSlate"></div>
            <div class="cs-toasts" id="csToasts"></div>
          </div>
        </aside>
        <section class="cs-play-pane">
          ${railHtml()}
          ${simHudHtml(st, CONTENT.characters, esc)}
          <div class="cs-play-body">
            <div class="cs-deck" id="csDeck">
              <div class="cs-beat-wrap" id="csBeatWrap"></div>
              <div class="cs-choices" id="csChoices" hidden></div>
            </div>
            <aside class="cs-log" id="csLog" hidden></aside>
          </div>
          <div class="cs-controls" id="csControls"></div>
        </section>
      </main>
    </div>`

  const canvas = app.querySelector('.cs-atmo') as HTMLCanvasElement | null
  if (canvas) startAmbient(canvas)

  renderedChapter = st.chapter
  applyStage()
  mountDramaScene(sceneId, carry)
  if (pendingClockRoll) {
    const roll = pendingClockRoll
    pendingClockRoll = null
    // Let the stage settle for a beat so the player watches the date flip across the skipped months!
    window.setTimeout(() => animateStationClock(roll.from, roll.to), 220)
  }
}

function chooseDrama(index: number): void {
  if (st.phase !== 'playing' || dramaLocked) return
  cancelHold()
  dramaLocked = true
  const sceneId = st.company.queue[0]
  const beforeEpoch = st.epoch
  const scene = liveScene(sceneId)
  const choice = scene.choices[index]
  if (sceneId !== dramaSceneId || !choice || !choiceLegal(st, choice) ||
      (scene.confrontation?.length && confrontDoneScene !== sceneId)) {
    dramaLocked = false
    return
  }
  if (choice.foley) foley(choice.foley as Parameters<typeof foley>[0])

  const prevArtId = scene.art ?? scene.speaker ?? null
  const prevIsPortrait = !scene.art && !!scene.speaker
  const prevPlace = placeOf(sceneId)
  const negotiated = !!scene.confrontation?.length && !!st.company.negotiation
  const pills = effectPills(choice.effects)

  st = reduce(CONTENT, st, { t: 'choose', index })
  const toasts = buildMemoryToasts(choice.effects, CONTENT.characters, chapterTitle(st.company.id), st)

  refreshRail()
  const shell = document.querySelector('.drama-shell')
  if (shell) shell.classList.toggle('tension-hot', tensionNow())
  applyStage()
  pushDramaToasts(toasts, pills)

  if (!negotiated || scene.prose !== getScene(CONTENT, st.company.id, sceneId).prose) {
    transcript.push({
      kind: 'scene',
      title: scene.title,
      speakerName: scene.speaker ? CONTENT.characters[scene.speaker]?.name : 'THE WORLD',
      prose: scene.prose,
      leadIn: negotiated ? undefined : scene.leadIn,
    })
  }
  transcript.push({ kind: 'you', text: choice.label, pills })
  if (choice.result) transcript.push({ kind: 'outcome', prose: choice.result })

  let weekStamp: string | undefined
  let weekFiller: string | undefined
  if (st.epoch > beforeEpoch) {
    weekFiller = weekFillerText(st.epoch - beforeEpoch)
    const bank = st.company.treasury < 0 ? `OVERDRAWN ${fmtMoney(st.company.treasury)}` : `BANK ${fmtMoney(st.company.treasury)}`
    weekStamp = `${clockLabel()} · ${bank}`
    transcript.push({ kind: 'week', text: clockLabel(), filler: weekFiller, bank })
  }

  persist()

  const carry: TransitionCarry = {
    outcome: choice.result,
    prevArtId,
    prevIsPortrait,
    prevSpeakerId: scene.speaker,
    prevPlace,
    weekStamp,
    weekFiller,
  }
  const advance = (): void => {
    dramaLocked = false
    if (st.phase === 'epilogue') {
      renderEpilogue(carry)
      return
    }
    const nextId = st.company.queue[0]
    if (stageMode() === 'classic' || liveScene(nextId).kind === 'cutscene') renderPlaying(carry)
    else mountDramaScene(nextId, carry)
  }

  // The action is saved before the stamp animation starts.
  const isRealChoice = scene.kind !== 'bridge' && scene.choices.length > 1
  const btn = document.querySelector<HTMLElement>(`#csChoices .cs-choice[data-i="${index}"]`)
  if (isRealChoice && btn && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('#csChoices .cs-choice').forEach((el) => {
      if (el === btn) el.classList.add('cs-stamped')
      else el.classList.add('cs-faded')
    })
    window.setTimeout(advance, 210)
  } else {
    advance()
  }
}

function outgoingResult(carry?: TransitionCarry) {
  return carry?.outcome ? [{ prose: carry.outcome, art: carry.prevArtId ?? undefined }] : []
}

// Both readers follow the actual queue. Resolve each subsequent panel against the state
// after the preceding film, and stop if the engine interrupts the chain.
function showCutscene(scene: SceneDef, carry?: TransitionCarry): void {
  app.innerHTML = ''
  stinger('cut', `cut:${scene.id}`)
  const frames = [...outgoingResult(carry)]
  const records: BeatRec[] = []
  let after = st
  for (;;) {
    const panels = scene.screens?.length ? scene.screens : [scene]
    frames.push(...panels.map((p) => ({
      prose: p.prose,
      art: p.art,
      bg: 'bg' in p ? p.bg ?? scene.ambience : scene.ambience,
      score: scene.mood,
    })))
    if (scene.marker) records.push({ kind: 'divider', text: scene.marker })
    records.push({ kind: 'scene', title: scene.title, prose: scene.prose })
    after = reduce(CONTENT, after, { t: 'choose', index: 0 })
    if (after.phase !== 'playing' || after.company.queue[0] !== scene.choices[0].goto) break
    const next = getScene(CONTENT, after.company.id, after.company.queue[0])
    if (next.kind !== 'cutscene') break
    scene = resolveScene(next, after)
  }
  showScreens(frames, () => {
    if (after.epoch > st.epoch) pendingClockRoll = { from: st.epoch, to: after.epoch }
    st = after
    transcript.push(...records)
    persist()
    render()
  }, 'Continue →')
}

function renderPlaying(carry?: TransitionCarry): void {
  cancelHold()
  finishTyping()
  const sceneId = st.company.queue[0]
  const scene = liveScene(sceneId)
  if (scene.kind === 'cutscene') {
    showCutscene(scene, carry)
    return
  }
  if (stageMode() === 'drama') {
    renderDramaPlaying(carry)
    return
  }
  if (carry?.outcome) {
    // Back to the classic reader after a negotiation.
    showScreens(outgoingResult(carry), () => renderPlaying(), 'Continue →')
    return
  }
  app.innerHTML = `
    <div class="shell">
      ${railHtml()}
      <div class="inc-panel" id="coPanel" hidden></div>
      <main class="stage">
        ${cardHtml()}
        <section class="story" id="story">${transcriptHtml()}</section>
      </main>
    </div>`
  if (seatedCard?.isConnected) {
    // re-seat the old print over the fresh shell's unloaded one
    app.querySelector('.scene-card')?.replaceWith(seatedCard)
  }
  const story = document.getElementById('story')!
  const canvas = app.querySelector('.card-canvas') as HTMLCanvasElement
  if (canvas) startAmbient(canvas)

  const chapterChanged = st.chapter !== renderedChapter
  renderedChapter = st.chapter

  applyStage()
  mountScene(story, sceneId)
  // Jump, never sweep — returning from a takeover should land on the newest
  // beat instantly instead of scrolling the whole memoir past the reader.
  story.style.scrollBehavior = 'auto'
  story.scrollTop = chapterChanged && !st.company.seen.length ? 0 : story.scrollHeight
  story.style.scrollBehavior = ''
}

/** Sequential full-screen beats (interludes, prologues) — a film sequence.
 *  Each print gets a breath alone, then the prose plays as timed subtitles
 *  over a feathered lower vignette: one thought on screen at a time — fade
 *  in, hold at reading pace, fade out. Nothing accumulates, nothing grows.
 *  The reader can skip the film or advance one passage at a time. */
function showScreens(
  beats: { kicker?: string; title?: string; prose: string; art?: string; bg?: string; score?: string }[],
  onDone?: () => void,
  cta = 'Begin \u2192',
  dateline?: string,
): void {
  // One "thought" per screen: sentences grouped to a subtitle-sized breath.
  type Unit = { art?: string; bg?: string; text: string; head: boolean; score?: string }
  const units: Unit[] = []
  for (const b of beats) {
    let head = true
    for (const para of b.prose.split(/\n{2,}/)) {
      if (!para.trim()) continue
      let buf = ''
      for (const s of SENT_BREAK ? para.split(SENT_BREAK) : [para]) {
        if (buf && (buf + s).length > 170) {
          units.push({ art: b.art, bg: b.bg, text: buf.trim(), head, score: b.score })
          head = false
          buf = ''
        }
        buf += s
      }
      if (buf.trim()) {
        units.push({ art: b.art, bg: b.bg, text: buf.trim(), head, score: b.score })
        head = false
      }
    }
  }
  document.querySelector('.takeover')?.remove()
  if (!units.length) {
    onDone?.()
    return
  }
  const opening = filmMood(beats[0]?.score)
  setStage({ mood: opening, takeKey: opening, ambience: null, tension: false }) // films own the air
  const cardMarkup = dateline
    ? `<div class="cine-card">${dateline
        .split('\n')
        .map((l, i) => `<div class="${i === 0 ? 'cc-top' : 'cc-main'}">${esc(l)}</div>`)
        .join('')}</div>`
    : ''
  takeover(
    `
    <img class="cine-bg" alt="" style="opacity: 0"><img class="cine-bg" alt="" style="opacity: 0">
    <video class="cine-vid" autoplay loop muted playsinline style="opacity: 0"></video>
    <div class="cine-veil"></div>
    <button class="cine-skip" id="scrSkip" title="Skip cutscene (Esc)">SKIP <kbd class="kbd">esc</kbd></button>
    ${cardMarkup}
    <p class="cine-sub"></p>
    <div class="cine-cue" hidden><span class="cue-hint">CLICK ANYWHERE</span><span class="cue-glyph">▸</span><kbd class="kbd cue-kbd">space</kbd></div>
    <div class="cine-end" hidden><button class="cta" id="scrGo">${esc(cta)} <kbd class="kbd">space</kbd></button></div>`,
    'cine',
  )
  const tk = document.querySelector('.takeover') as HTMLElement
  const bgs = [...tk.querySelectorAll('.cine-bg')] as [HTMLImageElement, HTMLImageElement]
  const cineVid = tk.querySelector('.cine-vid') as HTMLVideoElement | null
  const sub = tk.querySelector('.cine-sub') as HTMLElement
  const cue = tk.querySelector('.cine-cue') as HTMLElement
  const end = tk.querySelector('.cine-end') as HTMLElement
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  for (const layer of bgs) {
    layer.addEventListener('error', () => {
      layer.style.opacity = '0' // a failed print never paints — words carry it
    })
  }

  let timer = 0
  let curArt = ''
  let cur = 0
  let armed = false // clicks only count once the thought has fully landed
  const wait = (ms: number, fn: () => void): void => {
    timer = window.setTimeout(() => {
      if (tk.isConnected) fn()
    }, ms)
  }
  // Two stacked prints. The new one loads beneath the seated frame and only
  // then does the seated frame lift — the screen never dips to ink between
  // beats, and a slow decode just holds the old print longer.
  let vis: HTMLImageElement = bgs[0]
  let hid: HTMLImageElement = bgs[1]
  let driftToggle = 0
  const setArt = (id?: string): void => {
    const src = id ? artUrl(id) : ''
    if (!src || src === curArt || !vis.isConnected) return
    curArt = src
    hid.classList.remove('drift-a', 'drift-b')
    hid.src = src
    hid.decode().then(
      () => {
        if (!hid.isConnected) return
        const driftCls = driftToggle++ % 2 === 0 ? 'drift-a' : 'drift-b'
        if (!reduced) {
          void hid.offsetWidth
          hid.classList.add(driftCls)
        }
        hid.style.opacity = '1' // rises unseen beneath the seated print
        if (cineVid) {
          const vsrc = !reduced ? cineUrl(id) : null
          if (!vsrc) {
            cineVid.style.opacity = '0'
            cineVid.pause()
            cineVid.removeAttribute('src')
            cineVid.dataset.cur = ''
          } else if (cineVid.dataset.cur !== vsrc) {
            cineVid.dataset.cur = vsrc
            cineVid.style.opacity = '0'
            cineVid.classList.remove('drift-a', 'drift-b')
            cineVid.src = vsrc
            cineVid.oncanplay = () => {
              if (cineVid.dataset.cur !== vsrc || !cineVid.isConnected) return
              void cineVid.offsetWidth
              cineVid.classList.add(driftCls)
              cineVid.style.opacity = '1'
              void cineVid.play().catch(() => {})
            }
          }
        }
        const out = vis
        window.setTimeout(
          () => {
            if (!out.isConnected) return
            out.style.opacity = '0' // the seated print lifts away
            ;[vis, hid] = [hid, vis]
          },
          reduced ? 0 : 460,
        )
      },
      () => {
        hid.style.opacity = '0' // failed print: keep the seated frame, words carry it
      },
    )
  }
  const show = (i: number): void => {
    cur = i
    const u = units[i]
    armed = false
    cue.hidden = true
    tk.classList.remove('armed')
    sub.classList.remove('in') // previous thought fades down and out
    const speak = (): void => {
      sub.textContent = u.text
      void sub.offsetWidth
      sub.classList.add('in')
      // Arm once the fade lands — the thought holds until the reader clicks.
      wait(800, () => {
        armed = true
        tk.classList.add('armed')
        cue.classList.toggle('first', i === 0)
        if (i + 1 < units.length) cue.hidden = false
        else end.hidden = false // the last thought stays; the door opens under it
      })
    }
    if (u.head) {
      setArt(u.art)
      // The panel's room fades in with its print — the film keeps the score.
      setStage({ mood: filmMood(u.score), takeKey: filmMood(u.score), ambience: u.bg ?? null, tension: false })
      wait(i === 0 ? 800 : 1400, speak) // the print breathes alone first
    } else {
      wait(420, speak) // clear air between thoughts
    }
  }

  tk.addEventListener('click', (e) => {
    if ((e.target as HTMLElement).closest('#scrGo, #scrSkip')) {
      window.clearTimeout(timer)
      tk.remove()
      onDone?.()
      return
    }
    if (armed && cur + 1 < units.length) show(cur + 1)
  })
  if (dateline) {
    // Cold open: the drum lands with the place-and-year card, then the film starts.
    stinger('boom')
    wait(reduced ? 1600 : 4600, () => {
      tk.querySelector('.cine-card')?.remove()
      show(0)
    })
  } else {
    show(0)
  }
}

function overlayOpen(): boolean {
  return !!document.querySelector('.ritual-veil, .takeover, #coPanel:not([hidden]), #csLog:not([hidden])')
}

// Losing focus, opening a drawer or leaving a button cancels an unfinished commitment.
window.addEventListener('blur', cancelHold)
document.addEventListener('visibilitychange', cancelHold)

app.addEventListener('pointerdown', (e) => {
  const target = e.target as HTMLElement
  const holdBtn = target.closest('.cs-choice[data-hold="1"]:not(.locked)') as HTMLElement | null
  if (!holdBtn || e.button > 0) return
  beginHold(holdBtn, Number(holdBtn.dataset.i))
})
window.addEventListener('pointerup', () => cancelHold())
window.addEventListener('pointercancel', () => cancelHold())
app.addEventListener('pointerout', (e) => {
  if (activeHold && !activeHold.key && activeHold.btn.contains(e.target as Node) &&
      !activeHold.btn.contains(e.relatedTarget as Node | null)) {
    cancelHold()
  }
})

// One delegated listener for the whole app — survives re-renders.
app.addEventListener('click', (e) => {
  const target = e.target as HTMLElement
  if (dramaLocked || !target.isConnected || document.querySelector('.ritual-veil, .takeover')) return
  // If Cast/Company dropdown or Biography Log is open, an outside click only
  // dismisses it (never accidentally advancing beats or triggering choices).
  const isDrawerToggle = !!target.closest('#coToggle, #castToggle, #logToggle, [data-open-cast]')
  const openCo = document.getElementById('coPanel')
  if (openCo && !openCo.hidden && !target.closest('.inc-panel') && !isDrawerToggle) {
    openCo.hidden = true
    return
  }
  const openLog = document.getElementById('csLog')
  if (openLog && !openLog.hidden && !target.closest('.cs-log') && !isDrawerToggle) {
    openLog.hidden = true
    return
  }
  const confrontBtn = target.closest('.cs-confront-btn') as HTMLElement | null
  if (confrontBtn) {
    pickConfrontationPrompt(Number(confrontBtn.dataset.ci))
    return
  }
  if (target.closest('#csConfrontNext')) {
    advanceConfrontation()
    return
  }
  if (target.closest('#csEnterConfront')) {
    showConfrontationBeat(0, 'prompt')
    return
  }
  const choice = target.closest('.choice, #csContinue') as HTMLElement | null
  if (choice) {
    if (choice.matches('.locked, .picked, :disabled') || choice.closest('.past')) return
    if (choice.dataset.hold === '1') {
      if (performance.now() < suppressClickUntil) return
      if (e.detail === 0) {
        // Assistive controls can activate a button without sending hold events.
        const action = choice.querySelector('.c-label')?.textContent ?? 'Commit this decision'
        void ritualConfirm({ kicker: 'POINT OF NO RETURN', title: 'Seal this choice?', body: action, yes: 'Seal it' })
          .then((go) => { if (go && choice.isConnected) chooseDrama(Number(choice.dataset.i)) })
        return
      }
      // Gentle tactile reminder on quick tap: Point of No Return requires holding.
      choice.classList.remove('cs-hold-nudge')
      void choice.offsetWidth
      choice.classList.add('cs-hold-nudge')
      return
    }
    choose(Number(choice.dataset.i))
    return
  }
  if (target.closest('#coToggle')) {
    const panel = document.getElementById('coPanel')
    if (panel) {
      const showing = !panel.hidden && !panel.classList.contains('cast-mode')
      if (!showing) {
        toggleLog(false)
        panel.classList.remove('cast-mode')
        panel.innerHTML = incPanelHtml() + accountHtml()
        showDrawer(panel)
      } else {
        panel.hidden = true
      }
    }
    return
  }
  if (target.closest('#castToggle')) {
    openCastPanel()
    return
  }
  const openCastEl = target.closest('[data-open-cast]') as HTMLElement | null
  if (openCastEl && openCastEl.dataset.openCast) {
    openCastPanel(openCastEl.dataset.openCast)
    return
  }
  if (target.closest('#actStageMode')) {
    const next = stageMode() === 'drama' ? 'classic' : 'drama'
    setStageMode(next)
    document.getElementById('coPanel')?.setAttribute('hidden', '')
    render()
    return
  }
  if (target.closest('#logToggle')) {
    document.getElementById('coPanel')?.setAttribute('hidden', '')
    toggleLog()
    return
  }
  if (target.closest('#csLogClose')) {
    toggleLog(false)
    return
  }
  const pipBtn = target.closest('[data-beat]') as HTMLElement | null
  if (pipBtn) {
    showDramaBeat(Number(pipBtn.dataset.beat))
    return
  }
  if (target.closest('#csPrev')) {
    if (dramaIndex > 0) showDramaBeat(dramaIndex - 1)
    return
  }
  if (target.closest('#csNext')) {
    if (dramaIndex < dramaBeats.length - 1) showDramaBeat(dramaIndex + 1)
    return
  }
  if (target.closest('#actSound')) {
    const next = !soundEnabled()
    setSoundEnabled(next)
    const b = document.getElementById('actSound')
    if (b) b.textContent = next ? 'ON' : 'OFF'
    return
  }
  if (target.closest('#actLogout')) {
    void logout()
    return
  }
  if (target.closest('#actWithdraw') && canWithdraw()) {
    void (async () => {
      const amt = fmtFee(paidCents ?? 2000)
      const go = await ritualConfirm({
        kicker: 'THE FILING GUARANTEE',
        title: 'WITHDRAW THE FILING',
        body: `The state returns your ${amt} in full, and this venture dissolves — the unincorporated weeks leave no record. You can incorporate again any time, from the beginning.`,
        yes: `Withdraw — return my ${amt}`,
        no: 'Keep the filing',
        danger: true,
      })
      if (!go) return
      const rit = ritualLog('THE REGISTRAR', 'WITHDRAWING THE FILING')
      const s1 = rit.step('Reading the record…')
      try {
        const sess = supa ? (await supa.auth.getSession()).data.session : null
        if (!sess || sess.user.id !== session?.user.id) throw new Error('sign in again to continue')
        await flushCloud()
        s1.ok('Biography synced.')
        const s2 = rit.step('Returning the fee through the register…')
        const r = await fetch(`${self.origin}/api/refund`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ jwt: sess.access_token }),
        })
        const j = (await r.json().catch(() => ({}))) as { ok?: boolean; error?: string }
        if (!r.ok || !j.ok) throw new Error(j.error || `Unable to confirm withdrawal (${r.status})`)
        s2.ok(`Refunded in full — the ${amt} goes back the way it came.`)
        const s3 = rit.step('Dissolving the venture…')
        clearSave()
        s3.ok('Dissolved. The record holds no trace.')
        await rit.finish('The withdrawal is complete.', 'Return to the door →')
        location.href = '/'
      } catch (ex) {
        await rit.fail(`The withdrawal failed: ${ex instanceof Error ? ex.message : String(ex)}`)
      }
    })()
    return
  }
  if (target.closest('#actSurrender')) {
    if (st.phase === 'playing') {
      void (async () => {
        const go = await ritualConfirm({
          kicker: 'THE RECEIVERS',
          title: 'DECLARE BANKRUPTCY',
          body: `Wind down ${chapterTitle(st.company.id)}, Inc.? The receivers take everything. The bankruptcy stays on your record and your biography continues.${canWithdraw() ? ' Closing the company makes your filing fee nonrefundable. You can still withdraw the filing instead.' : ''}`,
          yes: 'Declare it',
          no: 'Keep fighting',
          danger: true,
        })
        if (!go || st.phase !== 'playing') return
        document.getElementById('coPanel')?.setAttribute('hidden', '')
        st = reduce(CONTENT, st, { t: 'surrender' })
        persist()
        refreshRail()
        renderEpilogue()
      })()
    }
    return
  }
  if (DEV_TOOLS() && target.closest('#actDevRestart')) {
    void ritualConfirm({ kicker: 'DEV TOOLS', title: 'RESTART THE LIFE', body: 'Overwrite this biography with a fresh life?', yes: 'Overwrite it', danger: true }).then((go) => {
      if (!go) return
      document.getElementById('coPanel')?.setAttribute('hidden', '')
      startNewLife()
    })
    return
  }
  if (DEV_TOOLS() && target.closest('#actDevSkip') && st.phase === 'playing') {
    const endings = CONTENT.chapters[st.company.id].endings
    const best = endings.find((e) => e.kind === 'triumph') ?? endings[0]
    void ritualConfirm({ kicker: 'DEV TOOLS', title: 'SKIP CHAPTER', body: `Close ${st.company.id.toUpperCase()} with "${best.title}" and move on?`, yes: 'Close it', danger: true }).then((go) => {
      if (!go || st.phase !== 'playing') return
      document.getElementById('coPanel')?.setAttribute('hidden', '')
      st = reduce(CONTENT, st, { t: 'devSkip', ending: best.id })
      persist()
      refreshRail()
      renderEpilogue()
    })
    return
  }
  if (stageMode() === 'drama' && target.closest('.cs-split')) {
    if (!target.closest('.drama-rail, .ledger-hud, .cs-choices, .cs-controls, .cs-log, .inc-panel, button, a')) {
      if (confrontStep >= 0) {
        if (confrontPhase === 'reply') advanceConfrontation()
        return
      }
      if (dramaIndex < dramaBeats.length - 1) {
        markAdvanceHintSeen()
        showDramaBeat(dramaIndex + 1)
      } else {
        const enterConf = document.getElementById('csEnterConfront')
        if (enterConf) {
          markAdvanceHintSeen()
          showConfrontationBeat(0, 'prompt')
          return
        }
        // Click anywhere advances single-choice bridges too, just like Space.
        // Multi-choice decisions still require an intentional pick.
        const bridgeBtn = document.querySelector<HTMLElement>('#csContinue, #csChoices .cs-continue:not(.locked)')
        if (bridgeBtn) {
          markAdvanceHintSeen()
          bridgeBtn.click()
        }
      }
    }
    return
  }
  if (target.closest('.story')) finishTyping()
})

// Keyboard controls:
//  - Space / ArrowRight: advance beats, turn bridges, dismiss single-CTA takeovers.
//  - ArrowLeft: step back a beat in drama stage.
//  - 1..4: select choice (or hold 1..4 to seal a Point of No Return).
//  - C / L / Escape: Cast dossier, Biography log, close drawers.
window.addEventListener('keyup', (e) => {
  if (activeHold?.key && (e.code || e.key) === activeHold.key) cancelHold()
})
window.addEventListener('keydown', (e) => {
  if (dramaLocked || document.querySelector('.ritual-veil') || e.altKey || e.ctrlKey || e.metaKey) return
  if (e.repeat && /^(?: |[1-4cClL]|Enter|Escape|ArrowRight|ArrowLeft)$/.test(e.key)) {
    e.preventDefault()
    return
  }
  const ae = document.activeElement as HTMLElement | null
  if (ae && (ae.tagName === 'INPUT' || ae.tagName === 'TEXTAREA')) return
  const tk = document.querySelector('.takeover') as HTMLElement | null

  if (e.key === 'Escape') {
    cancelHold()
    if (tk?.classList.contains('cine')) {
      e.preventDefault()
      tk.querySelector<HTMLElement>('#scrSkip')?.click()
      return
    }
    if (!tk) {
      toggleLog(false)
      const co = document.getElementById('coPanel')
      if (co) co.hidden = true
      return
    }
  }

  if (!tk && (st?.phase !== 'playing' || (overlayOpen() && !/^[cClL]$/.test(e.key)))) return
  if (ae?.matches('button, a') && (e.code === 'Space' || e.key === 'Enter')) {
    if (!tk && ae.dataset.hold === '1') {
      e.preventDefault()
      beginHold(ae, Number(ae.dataset.i), e.code || e.key)
      return
    }
    if (tk || e.key === 'Enter' || ae.matches('.choice, .cs-confront-btn')) return
  }
  if (!tk && stageMode() === 'drama' && st?.phase === 'playing') {
    if (e.key === 'l' || e.key === 'L') {
      e.preventDefault()
      toggleLog()
      return
    }
    if (e.key === 'c' || e.key === 'C') {
      e.preventDefault()
      openCastPanel()
      return
    }
    if (e.key === 'ArrowLeft') {
      if (confrontStep < 0 && dramaIndex > 0) {
        e.preventDefault()
        showDramaBeat(dramaIndex - 1)
      }
      return
    }
    if (e.key === 'ArrowRight') {
      if (confrontStep >= 0) {
        if (confrontPhase === 'reply') {
          e.preventDefault()
          advanceConfrontation()
        }
        return
      }
      if (dramaIndex < dramaBeats.length - 1) {
        e.preventDefault()
        markAdvanceHintSeen()
        showDramaBeat(dramaIndex + 1)
      } else if (document.getElementById('csEnterConfront')) {
        e.preventDefault()
        showConfrontationBeat(0, 'prompt')
      }
      return
    }
    if (/^[1-4]$/.test(e.key)) {
      if (confrontStep >= 0 && confrontPhase === 'prompt') {
        const btn = document.querySelector<HTMLElement>(`#csChoices .cs-confront-btn[data-key="${e.key}"]`)
        if (btn) {
          e.preventDefault()
          pickConfrontationPrompt(Number(btn.dataset.ci))
        }
        return
      }
      if (confrontStep < 0 && dramaIndex === dramaBeats.length - 1 && !document.getElementById('csEnterConfront')) {
        const btn = document.querySelector<HTMLElement>(`#csChoices .choice[data-key="${e.key}"]:not(.locked)`)
        if (btn) {
          e.preventDefault()
          const origIdx = Number(btn.dataset.i)
          if (btn.dataset.hold === '1') {
            if (!e.repeat) beginHold(btn, origIdx, e.code || e.key)
          } else if (!e.repeat) {
            btn.click()
          }
        }
        return
      }
    }
  }

  if (e.code !== 'Space') return
  if (tk) {
    if (tk.classList.contains('cine')) {
      // Film sequence: space turns the page like a click; end button when shown.
      e.preventDefault()
      const go = tk.querySelector<HTMLElement>('#scrGo')
      if (go && go.offsetParent) go.click()
      else tk.click()
      return
    }
    const ctas = tk.querySelectorAll<HTMLElement>('.cta')
    if (ctas.length === 1 && !tk.querySelector('#pkNew, #switchLife, #wlBegin')) {
      e.preventDefault()
      ctas[0].click()
    }
    return
  }
  e.preventDefault() // story mode: space never scrolls
  if (stageMode() === 'drama') {
    if (confrontStep >= 0) {
      if (confrontPhase === 'reply') advanceConfrontation()
      return
    }
    if (dramaIndex < dramaBeats.length - 1) {
      markAdvanceHintSeen()
      showDramaBeat(dramaIndex + 1)
      return
    }
    if (document.getElementById('csEnterConfront')) {
      markAdvanceHintSeen()
      showConfrontationBeat(0, 'prompt')
      return
    }
    const bridgeBtn = document.querySelector<HTMLElement>('#csContinue, #csChoices .cs-continue:not(.locked)')
    if (bridgeBtn) {
      markAdvanceHintSeen()
      bridgeBtn.click()
    }
    return
  }
  if (typing) {
    finishTyping()
    return
  }
  if (pendingEl?.classList.contains('bridge')) {
    const btn = pendingEl.querySelector<HTMLElement>('.choice:not(.locked):not(.picked)')
    btn?.click()
  }
})

function takeover(inner: string, cls = ''): void {
  const el = document.createElement('div')
  el.className = `takeover${cls ? ` ${cls}` : ''}`
  el.innerHTML = `<div class="takeover-inner">${inner}</div>`
  app.appendChild(el)
}

// ---- the ritual: fate's own dialogs — no Safari chrome, no double-clicks ------
// A blocking card over a dim veil. confirm-style resolves a boolean; the log
// style walks steps like the registrar filing paperwork in front of you.

interface RitualStep {
  el: HTMLElement
  ok: (msg?: string) => void
  err: (msg: string) => void
}

function ritualOpen(kicker: string, title: string, bodyHtml: string): HTMLElement {
  cancelHold()
  document.querySelector('.ritual-veil')?.remove()
  const veil = document.createElement('div')
  veil.className = 'ritual-veil'
  veil.innerHTML = `<div class="ritual" role="dialog" aria-modal="true">
    <div class="rit-kicker">${esc(kicker)}</div>
    <div class="rit-title">${esc(title)}</div>
    <div class="rit-body">${bodyHtml}</div>
  </div>`
  document.body.appendChild(veil)
  veil.querySelector<HTMLElement>('[data-no], [data-ok]')?.focus()
  return veil
}

/** Fate-styled confirm. Escape or DECLINE resolves false. */
function ritualConfirm(opts: { kicker: string; title: string; body: string; yes: string; no?: string; danger?: boolean }): Promise<boolean> {
  return new Promise((resolve) => {
    const veil = ritualOpen(
      opts.kicker,
      opts.title,
      `<p class="rit-prose">${esc(opts.body)}</p>
       <div class="rit-actions">
         <button class="rit-btn ${opts.danger ? 'danger' : 'go'}" data-yes>${esc(opts.yes)}</button>
         <button class="rit-btn" data-no>${esc(opts.no ?? 'Go back')}</button>
       </div>`,
    )
    const done = (v: boolean): void => {
      veil.remove()
      document.removeEventListener('keydown', onKey)
      resolve(v)
    }
    const onKey = (e: KeyboardEvent): void => {
      if (e.key === 'Escape') {
        e.stopPropagation()
        done(false)
      }
    }
    document.addEventListener('keydown', onKey)
    veil.querySelector('[data-yes]')?.addEventListener('click', () => done(true), { once: true })
    veil.querySelector('[data-no]')?.addEventListener('click', () => done(false), { once: true })
  })
}

/** Fate-styled notice with one button. */
function ritualNotice(kicker: string, title: string, body: string, btn = 'Understood'): Promise<void> {
  return new Promise((resolve) => {
    const veil = ritualOpen(kicker, title, `<p class="rit-prose">${esc(body)}</p><div class="rit-actions"><button class="rit-btn go" data-ok>${esc(btn)}</button></div>`)
    veil.querySelector('[data-ok]')?.addEventListener(
      'click',
      () => {
        veil.remove()
        resolve()
      },
      { once: true },
    )
  })
}

/** The step log: a blocking card that narrates work as it happens. */
function ritualLog(kicker: string, title: string): {
  step: (label: string) => RitualStep
  finish: (label: string, btn: string) => Promise<void>
  fail: (msg: string, btn?: string) => Promise<void>
} {
  const veil = ritualOpen(kicker, title, `<div class="rit-log"></div><div class="rit-actions" style="display:none"><button class="rit-btn go" data-ok></button></div>`)
  const log = veil.querySelector('.rit-log') as HTMLElement
  const actions = veil.querySelector('.rit-actions') as HTMLElement
  const okBtn = veil.querySelector('[data-ok]') as HTMLButtonElement
  const close = (): Promise<void> =>
    new Promise((resolve) => {
      actions.style.display = ''
      okBtn.addEventListener(
        'click',
        () => {
          veil.remove()
          resolve()
        },
        { once: true },
      )
    })
  return {
    step(label: string): RitualStep {
      const el = document.createElement('div')
      el.className = 'rit-step run'
      el.textContent = label
      log.appendChild(el)
      return {
        el,
        ok(msg?: string) {
          el.className = 'rit-step ok'
          if (msg) el.textContent = msg
        },
        err(msg: string) {
          el.className = 'rit-step err'
          el.textContent = msg
        },
      }
    },
    finish(label: string, btn: string): Promise<void> {
      const el = document.createElement('div')
      el.className = 'rit-step done'
      el.textContent = label
      log.appendChild(el)
      okBtn.textContent = btn
      return close()
    },
    fail(msg: string, btn = 'Close'): Promise<void> {
      const el = document.createElement('div')
      el.className = 'rit-step err'
      el.textContent = msg
      log.appendChild(el)
      okBtn.textContent = btn
      return close()
    },
  }
}


function biographyStrip(): string {
  return (
    '<div class="tk-strip">' +
    st.ledger.completed
      .map(
        (c) =>
          `<span class="tk-chip">${esc(chapterTitle(c.company))} — ${esc(resolveEnding(c.company, c.endingId).title)}</span>`,
      )
      .join('') +
    '</div>'
  )
}

// ---- chapter close: film, card, record ----------------------------------------

const KIND_LABEL: Record<string, string> = {
  triumph: 'INITIAL PUBLIC OFFERING',
  sale: 'ACQUISITION',
  noble: 'BANKRUPTCY',
  disgrace: 'DISGRACE',
  transformation: 'TRANSFORMATION',
  ousted: 'LEADERSHIP CHANGE',
  ruin: 'RUIN',
}

function outcomeLabel(c: ChapterClose): string {
  if (c.endingId === 'ascent') return 'FIRST PASSENGER ASCENT'
  if (c.endingId === 'eminent_domain') return 'PUBLIC OWNERSHIP'
  return KIND_LABEL[c.ending.kind] ?? c.ending.kind.toUpperCase()
}

interface ChapterClose {
  company: string
  endingId: string
  ending: ReturnType<typeof resolveEnding>
  weeks: number
  stake: number
  cash: number
  cred: number
  score: number
}

function resolveEnding(company: string, endingId: string) {
  return (
    CONTENT.chapters[company as keyof typeof CONTENT.chapters].endings.find((e) => e.id === endingId) ??
    CONTENT.chapters.hyperchute.endings[0]
  )
}

function chapterClose(): ChapterClose {
  const completed = st.ledger.completed[st.ledger.completed.length - 1]
  const company = completed?.company ?? st.company.id
  const endingId = completed?.endingId ?? st.company.endingId ?? 'bankrupt'
  return {
    company,
    endingId,
    ending: resolveEnding(company, endingId),
    weeks: (completed?.epoch ?? st.epoch) - st.company.foundedEpoch,
    stake: Number(founderPct()),
    cash: st.company.treasury,
    cred: st.world.reputation,
    score: st.ledger.founderScore,
  }
}

/** One write per chapter close: the founders-ledger row and this life's
 *  decided scenes, for community stats. Server counts; engine decided. */
let pushedClose = ''
let pushedClosePromise: Promise<void> = Promise.resolve()
function pushChapterClose(): Promise<void> {
  if (!session || LOCAL_LIFE) return Promise.resolve()
  const c = chapterClose()
  // The machine ledger scores finished lives after the final interlude.
  const record = st.phase === 'epilogue' && st.chapter + 1 === CHAPTERS.length
    ? reduce(CONTENT, st, { t: 'foundNext' }) : st
  const key = `${session.user.id}:${c.company}:${c.endingId}:${record.epoch}`
  if (pushedClose === key) return pushedClosePromise
  pushedClose = key
  const chapter = CONTENT.chapters[c.company as keyof typeof CONTENT.chapters]
  const sceneIds = new Set(chapter.scenes.map((s) => s.id))
  const decided = new Map<string, number>()
  for (const h of st.history) if (sceneIds.has(h.scene)) decided.set(h.scene, h.choice)
  const rows = [...decided.entries()].map(([scene, choice]) => ({ company: c.company, scene, choice }))
  // A second tab must not publish an ending that failed the save version check.
  pushedClosePromise = flushCloud().then(async () => {
    await Promise.all([
      pushDecisions(rows),
      pushFounder({
        score: auditedScore(record),
        chapters: record.ledger.completed.length,
        weeks: record.epoch,
        endings: record.ledger.completed.map((x) => `${x.company}:${x.endingId}`),
      }),
    ])
  }).catch((error) => {
    if (pushedClose === key) pushedClose = ''
    warnSave(error.message)
  })
  return pushedClosePromise
}

/** Move the biography into the next chapter (or the finale) — the old #next flow. */
function proceedNext(): void {
  document.querySelector('.takeover')?.remove()
  if (st.chapter + 1 >= CHAPTERS.length) {
    // The last company's interlude still plays — the years after, then the record closes.
    const inter = chapterClose().ending.interlude
    const close = (): void => {
      st = reduce(CONTENT, st, { t: 'foundNext' })
      persist()
      renderComplete()
    }
    if (inter) showScreens([{ ...inter, score: 'film' }], close, 'Close the record →')
    else close()
    return
  }
  // Snapshot the life just ended, collapse it into a memoir card, then skip years.
  const c = chapterClose()
  const prevCompany = st.company
  const spanFrom = calendarFor(prevCompany.foundedEpoch).yearNum
  const spanTo = calendarFor(st.epoch).yearNum

  const prevEpoch = st.epoch
  st = reduce(CONTENT, st, { t: 'foundNext' })
  if (st.epoch > prevEpoch) {
    pendingClockRoll = { from: prevEpoch, to: st.epoch }
  }
  // The new memoir card joins the ones before it — every chapter the life has
  // closed stays visible above the stream, oldest first.
  transcript = [
    ...transcript.filter((b) => b.kind === 'chapter'),
    {
      kind: 'chapter',
      company: prevCompany.id,
      endingTitle: c.ending.title,
      span: `${spanFrom}–${spanTo}`,
      stake: String(c.stake),
      kindLabel: outcomeLabel(c),
      weeks: c.weeks,
      score: c.score,
      cred: c.cred,
      cash: c.cash,
    },
    { kind: 'week', text: clockLabel() },
  ]
  persist()
  renderedChapter = -1

  const inter = c.ending.interlude
  const nextCh = CONTENT.chapters[st.company.id]
  const pro = nextCh?.prologue ?? []
  const screens: { kicker?: string; title?: string; prose: string; art?: string; bg?: string; score?: string }[] = []
  if (inter) screens.push({ kicker: inter.kicker, title: inter.title, prose: inter.prose, art: inter.art, bg: inter.bg, score: 'film' })
  for (const p of pro) screens.push({ kicker: p.kicker, title: p.title, prose: p.prose, art: p.art, bg: p.bg, score: nextCh?.score })
  if (screens.length)
    showScreens(screens, () => render(), 'Begin →', CONTENT.chapters[st.company.id]?.dateline)
  else render()
}

function achievementsHtml(c: ChapterClose): string {
  const defs = CONTENT.chapters[c.company as keyof typeof CONTENT.chapters].achievements ?? []
  if (!defs.length) return ''
  const earned = defs.filter((a) => evalPred(a.when, st))
  const cells = defs
    .map((a) => {
      const on = earned.includes(a)
      return `<div class="ach ${on ? 'on' : ''}">
        <div class="ach-mark">${on ? '◆' : '◇'}</div>
        <div><div class="ach-title">${esc(a.title)}</div><div class="ach-desc">${on ? esc(a.desc) : 'Not this life.'}</div></div>
      </div>`
    })
    .join('')
  return `<div class="rep-h"><span>ACHIEVEMENTS</span><span>${earned.length} / ${defs.length}</span></div>
  <div class="rep-achs">${cells}</div>`
}

function reportCastHtml(): string {
  const met = castRoster().filter((x) => x.met)
  if (!met.length) return ''
  const rows = met
    .map((x) => {
      const ch = CONTENT.characters[x.id]
      const stake = st.company.capTable.find((s) => s.who === x.id)?.pct ?? 0
      const bits = [standingChip(x.id), stake > 0 ? `<span class="cchip">${stake.toFixed(stake % 1 ? 1 : 0)}%</span>` : '']
        .filter(Boolean)
        .join('')
      return `<div class="cast-row">
        ${castFaceHtml(x.id, 'cast-face lg')}
        <div class="cast-meta">
          <div class="cast-name">${esc(ch.name)} ${bits}</div>
          <div class="cast-role">${esc(ch.role)}</div>
        </div>
      </div>`
    })
    .join('')
  return `<div class="rep-h"><span>THE CAST</span><span>${met.length} MET</span></div>
  <div class="rep-cast">${rows}</div>`
}

function communityShellHtml(c: ChapterClose): string {
  const sigs = CONTENT.chapters[c.company as keyof typeof CONTENT.chapters].signatures ?? []
  if (!sigs.length) return ''
  const rows = sigs
    .map(
      (s, i) => `<div class="sig-row" id="sig-${i}">
        <b class="sig-pct">··%</b>
        <span class="sig-text">of founders ${esc(s.text)}<em class="sig-you"></em></span>
      </div>`,
    )
    .join('')
  return `<div class="rep-h"><span>PLAYER RECORDS AND HISTORICAL SIMULATIONS</span></div>
  <div class="rep-sigs">${rows}</div>`
}

/** Fill the community rows once the tallies land. Numbers come from the server count. */
async function fillCommunity(c: ChapterClose): Promise<void> {
  const sigs = CONTENT.chapters[c.company as keyof typeof CONTENT.chapters].signatures ?? []
  if (!sigs.length) return
  await pushChapterClose() // own decisions count before the read
  const split = await fetchDecisionSplit(c.company)
  if (st.company.id !== c.company || st.phase !== 'epilogue') return
  const decided = new Map<string, number>()
  for (const h of st.history) decided.set(h.scene, h.choice)
  sigs.forEach((sig, i) => {
    const row = document.getElementById(`sig-${i}`)
    if (!row) return
    const counts = split[sig.scene] ?? []
    const total = counts.reduce((s, x) => s + x.n, 0)
    const n = counts.find((x) => x.choice === sig.choice)?.n ?? 0
    const pctEl = row.querySelector('.sig-pct')
    const youEl = row.querySelector('.sig-you')
    if (pctEl) {
      pctEl.textContent = total > 0 ? `${Math.round((100 * n) / total)}%` : '—'
      pctEl.setAttribute('title', `${n} of ${total} records for this decision`)
    }
    if (youEl) {
      const faced = decided.has(sig.scene)
      youEl.textContent = !faced
        ? ' — your road never crossed it'
        : decided.get(sig.scene) === sig.choice
          ? ' — so did you'
          : ' — you didn’t'
      if (decided.get(sig.scene) === sig.choice) row.classList.add('same')
    }
  })
}

/** The record — end-of-chapter stats card. Walking-dead style, engine numbers only. */
function showChapterReport(): void {
  document.querySelector('.takeover')?.remove()
  const c = chapterClose()
  const isLast = st.chapter + 1 >= CHAPTERS.length
  const cta = isLast
    ? `<button class="cta" id="next">See how the life ends →</button>`
    : `<button class="cta" id="next">Wire the check — found ${esc(nextChapterName())} →</button>`
  const spanFrom = calendarFor(st.company.foundedEpoch).yearNum
  const spanTo = calendarFor(st.epoch).yearNum
  takeover(`
    <div class="tk-kicker">THE RECORD · ${esc(chapterTitle(c.company))}, INC. · ${spanFrom}–${spanTo}</div>
    <h1 class="tk-title rep-outcome">${esc(outcomeLabel(c))}</h1>
    <div class="rep-ending">“${esc(c.ending.title)}”</div>
    <div class="rep-grid">
      <div class="rep-stat"><b>${c.weeks}</b><span>WEEKS<br/>LIVED</span></div>
      <div class="rep-stat"><b>${c.stake}%</b><span>STAKE AT<br/>EXIT</span></div>
      <div class="rep-stat"><b>${fmtMoney(c.cash)}</b><span>COMPANY<br/>BALANCE</span></div>
      <div class="rep-stat"><b>${c.cred >= 0 ? '+' : ''}${c.cred}</b><span>CRED</span></div>
      <div class="rep-stat"><b>${c.score}</b><span>FOUNDER<br/>SCORE</span></div>
    </div>
    ${achievementsHtml(c)}
    ${reportCastHtml()}
    ${LOCAL_LIFE ? '' : communityShellHtml(c)}
    <div class="tk-actions">${cta}
      ${LOCAL_LIFE ? '' : '<a class="tk-link" href="/ledger" target="_blank" rel="noopener">FOUNDERS LEDGER ↗</a>'}
    </div>
  `)
  document.getElementById('next')?.addEventListener('click', proceedNext)
  if (!LOCAL_LIFE) void fillCommunity(c)
}

let filmPlayedFor = ''

function showEpilogue(carry?: TransitionCarry): void {
  const c = chapterClose()
  void pushChapterClose()
  applyStage(true) // the chapter is closing: film mode, the room goes quiet
  // World-scale exits earn a film before the card — the IPO takes the screen.
  const filmKey = `${c.company}:${c.endingId}`
  if ((carry?.outcome || c.ending.screens?.length) && filmPlayedFor !== filmKey) {
    filmPlayedFor = filmKey
    showScreens(
      [...outgoingResult(carry), ...(c.ending.screens ?? []).map((p) => ({ ...p, score: c.ending.score }))],
      () => showEpilogue(),
      'Continue →',
    )
    return
  }
  stinger(c.ending.kind === 'triumph' ? 'bell' : 'close', `end:${filmKey}`)
  const reason = st.company.closureReason === 'burnout' ? 'Stress reached 100 a second time.'
    : st.company.closureReason === 'insolvency' ? 'The company ran out of cash again after its rescue.' : ''
  takeover(`
    <div class="tk-kicker">CHAPTER CLOSED · ${esc(chapterTitle(c.company))}</div>
    ${c.ending.art ? `<img class="tk-art" src="${artUrl(c.ending.art)}" alt="" onerror="this.remove()">` : ''}
    <h1 class="tk-title">${esc(c.ending.title)}</h1>
    ${reason ? `<p class="tk-body">${reason}</p>` : ''}
    <p class="tk-body">${esc(c.ending.prose)}</p>
    ${biographyStrip()}
    <button class="cta" id="record">See the record →</button>
  `)
  document.getElementById('record')?.addEventListener('click', showChapterReport)
}

function renderEpilogue(carry?: TransitionCarry): void {
  // A closed company can have an empty queue or a queued film. Neither is playable.
  cancelHold()
  finishTyping()
  app.innerHTML = ''
  showEpilogue(carry)
}

function renderComplete(): void {
  app.innerHTML = ''
  applyStage(true)
  void pushChapterClose()
  const year = Math.max(2056, calendarFor(st.epoch).yearNum)
  const span = year - calendarFor(0).yearNum
  const interludeWeeks = st.ledger.completed.reduce(
    (sum, c) => sum + (resolveEnding(c.company, c.endingId).skipYears ?? 1) * 52, 0,
  )
  const activeWeeks = st.epoch - interludeWeeks
  const closing = LOCAL_LIFE
    ? '<p class="tk-body">This life is complete. Your record is saved on this device.</p>'
    : `<p class="tk-body" style="margin-top:22px">This biography belongs to ${session ? esc(founderLabel(session)) : 'this founder'}. To live another life, sign with a new passkey.</p>
       <div class="tk-actions"><button class="cta" id="switchLife">Sign out →</button>
       <a class="tk-link" href="/ledger" target="_blank" rel="noopener">FOUNDERS LEDGER ↗</a></div>`
  takeover(`
    <div class="tk-kicker">THE BIOGRAPHY IS COMPLETE · ${year}</div>
    <h1 class="tk-title">THREE COMPANIES.<br/>ONE LIFE.</h1>
    <p class="tk-body">${span} years ago, you started in a garage above a laundromat. Your three companies ran for ${activeWeeks} weeks in total. Final founder score: ${auditedScore(st).toFixed(4)}.</p>
    ${biographyStrip()}
    ${closing}
  `)
  document.getElementById('switchLife')?.addEventListener('click', () => {
    void logout()
  })
}

// ---- welcome / connect ---------------------------------------------------------

const INTRO = `2031. You are a first-time founder in a city that runs on rails of other people's machines. You have a garage above a laundromat, a shuttle prototype hanging from its ceiling, and one hundred percent of nothing.`

function signedRowHtml(): string {
  return session
    ? `<div class="tk-id">SIGNED · ${esc(founderLabel(session))} · <button class="tk-link" id="wlOut">log out</button></div>`
    : ''
}

async function logout(): Promise<void> {
  try {
    await signOut()
    location.reload()
  } catch {
    warnSave('Sign-out failed. Check your connection and try again.')
  }
}

function wireLogout(): void {
  document.getElementById('wlOut')?.addEventListener('click', () => {
    void logout()
  })
}

/** Welcome screen — every page load starts here. */
function renderWelcome(saved: Save | null, entitled = false, syncOnResume = false): void {
  app.innerHTML = ''
  // A founder the game has never met gets the front door: the landing scroll.
  // The landing is a website, not the live game — it stays silent.
  // Anyone signed or mid-life skips marketing and goes straight to their page.
  // The desktop app IS the game: no marketing — straight to the title.
  if (!saved && !session && !LOCAL_LIFE) {
    resetStage()
    renderLanding(app, () => {
      document.querySelector('.landing')?.remove()
      renderConnect(
        () => renderWelcome(null),
        () => void enterAsFounder(),
      )
    })
    return
  }
  // The title screen hums the film bed once the first gesture unlocks audio.
  setStage({ mood: 'film', ambience: null, tension: false })
  if (saved) {
    const { phase, company } = saved.st
    const chapter = esc(chapterTitle(company.id))
    const page = phase === 'complete'
      ? 'Your biography is complete. All three companies are on the record.'
      : phase === 'epilogue'
        ? `${chapter}, INC. has closed its chapter. Read the outcome.`
        : `The biography is open to the last page you wrote — ${chapter}, INC., ${clockLabel(saved.st).toLowerCase()}.`
    takeover(`
      <div class="tk-kicker">A NARRATIVE FOUNDER SAGA</div>
      <h1 class="tk-title">FATE, INC.</h1>
      <p class="tk-body">${page}</p>
      <button class="cta" id="wlContinue">${phase === 'complete' ? 'View record' : 'Continue'} →</button>
      <div class="tk-id">${canWithdraw(saved.st) ? 'You can still withdraw from the company menu before answering Tomás or closing Hyperchute.' : 'One signature, one life. This biography is permanent.'}</div>
      ${signedRowHtml()}`)
    document.getElementById('wlContinue')?.addEventListener('click', () => {
      st = saved.st
      transcript = saved.transcript
      if (session) persist(syncOnResume)
      renderedChapter = -1
      render()
    })
    wireLogout()
    return
  }
  if (session && !entitled) {
    renderIncorporation()
    return
  }
  const actions =
    session || LOCAL_LIFE
      ? `<button class="cta" id="wlBegin">Incorporate →</button>
      <div class="tk-id">${ITCH && !session ? 'The $20 filing fee was paid on itch. One life. What you sign here is permanent.' : LOCAL_LIFE && !session ? 'One life. What you sign here is permanent.' : 'One signature, one life. What you sign here is permanent.'}</div>`
      : `<button class="cta" id="wlConnect">Sign the papers →</button>
      <div class="tk-id">Your passkey is your signature. One life per signature — permanent, no resets.</div>`
  takeover(`
    <div class="tk-kicker">A NARRATIVE FOUNDER SAGA</div>
    <h1 class="tk-title">FATE, INC.</h1>
    <p class="tk-body">One life. Three companies. Every scar carries forward.

${INTRO}</p>
    ${actions}
    ${signedRowHtml()}`)
  document.getElementById('wlBegin')?.addEventListener('click', () => startNewLife())
  document.getElementById('wlConnect')?.addEventListener('click', () => {
    renderConnect(
      () => renderWelcome(null),
      () => void enterAsFounder(),
    )
  })
  wireLogout()
}

/** The incorporation — a checkout, not a menu. The filing fee clears on
 *  Whop's embedded checkout (card, Apple Pay, Google Pay); the receipt is
 *  verified server-side (/api/whop) before the biography opens. */
function renderIncorporation(): void {
  takeover(`
    <div class="tk-kicker">THE INCORPORATION</div>
    <h1 class="tk-title">THE FILING FEE</h1>
    <p class="tk-body">Incorporate your company to play FATE. One payment opens the whole biography — three companies, one life. There is nothing else to buy, ever.</p>
    <div class="inv">
      <div class="inv-row"><span>One life · three companies</span><b>$20.00</b></div>
      <div class="inv-sub">Withdraw for a full refund until you answer Tomás about legal terms or close your first company, whichever comes first.</div>
      <div class="whopbox" id="whopBox"><div class="whopwait">Opening the register…</div></div>
      <div class="werr" id="payErr"></div>
    </div>
    ${signedRowHtml()}
  `)
  wireLogout()

  const err = document.getElementById('payErr')
  // Whop calls this the instant the card clears; the server checks the receipt.
  const uid = session?.user.id
  let processing = false
  ;(window as unknown as Record<string, unknown>).fateFeePaid = async (_plan: string, receipt: string) => {
    if (processing || !uid || uid !== session?.user.id || !err?.isConnected) return
    processing = true
    err.textContent = 'Filing…'
    try {
      await claimFeeReceipt(String(receipt ?? ''), uid)
      paidCents = await feeCents(uid)
      if (paidCents === null) throw new Error('Could not verify the payment.')
      // A different tab may have started the biography while checkout was open.
      const remote = await cloudLoad(uid)
      if (!err.isConnected || session?.user.id !== uid) return
      if (remote) renderWelcome(validateSave(remote as Save), true)
      else startNewLife()
    } catch (ex) {
      err.textContent = `${ex instanceof Error ? ex.message : String(ex)} Reload to check your filing before paying again.`
    }
  }
  const box = document.getElementById('whopBox')
  if (box) {
    box.innerHTML = ''
    const mount = document.createElement('div')
    mount.setAttribute('data-whop-checkout-plan-id', WHOP_PLAN_ID)
    mount.setAttribute('data-whop-checkout-theme', 'dark')
    mount.setAttribute('data-whop-checkout-on-complete', 'fateFeePaid')
    box.appendChild(mount)
  }
  if (!document.getElementById('whopLoader')) {
    const s = document.createElement('script')
    s.id = 'whopLoader'
    s.async = true
    s.defer = true
    s.onerror = () => {
      if (err) err.textContent = 'Checkout could not load. Check your connection and reload.'
      s.remove()
    }
    s.src = 'https://js.whop.com/static/checkout/loader.js'
    document.head.appendChild(s)
  } else {
    // The loader scans on load; a re-render needs a nudge to rescan.
    const w = window as unknown as { whopCheckout?: { render?: () => void } }
    w.whopCheckout?.render?.()
  }
}

/** The signature — a passkey, not a password. Create one to incorporate;
 *  present it to re-enter the biography from any device in the keychain. */
function renderConnect(onBack: () => void, onDone: () => void): void {
  document.querySelector('.takeover')?.remove()
  const supported = passkeySupported()
  takeover(`
    <div class="tk-kicker">SIGN THE PAPERS</div>
    <h1 class="tk-title">THE FOUNDER OF RECORD</h1>
    <p class="tk-body">Your passkey is your signature — a fingerprint, a face, a device key. No email, no password, nothing to leak. The biography binds to the signature.</p>
    ${
      supported
        ? `<div class="tk-actions">
      <button class="cta" id="pkNew">Create your signature →</button>
      <button class="tk-link" id="pkHave">I already have one — sign in</button>
    </div>`
        : `<p class="tk-body">This browser doesn't support passkeys. Use a current Safari, Chrome, or Edge.</p>`
    }
    <div class="werr" id="werr"></div>
    <button class="tk-link" id="wBack">← back</button>
  `)
  document.getElementById('wBack')?.addEventListener('click', () => {
    document.querySelector('.takeover')?.remove()
    onBack()
  })
  const run = (btn: HTMLButtonElement, label: string, fn: () => Promise<void>): void => {
    void (async () => {
      const err = document.getElementById('werr')
      const orig = btn.textContent
      if (err) err.textContent = ''
      const controls = document.querySelectorAll<HTMLButtonElement>('#pkNew, #pkHave, #wBack')
      controls.forEach((control) => { control.disabled = true })
      btn.textContent = label
      try {
        await fn()
        session = await getSession()
        if (!session) throw new Error('Could not verify your signature. Sign in again.')
        document.querySelector('.takeover')?.remove()
        onDone()
      } catch (ex) {
        controls.forEach((control) => { control.disabled = false })
        btn.textContent = orig
        const raw = ex instanceof Error ? ex.message : String(ex)
        if (err)
          err.textContent = /NotAllowedError|timed out|not allowed|AbortError/i.test(raw)
            ? 'The signature was cancelled. Try again.'
            : raw
      }
    })()
  }
  const newBtn = document.getElementById('pkNew') as HTMLButtonElement | null
  const haveBtn = document.getElementById('pkHave') as HTMLButtonElement | null
  newBtn?.addEventListener('click', () => run(newBtn, 'SIGNING…', passkeyRegister))
  haveBtn?.addEventListener('click', () => run(haveBtn, 'PRESENTING…', passkeyLogin))
}

/** After sign-in from the welcome flow: surface this signature's biography, if any. */
async function enterAsFounder(): Promise<void> {
  try {
    if (session) {
      const uid = session.user.id
      const loaded = (await cloudLoad(uid)) as Save | null
      const remote = loaded && validateSave(loaded)
      let local: Save | null = null
      try {
        local = load(uid)
      } catch (error) {
        if (!remote) throw error
        warnSave('The device copy was unreadable. Continue to restore the verified cloud copy.', false)
      }
      paidCents = await feeCents(uid)
      if (!remote && paidCents === null && (await claimPendingFee(uid))) {
        paidCents = await feeCents(uid)
        if (paidCents === null) throw new Error('Payment confirmation is pending. Please retry.')
      }
      const entitled = !!remote || paidCents !== null
      // Withdrawal removes the paid record. An old device cache alone cannot reopen it.
      const best = entitled ? pickSave(local, remote) as Save | null : null
      renderWelcome(best, entitled, best !== remote || remote?.st !== loaded?.st)
      return
    }
    const saved = LOCAL_LIFE ? load(LOCAL_UID) : null
    if (DEV_DEMO) {
      if (saved) {
        st = saved.st
        transcript = saved.transcript
        renderedChapter = -1
        render()
      } else {
        startNewLife(new URLSearchParams(location.search).has('skip'))
      }
      return
    }
    renderWelcome(saved, LOCAL_LIFE)
  } catch (err) {
    app.innerHTML = ''
    const detail = err instanceof Error && !(err instanceof SyntaxError) ? err.message : 'Please contact dev@fate.cx.'
    takeover(`
      <div class="tk-kicker">BIOGRAPHY UNAVAILABLE</div>
      <p class="tk-body">We couldn’t verify your record. Your progress has been left untouched. ${esc(detail)}</p>
      <button class="cta" id="retryRecord">Try again</button>${signedRowHtml()}`)
    document.getElementById('retryRecord')?.addEventListener('click', () => location.reload())
    wireLogout()
  }
}

function startNewLife(skipPrologue = false): void {
  resetStage() // a new life starts from silence — no room carries over
  filmPlayedFor = ''
  pushedClose = ''
  st = newGame(CONTENT, (Date.now() ^ performance.now()) >>> 0)
  transcript = []
  renderedChapter = -1
  persist()
  app.innerHTML = ''
  const pro = CONTENT.chapters[st.company.id].prologue
  if (pro && !skipPrologue) {
    const ch = CONTENT.chapters[st.company.id]
    showScreens(
      pro.map((p) => ({ kicker: p.kicker, title: p.title, prose: p.prose, art: p.art, bg: p.bg, score: ch.score })),
      () => render(),
      'Begin →',
      ch.dateline,
    )
  } else render()
}

function render(): void {
  switch (st.phase) {
    case 'playing':
      renderPlaying()
      break
    case 'epilogue':
      renderEpilogue()
      break
    case 'complete':
      renderComplete()
      break
  }
}

// ---- actions ----------------------------------------------------------------

function choose(index: number): void {
  if (stageMode() === 'drama') {
    chooseDrama(index)
    return
  }
  if (st.phase !== 'playing' || typing) return
  const story = document.getElementById('story')!
  const sceneId = st.company.queue[0]
  const beforeEpoch = st.epoch
  const scene = liveScene(sceneId)
  const choice = scene.choices[index]
  if (!choice || !choiceLegal(st, choice) || scene.confrontation?.length) return
  if (choice.foley) foley(choice.foley as Parameters<typeof foley>[0])

  // Grey the picked button in place; remove its siblings.
  const container = pendingEl
  if (container) {
    container.style.visibility = 'visible'
    container.querySelectorAll('.choice').forEach((b) => {
      if ((b as HTMLElement).dataset.i === String(index)) {
        b.classList.add('picked')
        b.setAttribute('disabled', '')
      } else b.remove()
    })
  }
  // Everything on screen joins history — beats, bridges, outcomes, week marks.
  for (const el of Array.from(story.children)) el.classList.add('past')

  st = reduce(CONTENT, st, { t: 'choose', index })

  refreshRail()
  applyStage()

  // record the beat for persistence
  transcript.push({
    kind: 'scene',
    title: scene.title,
    speakerName: scene.speaker ? CONTENT.characters[scene.speaker]?.name : 'THE WORLD',
    prose: scene.prose,
    leadIn: scene.leadIn,
  })
  transcript.push({ kind: 'you', text: choice.label, pills: effectPills(choice.effects) })

  // What the choice did lands as quiet pills under the greyed button — the
  // header moves too, but cause and effect belong in the stream.
  let pillsEl: HTMLElement | null = null
  {
    const pills = transcript[transcript.length - 1].pills
    if (pills?.length) {
      const tpl = document.createElement('template')
      tpl.innerHTML = pillsHtml(pills, true)
      pillsEl = tpl.content.firstElementChild as HTMLElement
      container?.after(pillsEl)
    }
  }

  // Outcome prose continues the story below the greyed decision — same stream,
  // same voice; it types with everything that follows.
  let lastNew: HTMLElement | null = null
  const preSegs: { el: HTMLElement; text: string }[] = []
  if (choice.result) {
    transcript.push({ kind: 'outcome', prose: choice.result })
    const tpl = document.createElement('template')
    tpl.innerHTML = `<div class="outcome"></div>`
    const el = tpl.content.firstElementChild as HTMLElement
    ;(pillsEl ?? container)?.after(el)
    lastNew = el
    if (st.phase === 'epilogue') el.textContent = choice.result
    else preSegs.push({ el, text: choice.result })
  }

  if (st.phase === 'epilogue') {
    persist()
    renderEpilogue({ outcome: choice.result, prevArtId: scene.art ?? scene.speaker ?? null, prevIsPortrait: !scene.art && !!scene.speaker })
    return
  }

  if (st.epoch > beforeEpoch) {
    const filler = weekFillerText(st.epoch - beforeEpoch)
    // Payroll cleared while the week turned — stamp what's left in the account.
    const bank = st.company.treasury < 0 ? `OVERDRAWN ${fmtMoney(st.company.treasury)}` : `BANK ${fmtMoney(st.company.treasury)}`
    transcript.push({ kind: 'week', text: clockLabel(), filler, bank })
    const wk = document.createElement('template')
    wk.innerHTML = `<div class="weekbeat"><div class="weekmark">— ${clockLabel()} · ${bank} —</div>${
      filler ? `<div class="filler"></div>` : ''
    }</div>`
    const el = wk.content.firstElementChild as HTMLElement
    ;(lastNew ?? pillsEl ?? container)?.after(el)
    lastNew = el
    // the filler streams ahead of the next beat instead of popping in
    const fillerEl = el.querySelector('.filler') as HTMLElement | null
    if (fillerEl && filler) preSegs.push({ el: fillerEl, text: filler })
  }

  persist()
  const nextId = st.company.queue[0]
  if (nextId) {
    const next = liveScene(nextId)
    if (next.kind === 'cutscene' || next.confrontation?.length) {
      renderPlaying({ outcome: choice.result, prevArtId: scene.art ?? scene.speaker ?? null, prevIsPortrait: !scene.art && !!scene.speaker })
      return
    }
    mountScene(story, nextId, preSegs)
  } else {
    for (const s of preSegs) s.el.textContent = s.text
  }
  lastNew?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

// ---- boot --------------------------------------------------------------------

/** Warm only what the next moments can need: every portrait (any scene can
 *  become a dialogue beat) plus the current scene's print. Warming the whole
 *  library raced the opening scene for bandwidth — the portrait lost and
 *  popped in late. Everything else loads on demand, under the fade.
 *  Fire-and-forget; play never waits on art (law 5). */
const ART_CACHE = new Map<string, HTMLImageElement>()

function warmArt(): void {
  const ids = new Set<string>()
  // Current scene first — it's the one about to paint.
  const cur = st?.company?.queue?.[0]
  if (cur) {
    const s = liveScene(cur)
    const a = s.art ?? s.speaker
    if (a) ids.add(a)
  }
  for (const id of Object.keys(CONTENT.characters)) ids.add(id)
  for (const id of ids) {
    if (ART_CACHE.has(id)) continue
    const img = new Image()
    img.src = artUrl(id)
    img.decode?.().catch(() => {}) // missing art is fine — sigil covers it
    ART_CACHE.set(id, img)
  }
}

/** The last line of defense: an uncaught throw paints a card, never blank paper. */
function armCrashScreen(): void {
  const show = (msg: string): void => {
    if (document.querySelector('.crashcard')) return
    const el = document.createElement('div')
    el.className = 'crashcard'
    el.setAttribute(
      'style',
      'position:fixed;inset:0;z-index:999;background:#000;color:#ecede9;display:flex;align-items:center;justify-content:center;padding:30px;font-family:ui-monospace,monospace;',
    )
    const inner = document.createElement('div')
    inner.setAttribute('style', 'max-width:60ch')
    const kick = document.createElement('div')
    kick.setAttribute('style', 'color:#b4540a;font-size:11px;letter-spacing:0.22em')
    kick.textContent = 'SOMETHING BROKE'
    const body = document.createElement('div')
    body.setAttribute('style', 'margin:14px 0;line-height:1.7;font-size:13px;word-break:break-word')
    body.textContent = msg
    const btn = document.createElement('button')
    btn.setAttribute(
      'style',
      'border:1px solid #b4540a;color:#b4540a;background:none;padding:10px 18px;border-radius:8px;cursor:pointer;font:inherit',
    )
    btn.textContent = 'Reload'
    btn.addEventListener('click', () => location.reload())
    inner.append(kick, body, btn)
    el.appendChild(inner)
    document.body.appendChild(el)
  }
  // Injected wallet extensions (MetaMask & co.) throw their own async errors
  // into the page — a broken extension throws on every load, no interaction
  // needed. Those are theirs, not ours: never paint the death card for them.
  // Our own auth flow reports its errors inline.
  const foreign = (msg: string, src: string): boolean =>
    src.includes('-extension://') ||
    /metamask|phantom|coinbase|rabby|trust ?wallet|okx|backpack|solflare|keplr|binance|exodus/i.test(msg)
  window.addEventListener('error', (e) => {
    const msg = e.error instanceof Error ? e.error.message : e.message
    const src = `${e.filename ?? ''} ${(e.error instanceof Error && e.error.stack) || ''}`
    if (foreign(String(msg), src)) return
    show(String(msg))
  })
  window.addEventListener('unhandledrejection', (e) => {
    const msg = e.reason instanceof Error ? e.reason.message : String(e.reason)
    const src = (e.reason instanceof Error && e.reason.stack) || ''
    if (foreign(msg, src)) return
    show(msg)
  })
}

async function boot(): Promise<void> {
  armCrashScreen()
  warmArt()
  igniteOnFirstGesture()
  try {
    localStorage.removeItem('fate-theme') // the look is authored now; old prefs are void
  } catch {
    /* ignore */
  }
  if (!LOCAL_LIFE) session = await getSession()
  await enterAsFounder()
}

void boot()
