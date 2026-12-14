import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import refund from '../api/refund'
import claim from '../api/whop'
import { CONTENT } from '../src/content/world'
import { newGame, reduce } from '../src/engine/reduce'

const db = vi.hoisted(() => ({
  auth: { getUser: async () => ({ data: { user: { id: 'founder' } } }) },
  from: vi.fn().mockReturnThis(), select: vi.fn().mockReturnThis(), eq: vi.fn().mockReturnThis(),
  delete: vi.fn().mockReturnThis(), maybeSingle: vi.fn(), insert: vi.fn(),
}))
vi.mock('@supabase/supabase-js', () => ({ createClient: () => db }))
const request = { method: 'POST', body: { jwt: 'test', receipt: 'receipt' } }
const response = { setHeader: vi.fn(), status: vi.fn().mockReturnThis(), json: vi.fn() }
const payment = { data: { tx: 'receipt', amount: 2000, chain: 'whop' } }
const paid = { id: 'receipt', status: 'paid', substatus: 'succeeded', variant_id: 'plan_oXvp9t9S4YzeQ',
  total: { amount: '20.00', currency: 'usd' } }
const refunded = { ...paid, substatus: 'refunded' }

beforeEach(() => {
  vi.clearAllMocks()
  for (const key of ['WHOP_API_KEY','SUPABASE_URL','SUPABASE_SERVICE_ROLE']) vi.stubEnv(key,'test')
  vi.stubGlobal('fetch',vi.fn())
})
afterEach(() => { vi.unstubAllGlobals(); vi.unstubAllEnvs() })

it('cannot authorize withdrawal from a failed or malformed save read', async () => {
  const state = newGame(CONTENT, 7)
  for (const read of [
    {error:{}}, {data:{state:{}}}, {data:{state:{...state, company:{flags:{}}}}},
    {data:{state:{...state, history:null}}}, {data:{state:{...state, phase:'complete'}}},
  ]) {
    db.maybeSingle.mockResolvedValueOnce(payment).mockResolvedValueOnce(read)
    await refund(request,response)
    expect(response.status).toHaveBeenLastCalledWith(503)
  }
  expect(fetch).not.toHaveBeenCalled()
  expect(db.delete).not.toHaveBeenCalled()
})

it('protects filed lives and closed chapters', async () => {
  const start = newGame(CONTENT, 7)
  const closed = reduce(CONTENT, start, {t:'surrender'})
  const terms = newGame(CONTENT, 7)
  terms.company.queue = ['h_tomas_terms']
  const filed = [0, 1, 2].map(index => reduce(CONTENT, terms, {t:'choose', index}))
  const missingFlags = structuredClone(filed[0])
  missingFlags.company.flags = {}
  missingFlags.company.seen = []
  for (const state of [closed, reduce(CONTENT, closed, {t:'foundNext'}), ...filed, missingFlags]) {
    db.maybeSingle.mockResolvedValueOnce(payment).mockResolvedValueOnce({data:{state}})
    await refund(request,response)
    expect(response.status).toHaveBeenLastCalledWith(409)
  }
  expect(fetch).not.toHaveBeenCalled()
})

it('allows a verified withdrawal while the first company is still unstamped', async () => {
  const state = newGame(CONTENT, 7)
  db.maybeSingle.mockResolvedValueOnce(payment).mockResolvedValueOnce({data:{state}})
  vi.mocked(fetch).mockResolvedValueOnce(Response.json(refunded))
  await refund(request,response)
  expect(response.status).toHaveBeenLastCalledWith(200)
  expect(db.delete).toHaveBeenCalledTimes(4)
})

it('does not erase the record for an ambiguous processor error', async () => {
  db.maybeSingle.mockResolvedValueOnce(payment).mockResolvedValueOnce({data:null})
  vi.mocked(fetch).mockImplementation(async () => new Response('already processing, cannot be refunded',{ status:400 }))
  await refund(request,response)
  expect(response.status).toHaveBeenLastCalledWith(502)
  expect(db.delete).not.toHaveBeenCalled()
})

it('retains the receipt when cleanup fails and surfaces the failure', async () => {
  db.maybeSingle.mockResolvedValueOnce(payment).mockResolvedValueOnce({data:null})
  vi.mocked(fetch).mockResolvedValueOnce(Response.json(refunded))
  db.delete.mockReturnValueOnce({ eq: async () => ({error:{}}) })
  await refund(request,response)
  expect(response.status).toHaveBeenLastCalledWith(503)
  expect(db.delete).toHaveBeenCalledTimes(1)
  expect(db.from).toHaveBeenLastCalledWith('decisions')
})

it('requires a matching plan and never replaces an existing receipt', async () => {
  vi.mocked(fetch).mockResolvedValueOnce(Response.json({ ...paid, variant_id:'other' }))
  await claim(request,response)
  expect(response.status).toHaveBeenLastCalledWith(402)
  vi.mocked(fetch).mockResolvedValueOnce(Response.json(paid))
  db.maybeSingle.mockResolvedValueOnce({ data:{user_id:'founder'} })
  await claim(request,response)
  expect(response.status).toHaveBeenLastCalledWith(200)
  expect(db.insert).not.toHaveBeenCalled()
})

it('records the verified filing in cents, including discounts and waivers', async () => {
  for (const [body, amount] of [
    [paid, 2000],
    [{ ...paid, total: { amount:'9.75', currency:'usd' } }, 975],
    [{ ...paid, total: { amount:'0.00', currency:'usd' } }, 0],
    [{ id:'receipt', status:'paid', plan:{ id:paid.variant_id }, total:10, currency:'usd' }, 1000],
  ] as const) {
    vi.mocked(fetch).mockResolvedValueOnce(Response.json(body))
    db.maybeSingle.mockResolvedValueOnce({ data:null })
    db.insert.mockResolvedValueOnce({})
    await claim(request,response)
    expect(fetch).toHaveBeenLastCalledWith('https://api.whop.com/api/v1/payments/receipt',expect.anything())
    expect(response.status).toHaveBeenLastCalledWith(200)
    expect(db.insert).toHaveBeenLastCalledWith(expect.objectContaining({ amount }))
  }
})

it('cannot open a game with an outstanding, refunded, mismatched or unpriced receipt', async () => {
  for (const fields of [
    { status:'pending' }, { substatus:'refunded' }, { refunded_amount:{amount:'1.00'} },
    { id:'different' }, { total:null }, { total:{amount:'',currency:'usd'} }, { total:{amount:'10',currency:'eur'} },
  ]) {
    vi.mocked(fetch).mockResolvedValueOnce(Response.json({ ...paid, ...fields }))
    await claim(request,response)
    expect(response.status.mock.lastCall?.[0]).toBeGreaterThanOrEqual(400)
  }
  expect(db.insert).not.toHaveBeenCalled()
})

it('keeps the save until the exact receipt has a confirmed full refund, even on retry', async () => {
  for (const [prior, status] of [
    [{ ...paid, substatus:'partially_refunded' },502], [{ ...refunded, id:'other' },502], [refunded,200],
  ] as const) {
    db.maybeSingle.mockResolvedValueOnce(payment).mockResolvedValueOnce({ data:null })
    vi.mocked(fetch).mockResolvedValueOnce(Response.json({})).mockResolvedValueOnce(Response.json(prior))
    await refund(request,response)
    expect(response.status).toHaveBeenLastCalledWith(status)
    expect(db.delete).toHaveBeenCalledTimes(status === 200 ? 4 : 0)
  }
  for (const [, init] of vi.mocked(fetch).mock.calls.filter(([, i]) => i?.method === 'POST')) {
    expect(init?.headers).toMatchObject({ 'Idempotency-Key':'filing-receipt' })
  }
})
