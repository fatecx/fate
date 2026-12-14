/**
 * Dramatic full-bleed stage — "Wolf Among Us × Citizen Sleeper" play surface.
 *
 * Pure presentation layer over the frozen deterministic engine:
 *  - Splits scene prose into 1-2 sentence visual beats (narration vs dialogue).
 *  - Holds the outgoing scene print during the choice outcome beat, then cuts
 *    cleanly to the incoming scene's risograph frame.
 *  - Surfaces Telltale-style memory toasts from deterministic choice effects.
 */
import type { CharacterDef, SceneDef } from '../content/schema'
import type { Effect } from '../engine/effects'
import type { GameState } from '../engine/types'

export type BeatKind = 'outcome' | 'leadin' | 'narration' | 'dialogue' | 'bridge'

export interface StageBeat {
  kind: BeatKind
  text: string
  /** Art id to display on the full-bleed backdrop for this beat. */
  artId: string | null
  /** True when `artId` is a character portrait rather than a wide scene print. */
  isPortrait: boolean
  /** Cast identity for the frame. Only dialogue gets a speaker badge. */
  speakerId?: string
  speakerName?: string
  speakerRole?: string
  /** Optional week-turn stamp shown above the beat (e.g. "YEAR 1 · WEEK 2 · BANK $140k"). */
  weekStamp?: string
  /** Optional location slate shown when entering a new scene. */
  place?: string | null
}

export interface MemoryToast {
  /** Character id if a portrait badge should accompany the toast. */
  who?: string
  headline: string
  tone: 'good' | 'bad' | 'warn' | 'neutral'
}

export interface TransitionCarry {
  outcome?: string
  prevArtId: string | null
  prevIsPortrait: boolean
  prevSpeakerId?: string
  prevPlace?: string | null
  weekStamp?: string
  weekFiller?: string
}

const ABBREV_END = /\b(?:Mr|Mrs|Ms|Dr|St|Sen|Cmdr|Inc|Jr|Sr|vs|No)\.$/i

/**
 * Split prose into quote-aware sentences so spoken lines ("...") are never
 * torn in half across two visual beats.
 */
export function splitQuoteAwareSentences(raw: string): string[] {
  const text = raw.replace(/\s+/g, ' ').trim()
  if (!text) return []

  const out: string[] = []
  let buf = ''
  let inQuote = false

  for (let i = 0; i < text.length; i++) {
    const ch = text[i]
    buf += ch

    if (ch === '“') {
      inQuote = true
      continue
    }
    if (ch === '”' || (ch === '"' && inQuote)) {
      inQuote = false
      const prev = text[i - 1] ?? ''
      const next = text[i + 1]
      const nextWord = text.slice(i + 1).trimStart()
      // End the sentence after a closing quote if it closed with .!?… and isn't
      // followed by a lowercase dialogue tag ("...?" she asks.)
      if ((prev === '.' || prev === '!' || prev === '?' || prev === '…') && (next === undefined || /\s/.test(next)) && !/^[a-z]/.test(nextWord)) {
        const trimmed = buf.trim()
        if (trimmed) out.push(trimmed)
        buf = ''
      }
      continue
    }
    if (ch === '"') {
      inQuote = true
      continue
    }

    if (inQuote) continue

    const isTerm = ch === '.' || ch === '!' || ch === '?' || ch === '…'
    if (!isTerm) continue

    // Include closing quote/paren right after punctuation
    while (i + 1 < text.length && /[”"')\]\u2019]/.test(text[i + 1])) {
      i++
      buf += text[i]
      if (text[i] === '”' || text[i] === '"') inQuote = false
    }

    const next = text[i + 1]
    if (next !== undefined && !/\s/.test(next)) continue
    if (ch === '.' && ABBREV_END.test(buf.trim())) continue

    const trimmed = buf.trim()
    if (trimmed) out.push(trimmed)
    buf = ''
  }

  const tail = buf.trim()
  if (tail) out.push(tail)
  return out
}

export function hasSpokenQuote(s: string): boolean {
  return /“[^”]{2,}”|"[^"]{2,}"/.test(s)
}

/**
 * Group sentences into bite-sized visual beats:
 *  - Spoken dialogue sentences get their own spotlight beat (never buried in prose).
 *  - Pure narration packs at most ~155 chars (1-2 crisp sentences) per beat.
 */
function chunkProse(
  raw: string,
  baseKind: 'leadin' | 'narration' | 'bridge',
  speaker: CharacterDef | null,
  artId: string | null,
  isPortrait: boolean,
  place?: string | null,
): StageBeat[] {
  const paragraphs = raw
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean)

  const beats: StageBeat[] = []
  const maxNarrationChars = baseKind === 'bridge' ? 210 : 155

  for (const para of paragraphs) {
    const sentences = splitQuoteAwareSentences(para)
    let buf = ''

    const flushBuf = (): void => {
      const t = buf.trim()
      if (!t) return
      beats.push({
        kind: baseKind,
        text: t,
        artId,
        isPortrait,
        speakerId: speaker?.id,
        speakerName: speaker?.name,
        speakerRole: speaker?.role,
        place,
      })
      buf = ''
    }

    for (const s of sentences) {
      const spoken = hasSpokenQuote(s)
      if (spoken && speaker && baseKind !== 'bridge') {
        flushBuf()
        beats.push({
          kind: 'dialogue',
          text: s,
          artId,
          isPortrait,
          speakerId: speaker.id,
          speakerName: speaker.name,
          speakerRole: speaker.role,
          place,
        })
        continue
      }

      if (buf && buf.length + 1 + s.length > maxNarrationChars) {
        flushBuf()
      }
      buf = buf ? `${buf} ${s}` : s
    }
    // Avoid leaving a tiny orphan trailing beat (< 55 chars) when the previous
    // beat is the same narration kind — keeps pacing crisp and punchy.
    const prev = beats[beats.length - 1]
    if (buf && buf.length < 55 && prev && prev.kind === baseKind && prev.text.length + 1 + buf.length <= maxNarrationChars + 55) {
      prev.text = `${prev.text} ${buf.trim()}`
      buf = ''
    } else {
      flushBuf()
    }
  }

  return beats
}

/**
 * Build the complete ordered beat deck for the active scene, optionally
 * prefixed by the outgoing choice's immediate outcome beat (held over the
 * outgoing frame for a true cinematic edit cut).
 */
export function buildSceneBeats(
  scene: SceneDef,
  speaker: CharacterDef | null,
  place: string | null,
  carry?: TransitionCarry | null,
): StageBeat[] {
  const beats: StageBeat[] = []
  const artId = scene.art ?? scene.speaker ?? null
  const isPortrait = !scene.art && !!scene.speaker

  if (carry?.outcome) {
    beats.push({
      kind: 'outcome',
      text: carry.outcome,
      artId: carry.prevArtId ?? artId,
      isPortrait: carry.prevArtId ? carry.prevIsPortrait : isPortrait,
      speakerId: carry.prevSpeakerId,
      place: carry.prevPlace,
      weekStamp: carry.weekStamp,
    })
  }

  const isBridge = scene.kind === 'bridge'

  if (scene.leadIn) {
    // On bridges, merge short leadIn right into the first bridge beat so bridges
    // glide past in 1-2 effortless taps instead of feeling like walls of text.
    if (isBridge) {
      const combined = `${scene.leadIn}\n\n${scene.prose}`
      const bridgeBeats = chunkProse(combined, 'bridge', speaker, artId, isPortrait, place)
      if (carry?.weekStamp && !carry.outcome && bridgeBeats[0]) {
        bridgeBeats[0].weekStamp = carry.weekStamp
      }
      beats.push(...bridgeBeats)
      return beats
    }

    const leadBeats = chunkProse(scene.leadIn, 'leadin', speaker, artId, isPortrait, place)
    // Keep lead-in ultra-snappy: max 1-2 beats
    if (leadBeats.length > 2 && leadBeats.every(b => b.kind === 'leadin')) {
      const merged = leadBeats.slice(1).map((b) => b.text).join(' ')
      leadBeats.splice(1, leadBeats.length - 1, { ...leadBeats[1], text: merged })
    }
    if (carry?.weekStamp && !carry.outcome && leadBeats[0]) {
      leadBeats[0].weekStamp = carry.weekStamp
    }
    beats.push(...leadBeats)
  }

  // Negotiation terms are resolved once both replies have landed.
  if (scene.confrontation?.length) return beats
  const proseBeats = chunkProse(scene.prose, isBridge ? 'bridge' : 'narration', speaker, artId, isPortrait, place)
  if (!scene.leadIn && carry?.weekStamp && !carry.outcome && proseBeats[0]) {
    proseBeats[0].weekStamp = carry.weekStamp
  }
  beats.push(...proseBeats)

  return beats
}

/**
 * Format beat text safely into HTML, visually spotlighting spoken quotes so
 * dialogue leaps off the screen cleanly against stage direction.
 */
export function formatBeatHtml(text: string, esc: (s: string) => string): string {
  const safe = esc(text)
  return safe
    .replace(/“([^”]+)”/g, '<span class="cs-quote">“$1”</span>')
    .replace(/&quot;([^&]{2,})&quot;/g, '<span class="cs-quote">“$1”</span>')
}

function shortCharName(ch: CharacterDef | undefined, fallback: string): string {
  if (!ch) return fallback
  // Keep "Mrs. Delgado" / "Dr. Farrokh" intact when natural; otherwise first name
  const parts = ch.name.split(/\s+/)
  if (/^(Mrs\.|Mr\.|Ms\.|Dr\.|Cmdr\.|Sen\.|Senator|Admiral|Ambassador|Sheikh)$/i.test(parts[0] ?? '') && parts[1]) {
    return `${parts[0]} ${parts[1]}`
  }
  return parts[0] ?? ch.name
}

/**
 * Translate deterministic choice effects into Telltale-style memory toasts
 * ("Mrs. Delgado will remember this.", "Priya now holds 2% of HYPERCHUTE.").
 */
export function buildMemoryToasts(
  effects: readonly Effect[],
  characters: Record<string, CharacterDef>,
  companyName: string,
  after?: GameState,
): MemoryToast[] {
  const toasts: MemoryToast[] = []
  const relDelta = new Map<string, number>()

  for (const fx of effects) {
    if (fx.e === 'rel') {
      relDelta.set(fx.who, (relDelta.get(fx.who) ?? 0) + (fx.aff ?? 0) + (fx.resp ?? 0))
    } else if (fx.e === 'stake' && fx.d > 0) {
      const ch = characters[fx.who]
      const whoName = shortCharName(ch, fx.who)
      const stake = after?.company.capTable.find((s) => s.who === fx.who)?.pct ?? fx.d
      toasts.push({
        who: ch ? fx.who : undefined,
        headline: `${whoName} now holds ${Number(stake.toFixed(1))}% of ${companyName}.`,
        tone: 'warn',
      })
    }
  }

  for (const [who, delta] of relDelta) {
    const ch = characters[who]
    const whoName = shortCharName(ch, who)
    if (delta >= 2) {
      toasts.push({
        who: ch ? who : undefined,
        headline: `${whoName} will remember this.`,
        tone: 'good',
      })
    } else if (delta <= -2) {
      toasts.push({
        who: ch ? who : undefined,
        headline: `${whoName} won’t forget that.`,
        tone: 'bad',
      })
    } else if (delta === 1) {
      toasts.push({
        who: ch ? who : undefined,
        headline: `${whoName} warmed to you.`,
        tone: 'good',
      })
    } else if (delta === -1) {
      toasts.push({
        who: ch ? who : undefined,
        headline: `${whoName} noted your hesitation.`,
        tone: 'bad',
      })
    }
  }

  return toasts.slice(0, 3)
}

/**
 * Resolve which choice index auto-commits when a live Telltale crisis clock
 * burns to zero. Prefers authored `timeoutChoice` when legal; otherwise falls
 * back to the last legal choice so a timer can never deadlock or throw.
 */
export function resolveTimeoutChoiceIndex(scene: SceneDef, legalIndices: readonly number[]): number | null {
  if (!legalIndices.length) return null
  if (scene.timeoutChoice !== undefined && legalIndices.includes(scene.timeoutChoice)) {
    return scene.timeoutChoice
  }
  return legalIndices[legalIndices.length - 1]
}

/**
 * Fog-of-war rule for character dossiers: hidden traits are earned through
 * lived standing (deep trust or an open break), never spoiled on first glance.
 */
export function traitUnlocked(id: string, st: GameState): boolean {
  const r = st.world.rels[id]
  if (!r || !r.met) return false
  if (r.standing === 'ally' || r.standing === 'hostile') return true
  return r.affinity + r.respect >= 5
}

export interface CharacterScar {
  label: string
  tone: 'lost' | 'hostile' | 'departed' | 'estranged'
}

/**
 * Permanent biographical scar stamped onto a character in the Cast drawer
 * when earlier choices killed, broke, alienated, or drove them out.
 */
export function characterScar(id: string, st: GameState): CharacterScar | null {
  const cf = st.company.flags
  const wf = st.world.flags
  const flag = (k: string): boolean => cf[k] === true || wf[k] === true
  if (id === 'jonah' && flag('jonah_dead')) return { label: 'LOST · SHACKLETON', tone: 'lost' }
  if (id === 'father' && flag('father_gone')) return { label: 'PASSED', tone: 'lost' }
  if (id === 'sofia' && flag('sofia_gone')) return { label: 'WALKED OUT', tone: 'departed' }
  if (id === 'farrokh' && flag('farrokh_gone')) return { label: 'BOUGHT OUT', tone: 'departed' }
  if (id === 'farrokh' && flag('farrokh_broken')) return { label: 'CAGED · ESTRANGED', tone: 'estranged' }
  if (id === 'cass' && flag('blamed_cass')) return { label: 'SCAPEGOATED', tone: 'estranged' }
  const rel = st.world.rels[id]
  if (rel?.standing === 'hostile') return { label: 'BURNED BRIDGE', tone: 'hostile' }
  return null
}

/**
 * Pre-choice contractual terms only: cash, equity, revenue, and burn.
 * Stress, cred, and relationship consequences stay hidden until committed so
 * players read people instead of shopping green/red pills.
 */
export function contractualPreview(effects: readonly Effect[]): {
  money: number
  stake: number
  rev: number
  burn: number
} {
  let money = 0
  let stake = 0
  let rev = 0
  let burn = 0
  for (const fx of effects) {
    if (fx.e === 'treasury') money += fx.d
    else if (fx.e === 'stake') stake += fx.d
    else if (fx.e === 'revenue') rev += fx.d
    else if (fx.e === 'burn') burn += fx.d
  }
  return { money, stake, rev, burn }
}
