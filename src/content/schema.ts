/**
 * Content schema — every scene, choice, character, and ending is typed data.
 * Adding story must never require touching engine code; if it does, this
 * schema is wrong.
 */
import type { Effect } from '../engine/effects'
import type { Pred } from '../engine/predicates'
import type { CompanyId, Standing } from '../engine/types'

export type SceneKind = 'scene' | 'bridge' | 'cutscene'

export type StakesLevel = 'crisis' | 'reckoning'

export interface InflectionAxis {
  /** Left pole label at -2 (e.g. 'DEAL LOST', 'REJECTED', 'SHE WALKS'). */
  left: string
  /** Right pole label at +2 (e.g. 'DEAL CLOSED', 'APPROVED', 'SHE STAYS'). */
  right: string
  /** Base starting notch before beat 1 (-1, 0, or +1; default 0). */
  start?: number
  /** Prior-life modifiers that tilt the room before anyone speaks. */
  startMods?: readonly { when: Pred; delta: number; reason: string }[]
}

export interface ConfrontationPrompt {
  /** Spoken reply shown on the button (up to 13 words). */
  label: string
  /** Speaker answering back (defaults to the beat's speaker). */
  replySpeaker?: string
  /** Immediate reaction line in the room — cuts straight into the next beat or final call. */
  reply: string
  /** How far this retort swings the 5-notch Tug-of-War Axis (-2..+2; default +1). */
  swing?: number
  /** Credit shown after using an earned reply (e.g. 'TOMÁS', 'SOFIA', 'RECORD'). */
  leverageTag?: string
  /** Optional predicate gating an earned-leverage response. */
  requires?: Pred
  /** Optional deterministic engine effects applied immediately via the `confront` action. */
  effects?: readonly Effect[]
  /** Optional Telltale memory flash shown as the room reacts. */
  flash?: string
  flashTone?: 'good' | 'bad' | 'warn' | 'neutral'
}

export interface ConfrontationBeat {
  /** Who is speaking on this beat — cuts the left stage to their portrait/frame. */
  speaker?: string
  /** Role of a speaker outside the cast, with no portrait. */
  speakerLabel?: string
  /** Stable screen order. The indices in prompts are permanent save and replay IDs. */
  displayOrder: readonly number[]
  /** Optional scene art override for this beat. */
  art?: string
  /** Optional place/timestamp slate override (e.g. "RICHMOND ST · 5:20 P.M."). */
  place?: string
  /** Short, punchy pressure line inside the room before the player responds. */
  prose: string
  /** How far the opponent's challenge pulls the 5-notch Axis against you (default -1). */
  pull?: number
  /** Legacy unused timer field kept optional for schema compatibility. */
  timerSec?: number
  /** 2–4 spoken retorts (including any earned-leverage prompt gated by `requires`). */
  prompts: readonly ConfrontationPrompt[]
  /** Legacy unused timeout field kept optional for schema compatibility. */
  timeoutIndex?: number
}

export interface PrologueBeat {
  kicker?: string
  title?: string
  prose: string
  /** Widescreen cinematic art id (public/art/{art}.webp) shown above the text. Optional — text always carries the screen. */
  art?: string
  /** Room tone id (src/content/sound.ts AMBIENCE) faded in under this panel of the film. */
  bg?: string
  /**
   * Per-screen conditional overlays (scene cutscenes only), evaluated against
   * live state when the film renders. The FIRST matching variant replaces its
   * listed fields on THIS screen alone, so independent axes vary independently
   * (screen one answers the last decision, screen two remembers the expo).
   * Same LAW as SceneDef.vary: the base screen must be true on every reachable
   * path — variants add presence, never patch holes.
   */
  vary?: readonly { when: Pred; prose?: string; art?: string }[]
}

export interface SceneDef {
  id: string
  kind?: SceneKind // default 'scene'
  title: string
  /** Landmark beats keep their big title in the story column; ordinary scenes show only the speaker kicker. */
  landmark?: boolean
  /**
   * World-card art id (public/art/{art}.webp) shown on the scene card instead
   * of the speaker portrait. Purely presentational — if the file is missing,
   * the sigil renders and play continues (art never blocks).
   */
  art?: string
  /** Cutscene-only: multiple film panels, each with its own art and prose.
   *  When present these play in sequence; `prose` remains the transcript record. */
  screens?: readonly PrologueBeat[]
  /** Era divider label written into the transcript when this cutscene ends (e.g. 'YEAR TWO'). */
  marker?: string
  /**
   * Cutscene-only: resolving this scene jumps the company clock forward to
   * this week of the company's life (no-op if already past it). Narrative
   * compression — the months the cutscene summarizes actually pass.
   */
  skipToWeek?: number
  /**
   * Connective arrival prose — one to three sentences of world texture shown
   * dim above the beat, situating why this scene is happening now. Required
   * (by test) on every dealt scene so arrivals never feel like teleports.
   */
  leadIn?: string
  /**
   * Diegetic room tone id (src/content/sound.ts AMBIENCE). The unit is the
   * place, not the scene — rooms recur the way portraits do. Required (by
   * test) on every non-cutscene Hyperchute scene; cutscenes ride the film bed.
   */
  ambience?: string
  /** Where the scene stands, as the header names it (DELGADO'S LAUNDRY,
   *  SHACKLETON VERGE). Optional: rooms with a literal ambience (garage,
   *  boardroom…) get a default name; author this when the room tone is a
   *  mood (night, crowd, wind, accident) or the place deserves its name. */
  place?: string
  /** Second room layered low under the ambience (src/content/sound.ts
   *  AMBIENCE) — the scene's own seasoning: wind over the rooftop drops,
   *  the crowd outside the suspension hearing. Composition, not clutter. */
  accent?: string
  /** Mood override (src/content/sound.ts MOODS). Rare — moods track acts by
   *  default; this pins a scene that needs different weather. */
  mood?: string
  /** Foley one-shot id (src/content/sound.ts FOLEY) fired as the scene arrives. */
  foley?: string
  /** Authored prose. The LLM render layer decorates later; the game runs on these strings. */
  prose: string
  speaker?: string // character id
  /** Eligibility for random dealing. Omitted = dealt only via goto/enqueue. */
  when?: Pred
  /** Priority scenes deal before the random pool whenever eligible. */
  priority?: boolean
  /** Random-deal weight (default 1). Ignored for priority scenes. */
  weight?: number
  /** If set, once dealt the player has N epochs to answer before lateness penalties. */
  fuseEpochs?: number
  /**
   * High-stakes staging mode:
   * - 'crisis': live Tug-of-War Inflection with 5-notch axis + Hold-to-Seal finale (no countdown timer).
   * - 'reckoning': silent Point-of-No-Return Hold-to-Seal ink stamp with rising tension audio.
   */
  stakes?: StakesLevel
  /** Two-sided 5-notch Tug-of-War Axis configuration for live Inflections. */
  axis?: InflectionAxis
  /** Legacy unused timer fields kept optional for schema compatibility. */
  timerSec?: number
  timeoutChoice?: number
  timeoutLine?: string
  /** For negotiations, play leadIn, then the exchanges, then resolve prose for the final decision. */
  confrontation?: readonly ConfrontationBeat[]
  /**
   * Conditional overlays, evaluated against live state when the scene renders.
   * The FIRST matching variant replaces the listed fields. LAW: the base scene
   * must stand alone on every reachable path — variants ADD presence (June in
   * the room, a fuller shot on the art), they never patch holes. Never write
   * "If June is in the room…" hedges into prose; write a variant.
   */
  vary?: readonly { when: Pred; prose?: string; leadIn?: string; art?: string }[]
  choices: ChoiceDef[]
}

export interface ChoiceDef {
  label: string
  requires?: Pred
  effects: readonly Effect[]
  /** Immediate outcome prose shown after choosing. */
  result?: string
  /** Foley one-shot id fired as this choice resolves (the pen on the paper). */
  foley?: string
  /** Follow-on scene id, played next. */
  goto?: string
}

export type EndingKind = 'triumph' | 'sale' | 'noble' | 'disgrace' | 'transformation' | 'ousted' | 'ruin'

export interface EndingDef {
  id: string
  title: string
  kind: EndingKind
  prose: string
  /** World-card art id (public/art/{art}.webp) shown on the epilogue screen. */
  art?: string
  /** Full-screen film beats played the moment the chapter closes with this
   *  ending, before the epilogue card. Reserved for world-scale exits (IPO). */
  screens?: readonly PrologueBeat[]
  /** Picture-score mood id for `screens`. Omitted = the generic film bed. */
  score?: string
  scoreBonus: number
  /** Years skipped between this ending and the next chapter's opening. */
  skipYears?: number
  /** Full-screen interlude: what you did with those years. */
  interlude?: PrologueBeat
}

/** A marquee decision the whole player base gets measured on ("94% of
 *  founders grounded the fleet"). Points at one authored choice. */
export interface SignatureDef {
  scene: string
  choice: number
  /** Past-tense verb phrase completing "N% of founders …". */
  text: string
}

/** Deterministic end-of-chapter badge, evaluated against final true state. */
export interface AchievementDef {
  id: string
  title: string
  desc: string
  when: Pred
}

export interface ChapterDef {
  id: CompanyId
  title: string
  tagline: string
  /** One-line plain description of the startup — under the name in the company dropdown, above the dates. */
  blurb?: string
  entry: string // scene id — always queued first, ignores `when`
  /** Enqueued when treasury <= 0; its choices either rescue or end the chapter. */
  insolvency: string
  /** Enqueued when stress hits 100; rest, white-knuckle, or walk away. A second 100 collapses the chapter. */
  burnout: string
  opening: { treasury: number; burn: number; revenue: number }
  /** Full-screen beats shown before the first scene of the chapter. */
  prologue?: readonly PrologueBeat[]
  /** Establishing card before the prologue — film-style place/year, one line
   *  per \n (first line small, rest large). Fades in and out; never skippable. */
  dateline?: string
  /** Picture-score mood id (src/content/sound.ts MOODS, film: true) for the
   *  chapter prologue. Omitted = the generic film bed. */
  score?: string
  scenes: readonly SceneDef[]
  endings: readonly EndingDef[]
  /** The score's eras — evaluated in order, first matching predicate names the
   *  era mood; none matching = 'build'. Landmark SceneDef.mood overrides win
   *  over eras. Music moves on time and drama, never per scene. */
  eras?: readonly { when: Pred; mood: string }[]
  /** Community-stat decisions surfaced on the chapter record screen. */
  signatures?: readonly SignatureDef[]
  /** Badges evaluated when the chapter closes. */
  achievements?: readonly AchievementDef[]
}

export interface CharacterDef {
  id: string
  name: string
  role: string
  blurb: string
  /** Engine-inert; the consult mechanic reads it when that layer ships. */
  hiddenTrait: string
}

export interface Content {
  characters: Record<string, CharacterDef>
  chapters: Record<CompanyId, ChapterDef>
}
