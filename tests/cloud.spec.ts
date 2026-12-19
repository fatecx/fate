import { beforeEach, describe, expect, it, vi } from 'vitest'
import { CONTENT } from '../src/content/world'
import { newGame, reduce } from '../src/engine/reduce'

const db = vi.hoisted(() => ({
  auth: { getSession: vi.fn(async () => ({ data: { session: { user: { id: 'alice' } } } })) },
  upsert: vi.fn(), from: vi.fn().mockReturnThis(), select: vi.fn().mockReturnThis(), eq: vi.fn().mockReturnThis(),
  update: vi.fn().mockReturnThis(), insert: vi.fn().mockReturnThis(), maybeSingle: vi.fn(), single: vi.fn(),
  order: vi.fn().mockReturnThis(), limit: vi.fn(),
}))
vi.mock('@supabase/supabase-js', () => ({ createClient: () => db }))

beforeEach(() => {
  vi.resetModules()
  vi.clearAllMocks()
  vi.stubEnv('VITE_SUPABASE_URL', 'https://example.invalid')
  vi.stubEnv('VITE_SUPABASE_ANON_KEY', 'test')
})

function save() { return { st: newGame(CONTENT, 7), transcript: ['first'] } }
const stamp = '2026-01-01T00:00:00.000Z'

describe('one biography per signature', () => {
  it('uses action progress for same-week replies and prefers cloud on ties', async () => {
    const { pickSave } = await import('../src/app/cloud')
    const a = save(), b = save()
    expect(pickSave(a,b)).toBe(b)
    a.st.revision = 1
    expect(pickSave(a,b)).toBe(a)
    b.st.revision = 2
    expect(pickSave(a,b)).toBe(b)
  })

  it('distinguishes an empty account from failed save and payment reads', async () => {
    const { cloudLoad } = await import('../src/app/cloud')
    const { feeCents } = await import('../src/app/pay')
    for (const read of [cloudLoad, feeCents]) {
      db.maybeSingle.mockResolvedValueOnce({ error: { message: 'offline' } })
      await expect(read('alice')).rejects.toThrow()
      db.maybeSingle.mockResolvedValueOnce({ data: null })
      expect(await read('alice')).toBeNull()
      await expect(read('bob')).rejects.toThrow()
    }
    db.maybeSingle.mockResolvedValueOnce({ data: { amount: 0 } })
    expect(await feeCents('alice')).toBe(0)
  })

  it('binds writes to the loaded user, snapshots transcripts and checks the prior version', async () => {
    const { cloudLoad, cloudPush, flushCloud } = await import('../src/app/cloud')
    db.maybeSingle.mockResolvedValueOnce({ data: null })
    await cloudLoad('alice')
    const blob = save()
    expect(() => cloudPush(blob,'bob')).toThrow()
    cloudPush(blob,'alice')
    blob.transcript.push('next')
    db.single.mockResolvedValueOnce({ data: { updated_at: stamp } })
    await flushCloud()
    expect(db.insert).toHaveBeenCalledWith(expect.objectContaining({ user_id:'alice', transcript:['first'] }))
    cloudPush(blob,'alice')
    db.single.mockResolvedValueOnce({ data:null, error:{ message:'stale' } })
    await expect(flushCloud()).rejects.toThrow()
    expect(db.eq).toHaveBeenCalledWith('updated_at',stamp)
    expect(db.insert).toHaveBeenCalledTimes(1)
  })

  it('serializes overlapping writes and retains the newest snapshot', async () => {
    const { cloudLoad, cloudPush, flushCloud } = await import('../src/app/cloud')
    db.maybeSingle.mockResolvedValueOnce({ data:null })
    await cloudLoad('alice')
    const blob = save()
    cloudPush(blob,'alice')
    db.single.mockResolvedValue({ data:{ updated_at:stamp } })
    const a = flushCloud()
    blob.transcript.push('second')
    cloudPush(blob,'alice')
    await Promise.all([a,flushCloud()])
    expect(db.insert).toHaveBeenCalledTimes(1)
    expect(db.update).toHaveBeenCalledWith(expect.objectContaining({ transcript:['first','second'] }))
  })
})

it('does not replace a committed negotiation or chapter exit with a longer conflicting path', async () => {
  const { pickSave } = await import('../src/app/cloud')
  const a = save(), b = save()
  a.st.revision = 3
  b.st.revision = 2
  a.st.company.negotiation = { prompts:[1,0] }
  b.st.company.negotiation = { prompts:[2] }
  expect(pickSave(a,b)).toBe(b)
  a.st.company.negotiation = { prompts:[2,0] }
  expect(pickSave(a,b)).toBe(a)
  b.st.ledger.completed.push({company:'hyperchute',endingId:'bankrupt',epoch:0})
  expect(pickSave(a,b)).toBe(b)
})

it('preserves the signed path across a different start or an earlier negotiation fork', async () => {
  const { pickSave } = await import('../src/app/cloud')
  const local = save(), remote = save()
  local.st.revision = 4
  remote.st.revision = 1
  remote.st.initialSeed = 42
  expect(pickSave(local, remote)).toBe(remote)
  remote.st.initialSeed = local.st.initialSeed
  const scene = 'h_june_term'
  const deal = { epoch: 0, scene, choice: 2, label: 'Same deal' }
  local.st.history.push({ ...deal, prompts: [1, 0] })
  remote.st.company.queue = [scene]
  remote.st.company.negotiation = { prompts: [0] }
  expect(pickSave(local, remote)).toBe(remote)
  remote.st.company.negotiation = { prompts: [1] }
  expect(pickSave(local, remote)).toBe(local)
  delete remote.st.company.negotiation
  remote.st.history.push({ ...deal, prompts: [1, 2] })
  expect(pickSave(local, remote)).toBe(remote)
  remote.st.history[0].prompts = [1, 0]
  expect(pickSave(local, remote)).toBe(local)
})

it('keeps an offline surrender after a saved reply, including after starting the next company', async () => {
  const { pickSave } = await import('../src/app/cloud')
  const start = save()
  start.st.company.queue = ['h_june_term']
  const reply = (prompt: number) => reduce(CONTENT, start.st, { t: 'confront', step: 0, prompt })
  const remote = { ...start, st: reply(0) }
  const local = { ...start, st: reduce(CONTENT, remote.st, { t: 'surrender' }) }
  expect(pickSave(local, remote)).toBe(local)
  local.st = reduce(CONTENT, local.st, { t: 'foundNext' })
  expect(pickSave(local, remote)).toBe(local)
  remote.st = reply(1)
  expect(pickSave(local, remote)).toBe(remote)
  remote.st = reduce(CONTENT, remote.st, { t: 'surrender' })
  expect(pickSave(local, remote)).toBe(remote)
})

it('protects a signed bankruptcy when the other tab played longer before closing', async () => {
  const { pickSave } = await import('../src/app/cloud')
  const start = save()
  const remote = { ...start, st: reduce(CONTENT, start.st, { t: 'surrender' }) }
  const next = reduce(CONTENT, start.st, { t: 'choose', index: 0 })
  const local = { ...start, st: reduce(CONTENT, next, { t: 'surrender' }) }
  expect(pickSave(local, remote)).toBe(remote)
  local.st = reduce(CONTENT, remote.st, { t: 'foundNext' })
  local.st = reduce(CONTENT, local.st, { t: 'choose', index: 0 })
  expect(pickSave(local, remote)).toBe(local)
})

it('ranks each cohort before limiting the list and distinguishes errors from empty results', async () => {
  const { fetchLeaderboard } = await import('../src/app/cloud')
  db.limit.mockResolvedValueOnce({data:[]}).mockResolvedValueOnce({error:{}})
  expect(await fetchLeaderboard(21, 'human')).toEqual([])
  expect(db.eq).toHaveBeenCalledWith('cohort','human')
  expect(db.eq.mock.invocationCallOrder[0]).toBeLessThan(db.limit.mock.invocationCallOrder[0])
  expect(await fetchLeaderboard(21, 'machine')).toBeNull()
  expect(db.eq).toHaveBeenLastCalledWith('cohort','model')
})

it('surfaces a failed chapter tally for retry', async () => {
  const { cloudLoad, pushDecisions } = await import('../src/app/cloud')
  db.maybeSingle.mockResolvedValueOnce({ data: null })
  await cloudLoad('alice')
  db.upsert.mockResolvedValueOnce({ error: { message: 'offline' } })
  await expect(pushDecisions([{ company: 'hyperchute', scene: 'h_june_term', choice: 0 }])).rejects.toThrow('Retry sync')
})
