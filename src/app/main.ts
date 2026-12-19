/**
 * FATE play surface — split stage per DESIGN.md §8.
 * The engine decides; this file only renders true state and forwards choices.
 */
import './style.css'
import { PASSKEY_FIRST, RETURNING_PASSKEY } from '../shared/mode'
import { openWhop, signPasskey } from './passkey'
import { CONTENT } from '../content/world'
import { FILLERS, BLUR_FILLERS } from '../content/fillers'
import { newGame, reduce, getScene, choiceLegal, spendBlocked, negotiationStep, negotiationBeforeAnswer, visiblePrompts } from '../engine/reduce'
import { evalPred } from '../engine/predicates'
import { normalizeSave } from '../engine/save'
import { resolveScene } from '../engine/live'
import type { Effect } from '../engine/effects'
import type { GameState } from '../engine/types'
import type { ConfrontationBeat, ConfrontationPrompt, SceneDef } from '../content/schema'
import { COMPANY_ORDER as CHAPTERS, netBurn, runwayWeeks } from '../engine/types'
import type { Session } from '@supabase/supabase-js'
import { cloudLoad, cloudPush, flushCloud, pickSave, getSession, signOut, founderLabel, walletAddress, pushFounder, pushDecisions, fetchDecisionSplit } from './cloud'
import { initWalletDiscovery, listWallets, onWalletsChanged, connectAndSign, clearActiveWallet } from './wallet'
import { feeCents, readUsdcBalance, fmtUsdc, payFilingFee, claimPendingPayment, pendingPayment } from './pay'
import { renderLanding } from './landing'
import { earnedBadge, hasNegGate, lockCopy } from './locks'
import { esc } from './html'
import { ritualConfirm } from './ritual'
import { checkSelfClaim, claimSelf, mountClaimPanel } from './claim'
import { FILING_FEE_USDC, GATE_SCENE } from '../shared/config'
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
import { artUrl, cineUrl } from './assets'
import { calendarFor, fmtMoney, simHudHtml } from './simhud'
import {
  buildMemoryToasts,
  buildSceneBeats,
  characterScar,
  contractualPreview,
  formatBeatHtml,
  hasSpokenQuote,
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
let session: Session | null = null
// What the filing fee actually settled at, in cents (0 for holder waiver / 100% promo).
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
const YEAR_ONE = import.meta.env.MODE === 'year-one'
const LOCAL_LIFE = YEAR_ONE || DESKTOP || ITCH || DEV_DEMO
const LOCAL_UID = YEAR_ONE ? 'year-one' : DESKTOP ? 'desktop' : ITCH ? 'itch' : 'dev'
const TRIAL_UID = 'trial'

/** The id this machine's biography is saved under (unpaid web previews stay under TRIAL_UID). */
function saveUid(): string {
  return LOCAL_LIFE ? LOCAL_UID : session && paidCents !== null ? session.user.id : TRIAL_UID
}

function isEntitled(): boolean {
  return LOCAL_LIFE || paidCents !== null
}

function isGated(state = st): boolean {
  return !isEntitled() && state?.phase === 'playing' && state.company.queue[0] === GATE_SCENE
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
  if (!LOCAL_LIFE && session && retryable) {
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

let unsavedTrial: Save | null = null

function persist(sync = true): boolean {
  let stored = false
  const uid = saveUid()
  const blob = { st, transcript } satisfies Save
  try {
    localStorage.setItem(saveKey(uid), JSON.stringify(blob))
    stored = true
    if (uid === TRIAL_UID) unsavedTrial = null
    if (uid === TRIAL_UID || !session) document.getElementById('saveWarning')?.remove()
  } catch {
    if (uid === TRIAL_UID) unsavedTrial = blob
    if (uid === TRIAL_UID || !session) warnSave('This device could not save your progress. Free up storage before closing the game.', false)
  }
  if (!LOCAL_LIFE && session && paidCents !== null && sync) cloudPush(blob, uid)
  return stored
}

// An unreadable biography must never be mistaken for an empty slot.
function validateSave(save: Save): Save {
  const state = save?.st
  const company = state?.company
  const chapter = CONTENT.chapters[company?.id]
  const invalid = () => new Error(YEAR_ONE ? 'Unreadable local save.' : 'This biography needs recovery. Contact dev@fate.cx before continuing.')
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
function placeOf(sceneId: string): string | null {
  const scene = liveScene(sceneId)
  if (scene.place) return scene.place.toUpperCase()
  const amb = scene.ambience ?? ''
  if (amb === 'office') return `${chapterTitle(st.company.id).toUpperCase()} HQ`
  return ROOM_PLACES[amb] ?? null
}

function railHtml(): string {
  const brand = LOCAL_LIFE
    ? `<div class="wordmark"><span class="wm-pip" aria-hidden="true"></span>FATE, INC.</div>`
    : `<button type="button" class="wordmark wordmark-btn" id="navHome" title="Back to fate.cx"><span class="wm-pip" aria-hidden="true"></span>FATE, INC.</button>`
  return `
  <header class="rail drama-rail">
    ${brand}
    <div class="rail-right">
      <button class="logbtn" id="logToggle" title="Biography log (L)">LOG</button>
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

  if (!before) return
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
  if (f['lawyer_ally']) {
    const pct = st.company.capTable.find((s) => s.who === 'tomas')?.pct ?? 0
    return `Tomás Reyes <span class="dim">— of counsel${pct > 0 ? `, ${pct.toFixed(pct % 1 ? 1 : 0)}%` : ''}</span>`
  }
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
    if (seen.includes('s_entry')) hires.push('Anders Voss')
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

function decisionWarning(sceneId: string): string {
  const chapter = CONTENT.chapters[st.company.id]
  let message = ''
  if (sceneId === chapter.burnout)
    message = 'If stress reaches 100 again after this decision, the company closes.'
  if (sceneId === chapter.insolvency)
    message = 'This is your last rescue. If the company ends another week at $0 or below, it closes.'
  return message ? `<div class="decision-warning">${message}</div>` : ''
}

function accountHtml(): string {
  const who = !LOCAL_LIFE && session
    ? `<b class="addr">${esc(founderLabel(session))}</b>`
    : LOCAL_LIFE
      ? `<b class="addr">LOCAL FOUNDER</b>`
      : `<b class="addr">FREE PREVIEW</b>`
  return `
  <div class="inc-account">
    <div class="inc-grid">
      <span>Founder</span>${who}
      <span>Sound</span><b><button class="paction inline" id="actSound">${soundEnabled() ? 'ON' : 'OFF'}</button></b>
    </div>
    <div class="pactions">
      ${!LOCAL_LIFE ? '<button class="paction" id="actHome">HOME</button>' : ''}
      ${!LOCAL_LIFE && !session ? `<button class="paction" id="actConnect">${PASSKEY_FIRST ? 'SIGN IN' : 'CONNECT WALLET'}</button>` : ''}
      ${!LOCAL_LIFE && session ? '<button class="paction" id="actLogout">SIGN OUT</button>' : ''}
      ${st?.phase === 'playing' ? `<button class="paction danger" id="actSurrender">DECLARE BANKRUPTCY</button>` : ''}
      ${DEV_TOOLS() && st?.phase === 'playing' ? `<button class="paction danger" id="actDevSkip">SKIP CHAPTER (DEV)</button>` : ''}
      ${DEV_TOOLS() ? `<button class="paction danger" id="actDevRestart">RESTART (DEV)</button>` : ''}
    </div>
    <div class="inc-law">${YEAR_ONE ? 'Year One saves here automatically. Finish a run to play again.' : isEntitled() ? 'One founder, one life. The biography is permanent.' : 'Year One is free. Pay $20 once to keep playing.'}</div>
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
              ${LOCAL_LIFE || !session ? '' : '<a class="memoir-link" href="/ledger" target="_blank" rel="noopener">FOUNDERS LEDGER ↗</a>'}`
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

const charName = (id: string): string => CONTENT.characters[id]?.name ?? id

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

/** Sentence splitter — zero-width breaks after end punctuation, so no text is
 *  ever lost. Built at runtime so engines without lookbehind fall back to
 *  whole-paragraph reveals instead of crashing the bundle. */
let SENT_BREAK: RegExp | null = null
try {
  SENT_BREAK = new RegExp('(?<=[.!?\\u2026]["\'\\u201d\\u2019)]?\\s)(?<!\\b(?:Mr|Mrs|Ms|Dr|St)\\.\\s)')
} catch {
  SENT_BREAK = null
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
    tension: tensionNow(),
  })
}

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
      choose(idx)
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
    if (!legal && c.hideWhenLocked) return
    let req = ''
    let dead = false
    if (!legal) {
      if (spendBlocked(st, c)) {
        req = `<span class="req">needs money the account doesn’t have</span>`
      } else if (c.requires) {
        const copy = lockCopy(c.requires, st, charName)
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
      const earned = legal && !afterConfront ? earnedBadge(c.requires, st, charName) : null
      return `<button class="cs-choice choice${legal ? '' : ' locked'}${dead ? ' dead' : ''}${needsHold ? ' cs-reckoning-choice' : ''}${isCrisis && legal ? ' cs-crisis-choice' : ''}${earned ? ' cs-lev-btn' : ''}" data-i="${origIdx}" data-key="${visIdx + 1}"${legal ? '' : ' aria-disabled="true"'}${holdAttr}>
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

function showConfrontationBeat(step: number, reply?: ConfrontationPrompt): void {
  cancelHold()
  const scene = liveScene(dramaSceneId)
  const list = scene.confrontation ?? []
  const beat: ConfrontationBeat | undefined = list[step]
  if (!beat) {
    finishConfrontation()
    return
  }
  confrontStep = step
  confrontPhase = reply ? 'reply' : 'prompt'

  const wrap = document.getElementById('csBeatWrap')
  const controls = document.getElementById('csControls')
  const choicesEl = document.getElementById('csChoices')
  const deck = document.getElementById('csDeck')
  if (!wrap || !controls || !choicesEl || !deck) return

  const activeSpeakerId = reply?.replySpeaker ?? beat.speaker
  const speaker = activeSpeakerId ? CONTENT.characters[activeSpeakerId] ?? null : null
  const artId = reply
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

  const bodyText = reply?.reply ?? beat.prose
  const speakerBadge =
    speaker && activeSpeakerId && hasSpokenQuote(bodyText)
      ? `<div class="cs-speaker-row">
          ${castFaceHtml(activeSpeakerId, 'cast-face cs-speaker-face')}
          <div class="cs-speaker-meta">
            <span class="cs-speaker-name">${esc(speaker.name)}</span>
            ${standingChip(activeSpeakerId)}
            ${speaker.role ? `<span class="cs-speaker-role">${esc(speaker.role)}</span>` : ''}
          </div>
        </div>`
      : !reply?.replySpeaker && beat.speakerLabel ? `<div class="cs-beat-tag crisis-tag">${esc(beat.speakerLabel)}</div>` : ''
  wrap.innerHTML = `
    <div class="cs-card cs-kind-dialogue cs-is-dialogue cs-is-crisis cs-is-confrontation">
      ${speakerBadge}
      <p class="cs-text">${formatBeatHtml(bodyText, esc)}</p>
    </div>`

  const pips = list
    .map(
      (_, i) =>
        `<span class="cs-pip${i === step ? ' on' : i < step ? ' done' : ''}" aria-hidden="true"></span>`,
    )
    .join('')

  if (!reply) {
    if (step !== negotiationStep(st, scene)) return
    const openingMods = (scene.axis?.startMods ?? [])
      .filter((m) => step === 0 && evalPred(m.when, st))
      .map((m) => `${m.delta > 0 ? '+' : ''}${m.delta} ${m.reason}`)
    const pull = beat.pull ?? -1
    axisScore = negotiationBeforeAnswer(st, scene)
    axisDelta = pull
    const spkShort = (speaker?.name ?? beat.speakerLabel ?? 'THE ROOM').split(' ')[0].toUpperCase()
    const pullTag = pull < 0 ? `${pull} ${spkShort} PRESSES` : pull > 0 ? `+${pull} OPENING` : 'HOLDING LINE'
    axisNote = [...openingMods, pullTag].join(' · ')
    if (pull < 0) crisisPulse(axisScore <= -2)

    const legal = visiblePrompts(CONTENT, st)
    const available = beat.displayOrder.filter(i => legal.includes(i))

    const gridCls = available.length === 3 ? 'cs-grid cs-grid-3' : 'cs-grid cs-grid-2'
    const buttons = available
      .map(
        (origIdx, visIdx) => `<button class="cs-choice cs-confront-btn cs-crisis-choice" data-ci="${origIdx}" data-key="${visIdx + 1}">
          <span class="cs-num">${visIdx + 1}</span>
          <span class="cs-choice-body">
            <span class="c-label">${esc(beat.prompts[origIdx].label)}</span>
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
    // The saved prompt identifies the same credit on a reload. Effects run only on pick.
    axisDelta = reply.swing ?? 1
    if (reply.leverageTag && axisDelta > 0) axisNote = `+${axisDelta} ${reply.leverageTag}`
    else if (axisDelta >= 2) axisNote = `+${axisDelta} STRONG PUSH`
    else if (axisDelta === 1) axisNote = '+1 HELD GROUND'
    else if (axisDelta < 0) axisNote = `${axisDelta} LOST GROUND`
    else axisNote = 'EVEN GROUND'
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
  if (swing < 0) crisisPulse(axisScore <= -2)

  refreshRail()
  const shell = document.querySelector('.drama-shell')
  if (shell) shell.classList.toggle('tension-hot', tensionNow())
  if (confrontStep === 0) {
    transcript.push({ kind: 'scene', title: scene.title, prose: scene.leadIn })
  }
  transcript.push(
    { kind: 'scene', speakerName: beat.speaker ? CONTENT.characters[beat.speaker]?.name : beat.speakerLabel, prose: beat.prose },
    { kind: 'you', text: p.label, pills },
    { kind: 'outcome', prose: p.reply },
  )
  persist()

  const toasts: MemoryToast[] = []
  if (p.flash) {
    toasts.push({ who: p.replySpeaker ?? beat.speaker, headline: p.flash, tone: p.flashTone ?? 'warn' })
  }
  if (!toasts.length && fxToasts.length) toasts.push(...fxToasts)
  if (toasts.length || pills.length) pushDramaToasts(toasts, pills)

  showConfrontationBeat(confrontStep, p)
}

function finishConfrontation(): void {
  confrontStep = -1
  confrontDoneScene = dramaSceneId
  const fresh = liveScene(dramaSceneId)
  const speaker = fresh.speaker ? CONTENT.characters[fresh.speaker] : null
  dramaBeats = buildSceneBeats({ ...fresh, leadIn: undefined, confrontation: undefined }, speaker, placeOf(dramaSceneId))
  showDramaBeat(0)
}

function advanceConfrontation(): void {
  if (confrontStep < 0 || confrontPhase !== 'reply') return
  const scene = liveScene(dramaSceneId)
  const list = scene.confrontation ?? []
  if (confrontStep + 1 < list.length) {
    showConfrontationBeat(confrontStep + 1)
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
    (!scene.confrontation?.length || hasPendingConfrontation) &&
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
    applyStakesShell(scene)
    showConfrontationBeat(answered - 1, beat.prompts[chosen])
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
  warmArt()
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

function choose(index: number): void {
  if (st.phase !== 'playing' || dramaLocked) return
  if (!LOCAL_LIFE && isGated()) {
    renderFilingGate()
    return
  }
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

  transcript.push({
    kind: 'scene',
    title: negotiated ? undefined : scene.title,
    speakerName: scene.speaker ? CONTENT.characters[scene.speaker]?.name : 'THE WORLD',
    prose: scene.prose,
    leadIn: negotiated ? undefined : scene.leadIn,
  })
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
  }
  const committed = st
  const advance = (): void => {
    if (st !== committed || !isPlayRoute()) return
    dramaLocked = false
    if (st.phase === 'epilogue') {
      renderEpilogue(carry)
      return
    }
    if (!LOCAL_LIFE && isGated()) {
      renderFilingGate()
      return
    }
    const nextId = st.company.queue[0]
    if (liveScene(nextId).kind === 'cutscene') renderPlaying(carry)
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
  if (!LOCAL_LIFE && isGated()) {
    renderFilingGate()
    return
  }
  const sceneId = st.company.queue[0]
  const scene = liveScene(sceneId)
  if (scene.kind === 'cutscene') {
    showCutscene(scene, carry)
    return
  }
  renderDramaPlaying(carry)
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
  let artSwapN = 0
  const setArt = (id?: string): void => {
    const src = id ? artUrl(id) : ''
    if (!src || src === curArt || !vis.isConnected) return
    curArt = src
    const n = ++artSwapN
    const target = hid
    const prev = vis
    target.classList.remove('drift-a', 'drift-b')
    target.src = src
    target.decode().then(
      () => {
        if (n !== artSwapN || !target.isConnected) return
        const driftCls = driftToggle++ % 2 === 0 ? 'drift-a' : 'drift-b'
        if (!reduced) {
          void target.offsetWidth
          target.classList.add(driftCls)
        }
        target.style.opacity = '1' // rises unseen beneath the seated print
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
              if (n !== artSwapN || cineVid.dataset.cur !== vsrc || !cineVid.isConnected) return
              void cineVid.offsetWidth
              cineVid.classList.add(driftCls)
              cineVid.style.opacity = '1'
              void cineVid.play().catch(() => {})
            }
          }
        }
        window.setTimeout(
          () => {
            if (n !== artSwapN || !prev.isConnected) return
            prev.style.opacity = '0' // the seated print lifts away
            ;[vis, hid] = [target, prev]
          },
          reduced ? 0 : 460,
        )
      },
      () => {
        if (n === artSwapN) target.style.opacity = '0' // failed print: keep the seated frame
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
    showConfrontationBeat(0)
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
        void ritualConfirm({ kicker: 'POINT OF NO RETURN', title: 'Seal this choice?', body: action, yes: 'Seal it' }, cancelHold)
          .then((go) => { if (go && choice.isConnected) choose(Number(choice.dataset.i)) })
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
  if (!LOCAL_LIFE && (target.closest('#navHome') || target.closest('#actHome'))) {
    goHome()
    return
  }
  if (!LOCAL_LIFE && target.closest('#actConnect')) {
    document.getElementById('coPanel')?.setAttribute('hidden', '')
    renderConnect(
      () => render(),
      () => void enterPlay(),
    )
    return
  }
  if (!LOCAL_LIFE && target.closest('#actLogout')) {
    void logout()
    return
  }
  if (target.closest('#actSurrender')) {
    if (st.phase === 'playing') {
      void (async () => {
        const go = await ritualConfirm({
          kicker: 'THE RECEIVERS',
          title: 'DECLARE BANKRUPTCY',
          body: YEAR_ONE ? 'Close HYPERCHUTE and end this run? You can play again after reading the report.' : `Wind down ${chapterTitle(st.company.id)}, Inc.? The receivers take everything. The bankruptcy stays on your record and your biography continues.`,
          yes: 'Declare it',
          no: 'Keep fighting',
          danger: true,
        }, cancelHold)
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
    void ritualConfirm({ kicker: 'DEV TOOLS', title: 'RESTART THE LIFE', body: 'Overwrite this biography with a fresh life?', yes: 'Overwrite it', danger: true }, cancelHold).then((go) => {
      if (!go) return
      document.getElementById('coPanel')?.setAttribute('hidden', '')
      startNewLife()
    })
    return
  }
  if (DEV_TOOLS() && target.closest('#actDevSkip') && st.phase === 'playing') {
    const endings = CONTENT.chapters[st.company.id].endings
    const best = endings.find((e) => e.kind === 'triumph') ?? endings[0]
    void ritualConfirm({ kicker: 'DEV TOOLS', title: 'SKIP CHAPTER', body: `Close ${st.company.id.toUpperCase()} with "${best.title}" and move on?`, yes: 'Close it', danger: true }, cancelHold).then((go) => {
      if (!go || st.phase !== 'playing') return
      document.getElementById('coPanel')?.setAttribute('hidden', '')
      st = reduce(CONTENT, st, { t: 'devSkip', ending: best.id })
      persist()
      refreshRail()
      renderEpilogue()
    })
    return
  }
  if (target.closest('.cs-split')) {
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
          showConfrontationBeat(0)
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
  if (!tk && st?.phase === 'playing') {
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
        showConfrontationBeat(0)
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
    if (ctas.length === 1 && !tk.querySelector('#switchLife, #wlBegin, #gateSign, #payBtn, #selfClaimBtn')) {
      e.preventDefault()
      ctas[0].click()
    }
    return
  }
  e.preventDefault() // story mode: space never scrolls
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
    showConfrontationBeat(0)
    return
  }
  const bridgeBtn = document.querySelector<HTMLElement>('#csContinue, #csChoices .cs-continue:not(.locked)')
  if (bridgeBtn) {
    markAdvanceHintSeen()
    bridgeBtn.click()
  }
})

function takeover(inner: string, cls = ''): void {
  const el = document.createElement('div')
  el.className = `takeover${cls ? ` ${cls}` : ''}`
  el.innerHTML = `<div class="takeover-inner">${inner}</div>`
  app.appendChild(el)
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
  if (YEAR_ONE && c.weeks >= 51) return 'YEAR ONE COMPLETE'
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
  if (!session || LOCAL_LIFE || paidCents === null) return Promise.resolve()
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
  if (!isEntitled()) {
    renderFilingGate()
    return
  }
  if (st.chapter + 1 >= CHAPTERS.length) {
    // The last company's interlude still plays — the years after, then the record closes.
    const inter = chapterClose().ending.interlude
    const close = (): void => {
      st = reduce(CONTENT, st, { t: 'foundNext' })
      persist()
      if (!YEAR_ONE) renderComplete()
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
  const pro = (nextCh?.prologue ?? []).map((p) => ({
    kicker: p.kicker,
    title: p.title,
    prose: p.prose,
    art: p.art,
    bg: p.bg,
    score: nextCh?.score,
  }))
  const playPrologue = (): void => {
    if (pro.length) showScreens(pro, () => render(), 'Begin →', nextCh?.dateline)
    else render()
  }
  if (inter) {
    showScreens(
      [{ kicker: inter.kicker, title: inter.title, prose: inter.prose, art: inter.art, bg: inter.bg, score: 'film' }],
      playPrologue,
      pro.length ? 'Continue →' : 'Begin →',
    )
  } else {
    playPrologue()
  }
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
  const cta = YEAR_ONE
    ? '<button class="cta" id="next">Play again →</button>'
    : isLast
    ? `<button class="cta" id="next">See how the life ends →</button>`
    : `<button class="cta" id="next">Wire the check — found ${esc(nextChapterName())} →</button>`
  const spanFrom = calendarFor(st.company.foundedEpoch).yearNum
  const spanTo = calendarFor(st.epoch).yearNum
  takeover(`
    <div class="tk-kicker">THE RECORD · ${esc(chapterTitle(c.company))}, INC. · ${spanFrom === spanTo ? spanFrom : spanFrom + '–' + spanTo}</div>
    <h1 class="tk-title rep-outcome">${esc(outcomeLabel(c))}</h1>
    <div class="rep-ending">“${esc(c.ending.title)}”</div>
    <div class="rep-grid">
      <div class="rep-stat"><b>${YEAR_ONE ? c.weeks + 1 : c.weeks}</b><span>WEEKS<br/>LIVED</span></div>
      <div class="rep-stat"><b>${c.stake}%</b><span>${YEAR_ONE ? 'FOUNDER<br/>STAKE' : 'STAKE AT<br/>EXIT'}</span></div>
      <div class="rep-stat"><b>${fmtMoney(c.cash)}</b><span>COMPANY<br/>BALANCE</span></div>
      <div class="rep-stat"><b>${c.cred >= 0 ? '+' : ''}${c.cred}</b><span>CRED</span></div>
      <div class="rep-stat"><b>${c.score}</b><span>FOUNDER<br/>SCORE</span></div>
    </div>
    ${achievementsHtml(c)}
    ${reportCastHtml()}
    ${LOCAL_LIFE || !isEntitled() ? '' : communityShellHtml(c)}
    <div class="tk-actions">${cta}
      ${LOCAL_LIFE || !isEntitled() ? '' : '<a class="tk-link" href="/ledger" target="_blank" rel="noopener">FOUNDERS LEDGER ↗</a>'}
    </div>
  `)
  document.getElementById('next')?.addEventListener('click', YEAR_ONE ? () => startNewLife() : proceedNext)
  if (!LOCAL_LIFE && isEntitled()) void fillCommunity(c)
}

let filmPlayedFor = ''

function showEpilogue(carry?: TransitionCarry): void {
  const c = chapterClose()
  if (!LOCAL_LIFE) void pushChapterClose()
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
    <p class="tk-body">${esc(c.ending.vary?.find(v => evalPred(v.when, st))?.prose ?? c.ending.prose)}</p>
    ${YEAR_ONE ? '' : biographyStrip()}
    <button class="cta" id="record">See the record →</button>
  `)
  document.getElementById('record')?.addEventListener('click', showChapterReport)
}

function renderEpilogue(carry?: TransitionCarry): void {
  // A closed company can have an empty queue or a queued film. Neither is playable.
  cancelHold()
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
    : `<p class="tk-body" style="margin-top:22px">This biography belongs to ${session ? esc(founderLabel(session)) : 'this founder'}. Your decisions are permanent.</p>
       <div class="tk-actions"><button class="cta" id="switchLife">Sign out →</button>
       <a class="tk-link" href="/ledger" target="_blank" rel="noopener">FOUNDERS LEDGER ↗</a>
       <button class="tk-link" id="goHomeBtn">← fate.cx</button></div>`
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
  wireHomeLinks()
}

// ---- routing & account ---------------------------------------------------------
// Web routes on one origin (shares localStorage, Supabase session & wallet perms):
//   /        → always the landing homepage (never hijacked by a save)
//   /play    → always the live game / wallet connect / incorporation gate
//   /ledger  → Founders' Ledger (leaderboard.html)
// Tauri desktop & itch builds (LOCAL_LIFE) bypass marketing and open straight into play.

const INTRO = `2031. You are a first-time founder in a city that runs on rails of other people's machines. You have a garage above a laundromat, a shuttle prototype hanging from its ceiling, and one hundred percent of nothing.`

function isPlayRoute(): boolean {
  if (LOCAL_LIFE) return true
  const p = location.pathname.replace(/\/+$/, '') || '/'
  return p === '/play'
}

function goHome(): void {
  if (LOCAL_LIFE) return
  cancelHold()
  resetStage()
  document.querySelector('.takeover')?.remove()
  if (location.pathname !== '/') history.pushState(null, '', '/')
  renderHome()
}

function goPlay(openConnect = false): void {
  if (!LOCAL_LIFE && !isPlayRoute()) history.pushState(null, '', '/play')
  document.querySelector('.landing')?.remove()
  document.querySelector('.takeover')?.remove()
  if (openConnect && !session) {
    renderConnect(
      () => goHome(),
      () => void enterPlay(),
    )
    return
  }
  void enterPlay()
}

function wireHomeLinks(): void {
  document.querySelectorAll<HTMLElement>('#goHomeBtn, [data-go-home]').forEach((el) => {
    el.addEventListener('click', () => goHome())
  })
}

function signedRowHtml(showHome = true): string {
  const parts: string[] = []
  if (session) {
    parts.push(`SIGNED · ${esc(founderLabel(session))}`)
    parts.push(`<button type="button" class="tk-link" id="wlSwitch">switch founder</button>`)
  }
  if (showHome && !LOCAL_LIFE) {
    parts.push(`<button type="button" class="tk-link" data-go-home>← fate.cx</button>`)
  }
  return parts.length ? `<div class="tk-id tk-meta-row">${parts.join(' <span aria-hidden="true">·</span> ')}</div>` : ''
}

async function logout(toConnect = false): Promise<void> {
  try {
    clearActiveWallet()
    await signOut()
    session = null
    paidCents = null
    if (toConnect && !LOCAL_LIFE) {
      if (!isPlayRoute()) history.pushState(null, '', '/play')
      renderConnect(
        () => goHome(),
        () => void enterPlay(),
      )
      return
    }
    location.href = '/'
  } catch {
    warnSave('Sign-out failed. Check your connection and try again.')
  }
}

function wireLogout(): void {
  document.getElementById('wlOut')?.addEventListener('click', () => void logout(false))
  document.getElementById('wlSwitch')?.addEventListener('click', () => void logout(true))
  wireHomeLinks()
}

function renderHome(): void {
  playRequest++
  dramaLocked = false
  app.innerHTML = ''
  document.querySelector('.takeover')?.remove()
  resetStage()
  let hasProgress = !!session || !!unsavedTrial
  try { hasProgress ||= localStorage.getItem(saveKey(TRIAL_UID)) !== null } catch { /* checked on play */ }
  const signedLabel = session ? founderLabel(session) : undefined
  renderLanding(app, {
    hasProgress, signedLabel,
    onStartFree: () => goPlay(false),
    onSignIn: () => goPlay(!session),
  })
}

/** Local shell (Tauri / itch) title card. Web goes directly from / to /play. */
function renderLocalWelcome(saved: Save | null): void {
  app.innerHTML = ''
  setStage({ mood: 'film', ambience: null, tension: false })
  if (YEAR_ONE) {
    const resume = saved?.st.phase === 'playing'
    takeover(`
      <div class="tk-kicker">STUDIO BUXOR · YEAR ONE</div>
      <img class="tk-art" src="${artUrl('world_garage')}" alt="" />
      <h1 class="tk-title">FATE, INC.</h1>
      <p class="tk-body">${saved
        ? resume ? 'Your next decision is waiting. Pick up where you left off.' : 'Your run has ended. Read your report or start again.'
        : 'Build an aerial delivery company above a laundromat. Get your first orders, negotiate with investors and keep HYPERCHUTE alive for a year.'}</p>
      <button class="cta" id="wlBegin">${saved ? resume ? 'Continue' : 'See your ending' : 'Start Year One'} →</button>
      ${saved && !resume ? '<button class="tk-link" id="wlReplay">Play again</button>' : ''}
      <div class="tk-id">Tap to advance. Hold to seal major decisions. Progress saves on this device.</div>`)
    document.getElementById('wlBegin')!.onclick = () => {
      if (!saved) return startNewLife()
      st = saved.st
      transcript = saved.transcript
      renderedChapter = -1
      render()
    }
    document.getElementById('wlReplay')?.addEventListener('click', () => startNewLife())
    return
  }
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
      <div class="tk-id">One life. This biography is permanent.</div>`)
    document.getElementById('wlContinue')?.addEventListener('click', () => {
      st = saved.st
      transcript = saved.transcript
      renderedChapter = -1
      render()
    })
    return
  }
  takeover(`
    <div class="tk-kicker">A NARRATIVE FOUNDER SAGA</div>
    <h1 class="tk-title">FATE, INC.</h1>
    <p class="tk-body">One life. Three companies. Every scar carries forward.\n\n${INTRO}</p>
    <button class="cta" id="wlBegin">Incorporate →</button>
    <div class="tk-id">${ITCH ? 'The $20 filing fee was paid on itch. One life. What you sign here is permanent.' : 'One life. What you sign here is permanent.'}</div>`)
  document.getElementById('wlBegin')?.addEventListener('click', () => startNewLife())
}

/** Stop before Year Two, or before founding the next company after an early exit. */
function renderFilingGate(): void {
  cancelHold()
  document.querySelector('.takeover')?.remove()
  app.innerHTML = ''
  setStage({ mood: 'film', ambience: null, tension: false })
  if (session) {
    renderInvoice()
    return
  }
  takeover(`
    <div class="tk-kicker">THE FILING FEE</div>
    <h1 class="tk-title">${st.phase === 'epilogue' ? 'START YOUR NEXT COMPANY?' : 'READY FOR YEAR TWO?'}</h1>
    <p class="tk-body">${PASSKEY_FIRST
      ? 'Use a passkey to save your biography. Pay $20 once through Whop or claim a free filing as an eligible holder.'
      : 'Connect a wallet to keep playing. Pay $20 USDC once on Base or claim a free filing with a wallet on the $FATE or Bureaucrats snapshot.'} Your Year One choices carry over.</p>
    <div class="tk-actions">
      <button class="cta" id="gateSign">${PASSKEY_FIRST ? 'Continue with a passkey' : 'Connect wallet'} →</button>
    </div>
    ${signedRowHtml(true)}
    <div class="tk-id">One founder, one life. Three companies. Nothing else to buy, ever.</div>
  `)
  document.getElementById('gateSign')?.addEventListener('click', () => {
    renderConnect(
      () => renderFilingGate(),
      () => void enterPlay(true),
    )
  })
  wireLogout()
}

function readTrialSave(): Save | null {
  return unsavedTrial ?? load(TRIAL_UID)
}

function clearTrialSave(): void {
  unsavedTrial = null
  try { localStorage.removeItem(saveKey(TRIAL_UID)) } catch { /* ignore */ }
}

/** The filing invoice — $20 USDC on Base verified server-side (/api/pay),
 *  1-click auto-waiver for snapshot $FATE wallets, or BTC/alt-wallet claim. */
function renderInvoice(): void {
  document.querySelector('.takeover')?.remove()
  const uid = session?.user.id
  const addr = walletAddress(session)
  const whop = !addr && (PASSKEY_FIRST || RETURNING_PASSKEY)
  const shortAddr = addr ? `${addr.slice(0, 6)}…${addr.slice(-4)}` : ''

  takeover(`
    <div class="tk-kicker">YEAR ONE FREE</div>
    <h1 class="tk-title">THE FILING FEE</h1>
    <p class="tk-body">Pay once to unlock the rest of your biography across all three companies. Your Year One choices carry over.</p>

    <div class="waiver-stamp" id="waiverStamp" hidden>
      <div class="waiver-kicker">★ SNAPSHOT VERIFIED · FILING WAIVED</div>
      <div class="waiver-text">This wallet holds a <b>$FATE</b> snapshot allocation. One free filing — no transfer or second signature required.</div>
      <button type="button" class="cta waiver-cta" id="selfClaimBtn">Claim free filing →</button>
    </div>

    <div class="inv" id="invCard">
      <div class="inv-head">
        <div>
          <div class="inv-label">One life · three companies</div>
          <div class="inv-sub">${whop ? 'One-time filing fee · Whop checkout' : 'One-time filing fee · Studio Buxor treasury'}</div>
        </div>
        <div class="inv-price">
          <b>$20.00</b>
          <span>${whop ? 'USD' : 'USDC · BASE'}</span>
        </div>
      </div>

      ${addr ? `
      <div class="inv-wallet-row">
        <span class="inv-bal" id="invBal">Checking Base USDC balance…</span>
        <button type="button" class="inv-copy" id="invCopy" title="Copy your Base address">Copy ${esc(shortAddr)}</button>
      </div>` : ''}

      <button type="button" class="inv-cta" id="payBtn">${whop ? 'Pay $20 with Whop' : 'Pay 20 USDC on Base'} →</button>
      <div class="inv-stage" id="payStage" aria-live="polite"></div>
      <div class="werr" id="payErr" role="alert"></div>
    </div>

    <button type="button" class="tk-link claim-toggle" id="claimToggle">Hold a Bureaucrat (BTC) or $FATE? Claim free filing →</button>
    <div id="claimHost" hidden></div>
    ${signedRowHtml(true)}
  `)
  wireLogout()

  const errEl = document.getElementById('payErr')!
  const stageEl = document.getElementById('payStage')!
  const payBtn = document.getElementById('payBtn') as HTMLButtonElement | null
  const balEl = document.getElementById('invBal')
  const copyBtn = document.getElementById('invCopy') as HTMLButtonElement | null

  copyBtn?.addEventListener('click', () => {
    if (!addr) return
    void navigator.clipboard?.writeText(addr).then(() => {
      const orig = copyBtn.textContent
      copyBtn.textContent = 'Copied ✓'
      window.setTimeout(() => { if (copyBtn.isConnected) copyBtn.textContent = orig }, 1600)
    }).catch(() => {})
  })

  const finishUnlock = async (): Promise<void> => {
    if (!uid || session?.user.id !== uid || !errEl.isConnected || !isPlayRoute()) return
    await enterPlay(false, true)
  }

  const toggle = document.getElementById('claimToggle') as HTMLButtonElement
  const host = document.getElementById('claimHost')!
  const waiverBtn = document.getElementById('selfClaimBtn') as HTMLButtonElement
  const setBusy = (busy: boolean): void => {
    if (payBtn) payBtn.disabled = busy || (whop && !PASSKEY_FIRST)
    waiverBtn.disabled = toggle.disabled = host.inert = busy
  }

  // Silent snapshot check for the already-verified connected Base wallet.
  if (uid && addr) {
    void checkSelfClaim(uid).then((status) => {
      if (!errEl.isConnected) return
      if (status.eligible) {
        const stamp = document.getElementById('waiverStamp')
        if (stamp) stamp.hidden = false
        const btn = waiverBtn
        btn.addEventListener('click', () => {
          void (async () => {
            setBusy(true)
            btn.textContent = 'Filing waiver…'
            errEl.textContent = ''
            try {
              await claimSelf(uid)
              await finishUnlock()
            } catch (ex) {
              setBusy(false)
              btn.textContent = 'Claim free filing →'
              errEl.textContent = ex instanceof Error ? ex.message : String(ex)
            }
          })()
        })
      }
    })

    // Silent Base USDC balance read.
    void readUsdcBalance(addr).then((bal) => {
      if (!balEl || !balEl.isConnected) return
      if (bal === null) {
        balEl.textContent = 'Pay with native USDC on Base'
        return
      }
      const short = bal < FILING_FEE_USDC
      balEl.classList.toggle('low', short)
      balEl.textContent = short
        ? `Balance: ${fmtUsdc(bal)} USDC — send USDC on Base`
        : `Balance: ${fmtUsdc(bal)} USDC · ready`
    })
  }

  if (whop && !PASSKEY_FIRST && payBtn) {
    payBtn.disabled = true
    payBtn.textContent = 'Whop checkout is closed'
    stageEl.textContent = 'Switch to a wallet to start a new paid biography. Existing purchases stay on the original passkey.'
  } else if (whop && uid && payBtn) {
    payBtn.addEventListener('click', async () => {
      if (payBtn.disabled) return
      setBusy(true)
      errEl.textContent = ''
      try {
        const url = await openWhop(uid)
        if (!payBtn.isConnected || session?.user.id !== uid) return
        if (!url) return await finishUnlock()
        // Keep a pending marker through redirects, reload and browser Back.
        // The webhook alone writes the payment. Never infer payment from a URL.
        localStorage.setItem('fate-checkout-' + uid, 'pending')
        location.assign(url)
      } catch (err) {
        setBusy(false)
        errEl.textContent = err instanceof Error ? err.message : 'Could not open checkout.'
      }
    })
  } else payBtn?.addEventListener('click', async () => {
    if (payBtn.disabled || !uid || !addr) return
    setBusy(true)
    errEl.textContent = ''
    try {
      await payFilingFee(uid, addr, (s) => {
        stageEl.textContent = payBtn.textContent = s
      })
      await finishUnlock()
    } catch (ex) {
      const pending = pendingPayment(uid)
      setBusy(false)
      payBtn.textContent = pending ? 'Retry confirmation' : 'Pay 20 USDC on Base →'
      stageEl.textContent = pending ? 'Transfer submitted. Retry to confirm without sending again.' : ''
      errEl.textContent = ex instanceof Error ? ex.message : String(ex)
    }
  })

  let claimMounted = false
  toggle?.addEventListener('click', () => {
    if (!host || !uid) return
    host.hidden = !host.hidden
    if (!host.hidden && !claimMounted) {
      claimMounted = true
      mountClaimPanel(
        host,
        uid,
        finishUnlock,
        'btc',
        setBusy,
      )
    }
  })
}

let stopWalletWatch: (() => void) | null = null

function renderConnect(onBack: () => void, onDone: () => void, passkey = PASSKEY_FIRST): void {
  stopWalletWatch?.()
  stopWalletWatch = null
  document.querySelector('.takeover')?.remove()
  let busy = false

  const close = (cb: () => void): void => {
    stopWalletWatch?.()
    stopWalletWatch = null
    document.querySelector('.takeover')?.remove()
    cb()
  }

  if (passkey) {
    takeover(`
      <div class="wallet-sheet">
        <div class="tk-kicker">FOUNDER OF RECORD</div>
        <h1 class="ws-title">YOUR PASSKEY</h1>
        <p class="ws-sub">Use your device to save and reopen your biography. Choose your original passkey to recover a paid game.</p>
        <div class="wallet-list">
          ${PASSKEY_FIRST ? '<button class="wallet-opt" id="makeKey">Create a passkey →</button>' : ''}
          <button class="wallet-opt" id="useKey">Sign in with a passkey →</button>
        </div>
        <div class="werr" id="werr" role="alert"></div>
        <div class="ws-foot">
          <button class="tk-link" id="wBack">← Back</button>
          <button class="tk-link" id="useWallet">Resume with wallet</button>
        </div>
      </div>`)
    const sheet = app.querySelector<HTMLElement>('.wallet-sheet')!
    sheet.querySelector<HTMLButtonElement>('#wBack')!.onclick = () => close(onBack)
    sheet.querySelector<HTMLButtonElement>('#useWallet')!.onclick = () => renderConnect(onBack, onDone, false)
    for (const button of sheet.querySelectorAll<HTMLButtonElement>('.wallet-opt')) {
      button.onclick = async () => {
        if (busy) return
        busy = true
        sheet.inert = true
        const message = sheet.querySelector<HTMLElement>('#werr')!
        message.textContent = ''
        try {
          await signPasskey(button.id === 'makeKey')
          session = await getSession()
          if (!session) throw new Error('Sign in again to confirm your passkey.')
          if (sheet.isConnected && isPlayRoute()) close(onDone)
        } catch (err) {
          message.textContent = err instanceof Error && err.name !== 'NotAllowedError' ? err.message : 'Sign-in canceled. Try again.'
        } finally {
          busy = false
          sheet.inert = false
        }
      }
    }
    return
  }
  takeover(`
    <div class="wallet-sheet">
      <div class="ws-head">
        <div class="tk-kicker">SIGN THE PAPERS</div>
        <h1 class="ws-title">CONNECT WALLET</h1>
        <p class="ws-sub">One signature binds your biography to your Base address. No email, no password, no gas.</p>
      </div>
      <div class="wallet-list" id="walletList"></div>
      ${PASSKEY_FIRST || RETURNING_PASSKEY ? '<button type="button" class="tk-link" id="passkeySwitch">Use a passkey</button>' : ''}
      <div class="werr" id="werr" role="alert"></div>
      <div class="ws-foot">
        <button type="button" class="tk-link" id="wBack">← back to fate.cx</button>
        <span class="ws-net"><i class="ws-dot" aria-hidden="true"></i>BASE</span>
      </div>
    </div>
  `)

  const listEl = document.getElementById('walletList')!
  const errEl = document.getElementById('werr')!
  const backBtn = document.getElementById('wBack') as HTMLButtonElement | null

  backBtn?.addEventListener('click', () => close(onBack))

  document.getElementById('passkeySwitch')?.addEventListener('click', () => {
    if (!busy) renderConnect(onBack, onDone, true)
  })
  const drawList = (): void => {
    if (busy || !listEl.isConnected) return
    const all = listWallets()
    const injected = all.filter((w) => w.kind === 'injected')
    const baseOpt = all.filter((w) => w.kind === 'base')

    const renderRow = (w: ReturnType<typeof listWallets>[number]): string => `
      <button type="button" class="wallet-opt${w.kind === 'base' ? ' is-base' : ''}" data-wid="${esc(w.id)}">
        ${w.icon ? `<img class="wicon" src="${esc(w.icon)}" alt="">` : `<span class="wicon wicon-glyph" aria-hidden="true">◈</span>`}
        <span class="wallet-meta">
          <span class="wname">${esc(w.name)}</span>
          <span class="wtag">${esc(w.tag)}</span>
        </span>
        <span class="warrow" aria-hidden="true">→</span>
      </button>`

    listEl.innerHTML = [
      injected.map(renderRow).join(''),
      injected.length ? `<div class="wallet-div"><span>OR CONTINUE WITHOUT AN EXTENSION</span></div>` : '',
      baseOpt.map(renderRow).join(''),
    ].join('')

    listEl.querySelectorAll<HTMLButtonElement>('.wallet-opt').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (busy) return
        const chosen = all.find((w) => w.id === btn.dataset.wid)
        if (!chosen) return
        void (async () => {
          busy = true
          errEl.textContent = ''
          listEl.querySelectorAll<HTMLButtonElement>('.wallet-opt').forEach((b) => { b.disabled = true })
          if (backBtn) backBtn.disabled = true
          btn.classList.add('busy')
          const tagEl = btn.querySelector('.wtag')
          const origTag = tagEl?.textContent ?? ''
          try {
            await connectAndSign(chosen, (msg) => {
              if (tagEl && tagEl.isConnected) tagEl.textContent = msg.toUpperCase()
            })
            session = await getSession()
            if (!session) throw new Error('Could not verify your session. Try again.')
            if (listEl.isConnected && isPlayRoute()) close(onDone)
          } catch (ex) {
            busy = false
            if (!listEl.isConnected) return
            listEl.querySelectorAll<HTMLButtonElement>('.wallet-opt').forEach((b) => { b.disabled = false })
            if (backBtn) backBtn.disabled = false
            btn.classList.remove('busy')
            if (tagEl) tagEl.textContent = origTag
            errEl.textContent = ex instanceof Error ? ex.message : String(ex)
          }
        })()
      })
    })
  }

  drawList()
  stopWalletWatch = onWalletsChanged(drawList)
}

let playRequest = 0

/** Enter /play — loads cloud/local state, adopts trial saves on unlock, or starts fresh. */
async function enterPlay(fromFilingGate = false, requireFiling = false): Promise<void> {
  const request = ++playRequest
  const founder = session?.user.id
  const current = () => request === playRequest && isPlayRoute() && founder === session?.user.id
  try {
    if (LOCAL_LIFE) {
      const saved = load(LOCAL_UID)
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
      renderLocalWelcome(saved)
      return
    }

    if (session) {
      const uid = session.user.id
      const loaded = (await cloudLoad(uid)) as Save | null
      if (!current()) return
      const remote = loaded && validateSave(loaded)
      let local: Save | null = null
      try {
        local = load(uid)
      } catch (error) {
        if (!remote) throw error
        warnSave('The device copy was unreadable. Restored the verified cloud copy.', false)
      }
      let amount = await feeCents(uid)
      if (!current()) return
      if ((PASSKEY_FIRST || RETURNING_PASSKEY) && !walletAddress(session)) {
        const pendingKey = 'fate-checkout-' + uid
        const returned = new URLSearchParams(location.search).get('filing') === 'return'
        if (returned) history.replaceState(null, '', '/play')
        let waiting = returned
        try { waiting ||= !!localStorage.getItem(pendingKey) } catch { /* the return URL also triggers the check */ }
        if (waiting && amount === null) {
          document.querySelector('.takeover')?.remove()
          takeover(`
            <div class="tk-kicker">WHOP CHECKOUT</div>
            <h1 class="tk-title">CHECK YOUR FILING</h1>
            <p class="tk-body">Your choices are saved. If you paid, wait for confirmation and check again. Please do not pay twice.</p>
            <button class="cta" id="checkFiling">Check payment →</button>
            <button class="tk-link" id="cancelFiling">I canceled checkout without paying</button>
            ${signedRowHtml(true)}`)
          wireLogout()
          document.getElementById('checkFiling')!.onclick = () => void enterPlay(true)
          document.getElementById('cancelFiling')!.onclick = () => {
            localStorage.removeItem(pendingKey)
            void enterPlay(true)
          }
          return
        }
        if (amount !== null) {
          try { localStorage.removeItem(pendingKey) } catch { /* payment already verified */ }
        }
      }
      if (amount === null && walletAddress(session) && (await claimPendingPayment(uid))) {
        amount = await feeCents(uid)
        requireFiling = true
      }
      if (!current()) return
      if (requireFiling && amount === null) throw new Error('Filing confirmation is pending. Please retry.')
      paidCents = amount
      if (paidCents !== null) {
        document.querySelector('.takeover')?.remove()
        const committed = pickSave(local, remote) as Save | null
        const best = committed ?? readTrialSave()
        if (best) {
          st = best.st
          transcript = best.transcript
          const stored = persist(best !== remote || remote?.st !== loaded?.st)
          if (!committed && stored) clearTrialSave()
          renderedChapter = -1
          render()
          return
        }
        startNewLife()
        return
      }
      // After connecting from an early exit, keep the player at checkout.
      if (fromFilingGate) {
        renderInvoice()
        return
      }
    } else if (new URLSearchParams(location.search).has('connect')) {
      renderConnect(
        () => goHome(),
        () => {
          history.replaceState(null, '', '/play')
          void enterPlay()
        },
      )
      return
    }
    // Signed-in and anonymous players share the same local Year One save.
    const trial = readTrialSave()
    if (trial) {
      st = trial.st
      transcript = trial.transcript
      renderedChapter = -1
      render()
    } else {
      startNewLife()
    }
  } catch (err) {
    if (!current()) return
    app.innerHTML = ''
    const detail = err instanceof Error && !(err instanceof SyntaxError) ? err.message : 'Please contact dev@fate.cx.'
    takeover(`
      <div class="tk-kicker">BIOGRAPHY UNAVAILABLE</div>
      <p class="tk-body">We couldn’t verify your record. Your progress has been left untouched. ${esc(detail)}</p>
      <div class="tk-actions"><button class="cta" id="retryRecord">Try again</button></div>
      ${signedRowHtml(true)}`)
    document.getElementById('retryRecord')?.addEventListener('click', () => location.reload())
    wireLogout()
  }
}

async function enterRoute(): Promise<void> {
  if (isPlayRoute()) await enterPlay()
  else renderHome()
}

function startNewLife(skipPrologue = false): void {
  warmArt()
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
      if (!YEAR_ONE) renderComplete()
      break
  }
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
    !YEAR_ONE && /metamask|phantom|coinbase|rabby|trust ?wallet|okx|backpack|solflare|keplr|binance|exodus/i.test(msg)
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

if (!LOCAL_LIFE) document.addEventListener('fate-wallet-changed', () => {
  if (session) warnSave('Active wallet changed in your extension. Sign out to switch founders.', false)
})

async function boot(): Promise<void> {
  armCrashScreen()
  igniteOnFirstGesture()
  if (YEAR_ONE) {
    let saved: Save | null = null
    try {
      saved = load(LOCAL_UID)
    } catch {
      warnSave('Could not load a local save. Starting a game will replace it.', false)
    }
    renderLocalWelcome(saved)
    return
  }
  if (!LOCAL_LIFE) {
    initWalletDiscovery()
    if (PASSKEY_FIRST || RETURNING_PASSKEY) {
      // Back from hosted checkout may restore the old, disabled form from bfcache.
      window.addEventListener('pageshow', event => {
        if (event.persisted && isPlayRoute() && session && !walletAddress(session)) void enterPlay()
      })
    }
    window.addEventListener('popstate', () => {
      cancelHold()
      resetStage()
      stopWalletWatch?.()
      stopWalletWatch = null
      document.querySelector('.takeover')?.remove()
      void enterRoute()
    })
    session = await getSession()
  }
  await enterRoute()
}

void boot()
