import { beforeEach, afterEach, expect, it, vi } from 'vitest'
import { Readable } from 'node:stream'
import { createHmac } from 'node:crypto'
import { filingFor, WHOP_ACCOUNT, WHOP_PLAN } from '../api/_whop'
import checkout from '../api/whop'
import webhook from '../api/whop-webhook'

const uid = '00000000-0000-4000-8000-111111111111'
const price = { amount: '20.00', currency: 'usd' }
const paid = {
  id: 'pay_fixture', account_id: WHOP_ACCOUNT, variant_id: WHOP_PLAN, status: 'paid', currency: 'usd',
  total: price, subtotal: price, metadata: { fate_founder: uid },
}
const db = vi.hoisted(() => ({
  auth: { getUser: vi.fn() }, from: vi.fn().mockReturnThis(), select: vi.fn().mockReturnThis(),
  eq: vi.fn().mockReturnThis(), limit: vi.fn().mockReturnThis(), insert: vi.fn(), maybeSingle: vi.fn(),
}))
vi.mock('@supabase/supabase-js', () => ({ createClient: () => db }))
const endpointSecret = 'ws_fixture'
const response = () => ({ setHeader: vi.fn(), status: vi.fn().mockReturnThis(), end: vi.fn(), json: vi.fn() })
beforeEach(() => {
  for (const k of ['WHOP_API_KEY','SUPABASE_URL','SUPABASE_SERVICE_ROLE']) vi.stubEnv(k, 'fixture')
  vi.stubEnv('WHOP_WEBHOOK_SECRET', endpointSecret)
  vi.stubEnv('VITE_FATE_MODE', 'passkey')
  vi.clearAllMocks()
})
afterEach(() => { vi.unstubAllEnvs(); vi.unstubAllGlobals() })

it('requires the correct account, product, founder, currency and settled fee', () => {
  expect(filingFor(paid)).toMatchObject({ user_id: uid, amount: 2000, tx: 'pay_fixture' })
  for (const change of [
    { status: 'open' }, { account_id: 'biz_other' }, { variant_id: 'plan_other' }, { metadata: {} },
    { currency: 'eur' }, { refunded_amount: price }, { substatus: 'partially_refunded' },
    { subtotal: { ...price, amount: '19.99' } }, { total: { ...price, amount: '0.01' } },
    { total: { ...price, amount: 'invalid' } }, { total: { ...price, currency: 'btc' } },
  ]) expect(filingFor({ ...paid, ...change })).toBeNull()
})

it('builds hosted checkout from the session, and never charges a paid founder again', async () => {
  const origin = 'https://www.fate.cx'
  const req = { method: 'POST', headers: { origin }, body: { jwt: 'test', user_id: 'untrusted', price: 0 } }
  const fetcher = vi.fn().mockResolvedValue(Response.json({ id: 'ch_test', purchase_url: 'https://whop.com/checkout/ch_test' }))
  vi.stubGlobal('fetch', fetcher)
  db.auth.getUser.mockResolvedValue({ data: { user: { id: uid } } })
  db.maybeSingle.mockResolvedValueOnce({ data: { user_id: uid } }).mockResolvedValueOnce({ data: null })
  const res = response()
  await checkout(req, res)
  expect(res.status).toHaveBeenCalledWith(200)
  expect(JSON.parse(fetcher.mock.calls[0][1].body)).toEqual({
    account_id: WHOP_ACCOUNT, variant_id: WHOP_PLAN, metadata: { fate_founder: uid },
    redirect_url: origin + '/play?filing=return',
  })
  db.maybeSingle.mockResolvedValueOnce({ data: { user_id: uid } }).mockResolvedValueOnce({ data: { tx: 'previous' } })
  await checkout(req, res)
  expect(res.json).toHaveBeenLastCalledWith({ paid: true })
  vi.stubEnv('VITE_FATE_MODE', 'wallet')
  await checkout(req, res)
  expect(res.status).toHaveBeenLastCalledWith(503)
  expect(fetcher).toHaveBeenCalledTimes(1)
})

async function deliver(valid = true) {
  const body = JSON.stringify({ type: 'payment.succeeded', data: paid })
  const timestamp = String(Math.floor(Date.now() / 1000))
  const signature = createHmac('sha256', valid ? endpointSecret : 'wrong')
    .update(['evt_test', timestamp, body].join('.')).digest('base64')
  const req = Object.assign(Readable.from([body]), {
    method: 'POST', headers: { 'webhook-id': 'evt_test', 'webhook-timestamp': timestamp, 'webhook-signature': 'v1,' + signature },
  })
  const res = response()
  await webhook(req, res)
  return res.status.mock.calls[0][0]
}

it('rejects unsigned fulfillment and handles a repeated delivery after a mode change', async () => {
  vi.stubEnv('VITE_FATE_MODE', 'wallet')
  expect(await deliver(false)).toBe(401)
  expect(db.insert).not.toHaveBeenCalled()
  db.insert.mockResolvedValueOnce({ error: null }).mockResolvedValue({ error: { code: '23505' } })
  expect(await deliver()).toBe(204)
  expect(db.insert).toHaveBeenCalledWith(filingFor(paid))
  db.maybeSingle.mockResolvedValueOnce({ data: { tx: paid.id } }).mockResolvedValueOnce({ data: { tx: 'different' } })
  expect(await deliver()).toBe(204)
  expect(await deliver()).toBe(409)
})
