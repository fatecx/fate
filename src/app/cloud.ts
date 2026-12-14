/**
 * Cloud save — one row per founder, the server remembers and does nothing else.
 * The engine stays client-authoritative; this module only stores/restores
 * serialized GameState for a signed-in founder. Identity comes from a passkey
 * (see passkey.ts); guests are never written down.
 */
import { createClient, type Session } from '@supabase/supabase-js'
import type { GameState } from '../engine/types'

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined
const key = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined

export const supa = url && key ? createClient(url, key) : null

export interface SaveBlob {
  st: GameState
  transcript: unknown[]
}

// ---- identity ---------------------------------------------------------------

export async function getSession(): Promise<Session | null> {
  if (!supa) return null
  try {
    return (await supa.auth.getSession()).data.session
  } catch {
    return null
  }
}

export async function signOut(): Promise<void> {
  await flushCloud()
  if (!supa) return
  const { error } = await supa.auth.signOut()
  if (error) throw error
  current = undefined
}

function claims(session: Session): Record<string, unknown> {
  const meta = session.user.user_metadata as Record<string, unknown>
  return (meta?.custom_claims as Record<string, unknown>) ?? {}
}

/** Founder of record, e.g. "FOUNDER Nº 4F2A81C3". Wallet-era sessions keep
 *  their old address label so existing biographies still read as themselves. */
export function founderLabel(session: Session): string {
  const c = claims(session)
  if (typeof c.address === 'string' && c.address) {
    const a = c.address
    return `${a.slice(0, 6)}…${a.slice(-4)}`
  }
  return `FOUNDER Nº ${session.user.id.slice(0, 8).toUpperCase()}`
}

// ---- save transport -----------------------------------------------------------

// Compare against the timestamp we actually read. A stale tab may neither
// replace a newer biography nor resurrect one removed by withdrawal.
let current: { uid: string; version: string | null } | undefined
let pending: { uid: string; save: SaveBlob } | undefined
let timer: ReturnType<typeof setTimeout> | undefined
let writing: Promise<void> | undefined

export async function cloudLoad(uid: string): Promise<SaveBlob | null> {
  if (!supa || (await getSession())?.user.id !== uid) throw new Error('Sign in again to read your biography.')
  await flushCloud()
  const { data, error } = await supa.from('saves').select('state,transcript,updated_at').eq('user_id', uid).maybeSingle()
  if (error || (data && (!data.state?.company || !data.updated_at))) {
    throw new Error('Could not read your biography. Reconnect and retry.')
  }
  current = { uid, version: data?.updated_at ?? null }
  return data ? { st: data.state, transcript: data.transcript ?? [] } : null
}

/** Multiple actions can share one week. On a tie the committed record wins. */
export function pickSave(local: SaveBlob | null, remote: SaveBlob | null): SaveBlob | null {
  if (!local || !remote) return remote ?? local
  const a = local.st
  const b = remote.st
  // Never merge two divergent biographies by taking the longer path.
  if (a.initialSeed !== b.initialSeed) return remote
  if (b.history.some((h, i) => a.history[i]?.scene !== h.scene || a.history[i]?.choice !== h.choice ||
      h.prompts?.some((answer, j) => a.history[i].prompts?.[j] !== answer))) return remote
  for (const [i, row] of b.ledger.completed.entries()) {
    const other = a.ledger.completed[i]
    if (other?.endingId !== row.endingId || other.epoch !== row.epoch ||
        other.interrupted?.scene !== row.interrupted?.scene ||
        other.interrupted?.prompts.join() !== row.interrupted?.prompts.join()) return remote
  }
  const next = a.history[b.history.length]
  const closed = b.ledger.completed.at(-1)
  // Founding the next company takes at least a year. No new choice may
  // be inserted into the week a committed bankruptcy closed the company.
  if (next && closed && next.epoch <= closed.epoch) return remote
  if (b.company.negotiation) {
    const scene = b.company.queue[0]
    const interrupted = a.ledger.completed[b.chapter]?.interrupted
    const answers = interrupted?.scene === scene ? interrupted.prompts
      : next?.scene === scene ? next.prompts
      : a.company.queue[0] === scene ? a.company.negotiation?.prompts : undefined
    if (b.company.negotiation.prompts.some((answer, i) => answers?.[i] !== answer)) return remote
  }
  if (a.revision !== undefined || b.revision !== undefined) {
    return (a.revision ?? a.history.length) > (b.revision ?? b.history.length) ? local : remote
  }
  if (a.epoch !== b.epoch) return a.epoch > b.epoch ? local : remote
  if (a.ledger.completed.length !== b.ledger.completed.length)
    return a.ledger.completed.length > b.ledger.completed.length ? local : remote
  return a.history.length > b.history.length ? local : remote
}

async function drain(): Promise<void> {
  while (pending) {
    const job = pending
    const record = current
    if (!supa || !record || record.uid !== job.uid || (await getSession())?.user.id !== job.uid)
      throw new Error('Session changed. Reload before continuing.')
    const { st, transcript } = job.save
    const updated_at = new Date(Math.max(Date.now(), record.version ? Date.parse(record.version) + 1 : 0)).toISOString()
    const table = supa.from('saves')
    const row = { state: st, transcript, updated_at }
    const query = record.version
      ? table.update(row).eq('user_id', job.uid).eq('updated_at', record.version)
      : table.insert({ ...row, user_id: job.uid })
    const { data, error } = await query.select('updated_at').single()
    if (error || !data?.updated_at) throw new Error('Cloud save failed. Check your connection or reload if playing elsewhere.')
    record.version = data.updated_at
    if (job === pending) pending = undefined
  }
}

export async function flushCloud(): Promise<void> {
  clearTimeout(timer)
  if (!writing) writing = drain().finally(() => { writing = undefined })
  await writing
  if (pending) await flushCloud()
}

function backgroundSave(): void {
  void flushCloud().catch((error) => {
    console.warn(error.message)
    if (typeof document !== 'undefined') document.dispatchEvent(new CustomEvent('fate-save-error', { detail: error.message }))
  })
}

export function cloudPush(save: SaveBlob, uid: string): void {
  if (!supa) return
  if (current?.uid !== uid) throw new Error('Reload to verify this signature.')
  pending = { uid, save: structuredClone(save) }
  clearTimeout(timer)
  timer = setTimeout(backgroundSave, 1500)
}

if (typeof document !== 'undefined') {
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') backgroundSave()
  })
  window.addEventListener('online', backgroundSave)
}

// ---- the public record ---------------------------------------------------------
// Chapter closes write two things beyond the save: a founders-ledger row
// (the leaderboard) and this founder's signature decisions (community stats).
// All numbers come from engine state; the server only counts.

export interface FounderRow {
  user_id: string
  wallet: string
  chain: string
  score: number
  chapters: number
  weeks: number
  endings: string[]
  cohort?: 'human' | 'model'
  model?: string | null
}

/** Upsert this founder's ledger row. Idempotent; safe to call at every epilogue. */
export async function pushFounder(row: Omit<FounderRow, 'user_id' | 'wallet' | 'chain' | 'cohort' | 'model'>): Promise<void> {
  if (!supa) return
  try {
    const session = await getSession()
    if (!session || session.user.id !== current?.uid) return
    await supa.from('founders').upsert({
      user_id: session.user.id,
      wallet: founderLabel(session),
      chain: 'passkey',
      ...row,
      updated_at: new Date().toISOString(),
    })
  } catch {
    /* the ledger is a mirror, never a dependency */
  }
}

/** Record decided scenes for community tallies. First write wins; reruns are ignored. */
export async function pushDecisions(rows: { company: string; scene: string; choice: number }[]): Promise<void> {
  if (!supa || rows.length === 0) return
  try {
    const session = await getSession()
    if (!session || session.user.id !== current?.uid) return
    await supa
      .from('decisions')
      .upsert(
        rows.map((r) => ({ user_id: session.user.id, ...r })),
        { onConflict: 'user_id,company,scene', ignoreDuplicates: true },
      )
  } catch {
    /* non-fatal */
  }
}

/** Aggregate decision counts for a chapter, keyed by scene id. */
export async function fetchDecisionSplit(company: string): Promise<Record<string, { choice: number; n: number }[]>> {
  const out: Record<string, { choice: number; n: number }[]> = {}
  if (!supa) return out
  try {
    const { data } = await supa.rpc('decision_split', { p_company: company })
    for (const row of (data ?? []) as { scene: string; choice: number; n: number }[]) {
      ;(out[row.scene] ??= []).push({ choice: row.choice, n: Number(row.n) })
    }
  } catch {
    /* offline: the record screen simply omits community lines */
  }
  return out
}

/** Filter before applying the limit, even when one cohort owns every top score. */
export async function fetchLeaderboard(limit: number, cohort?: 'human' | 'machine'): Promise<FounderRow[] | null> {
  if (!supa) return null
  try {
    let q = supa
      .from('founders')
      .select('user_id,wallet,chain,score,chapters,weeks,endings,cohort,model')
    if (cohort === 'human') q = q.eq('cohort', 'human')
    if (cohort === 'machine') q = q.eq('cohort', 'model')
    const { data, error } = await q
      .order('score', { ascending: false })
      .order('weeks', { ascending: true })
      .order('user_id')
      .limit(limit)
    if (error) return null
    return (data ?? []) as FounderRow[]
  } catch {
    return null
  }
}

/** One founder's ledger row — for the pinned line beyond the fetch window. */
export async function fetchFounderRow(userId: string): Promise<FounderRow | null> {
  if (!supa) return null
  try {
    const { data } = await supa
      .from('founders')
      .select('user_id,wallet,chain,score,chapters,weeks,endings,cohort,model')
      .eq('user_id', userId)
      .maybeSingle()
    return (data as FounderRow | null) ?? null
  } catch {
    return null
  }
}

/** Golf rank: 1 + how many rows outscore this one, optionally within a cohort. */
export async function founderRank(score: number, cohort?: 'human' | 'machine'): Promise<number | null> {
  if (!supa) return null
  try {
    let q = supa.from('founders').select('user_id', { count: 'exact', head: true }).gt('score', score)
    if (cohort === 'human') q = q.eq('cohort', 'human')
    if (cohort === 'machine') q = q.eq('cohort', 'model')
    const { count } = await q
    return count === null ? null : count + 1
  } catch {
    return null
  }
}
