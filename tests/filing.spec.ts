import { createHmac } from 'node:crypto'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import whop from '../api/whop'
import webhook from '../api/whop-webhook'
import claim, { normalizeAddress } from '../api/claim'
import { WHOP_PLAN_ID } from '../src/shared/config'

const db = vi.hoisted(() => ({
  auth: { getUser: vi.fn(async () => ({ data: { user: { id: 'founder-1' } } })) },
  from: vi.fn().mockReturnThis(),
  select: vi.fn().mockReturnThis(),
  update: vi.fn().mockReturnThis(),
  eq: vi.fn().mockReturnThis(),
  is: vi.fn().mockReturnThis(),
  maybeSingle: vi.fn(),
  insert: vi.fn(),
}))

const mockVerifyMessage = vi.hoisted(() => vi.fn(async () => true))
const mockBip322Verify = vi.hoisted(() => vi.fn(() => true))

vi.mock('@supabase/supabase-js', () => ({ createClient: () => db }))
vi.mock('viem', () => ({
  createPublicClient: () => ({ verifyMessage: mockVerifyMessage }),
  http: () => ({}),
}))
vi.mock('viem/chains', () => ({ base: { id: 8453 } }))
vi.mock('bip322-js', () => ({ Verifier: { verifySignature: mockBip322Verify } }))

function makeRes() {
  return { setHeader: vi.fn(), status: vi.fn().mockReturnThis(), json: vi.fn(), end: vi.fn() }
}

const paid = {
  id: 'receipt_1',
  status: 'paid',
  substatus: 'succeeded',
  variant_id: WHOP_PLAN_ID,
  total: { amount: '20.00', currency: 'usd' },
}

beforeEach(() => {
  vi.clearAllMocks()
  db.auth.getUser.mockResolvedValue({ data: { user: { id: 'founder-1' } } })
  for (const key of ['WHOP_API_KEY', 'WHOP_WEBHOOK_SECRET', 'FATE_AUTH_PEPPER', 'SUPABASE_URL', 'SUPABASE_SERVICE_ROLE']) {
    vi.stubEnv(key, key === 'WHOP_WEBHOOK_SECRET' ? 'whsec_dGVzdHNlY3JldGtleQ==' : 'test-secret')
  }
  vi.stubGlobal('fetch', vi.fn())
})

afterEach(() => {
  vi.unstubAllGlobals()
  vi.unstubAllEnvs()
})

describe('/api/whop', () => {
  it('requires a matching plan and never replaces an existing receipt', async () => {
    const req = { method: 'POST', headers: { origin: 'https://fate.cx' }, body: { jwt: 't', receipt: 'receipt_1' } }
    const res = makeRes()
    vi.mocked(fetch).mockResolvedValueOnce(Response.json({ ...paid, variant_id: 'other' }))
    await whop(req, res)
    expect(res.status).toHaveBeenLastCalledWith(402)

    vi.mocked(fetch).mockResolvedValueOnce(Response.json(paid))
    db.maybeSingle.mockResolvedValueOnce({ data: { user_id: 'founder-1' } })
    await whop(req, res)
    expect(res.status).toHaveBeenLastCalledWith(200)
    expect(db.insert).not.toHaveBeenCalled()

    vi.mocked(fetch).mockResolvedValueOnce(Response.json(paid))
    db.maybeSingle.mockResolvedValueOnce({ data: { user_id: 'other-founder' } })
    await whop(req, res)
    expect(res.status).toHaveBeenLastCalledWith(409)
  })

  it('handles duplicate user_id idempotently', async () => {
    const req = { method: 'POST', headers: { origin: 'https://fate.cx' }, body: { jwt: 't', receipt: 'receipt_1' } }
    const res = makeRes()
    vi.mocked(fetch).mockResolvedValueOnce(Response.json(paid))
    db.maybeSingle.mockResolvedValueOnce({ data: null }).mockResolvedValueOnce({ data: { tx: 'older_receipt' } })
    await whop(req, res)
    expect(res.status).toHaveBeenLastCalledWith(200)
    expect(db.insert).not.toHaveBeenCalled()
  })

  it('records the verified filing in cents, including discounts and waivers', async () => {
    const req = { method: 'POST', headers: { origin: 'https://fate.cx' }, body: { jwt: 't', receipt: 'receipt_1' } }
    const res = makeRes()
    for (const [body, amount] of [
      [paid, 2000],
      [{ ...paid, total: { amount: '9.75', currency: 'usd' } }, 975],
      [{ ...paid, total: { amount: '0.00', currency: 'usd' } }, 0],
      [{ id: 'receipt_1', status: 'paid', plan: { id: WHOP_PLAN_ID }, total: 10, currency: 'usd' }, 1000],
    ] as const) {
      vi.mocked(fetch).mockResolvedValueOnce(Response.json(body))
      db.maybeSingle.mockResolvedValueOnce({ data: null }).mockResolvedValueOnce({ data: null })
      db.insert.mockResolvedValueOnce({})
      await whop(req, res)
      expect(res.status).toHaveBeenLastCalledWith(200)
      expect(db.insert).toHaveBeenLastCalledWith(expect.objectContaining({ amount }))
    }
  })

  it('cannot open a game with an outstanding, refunded, mismatched or unpriced receipt', async () => {
    const req = { method: 'POST', headers: { origin: 'https://fate.cx' }, body: { jwt: 't', receipt: 'receipt_1' } }
    const res = makeRes()
    for (const fields of [
      { status: 'pending' },
      { substatus: 'refunded' },
      { refunded_amount: { amount: '1.00' } },
      { id: 'different' },
      { total: null },
      { total: { amount: '', currency: 'usd' } },
      { total: { amount: '10', currency: 'eur' } },
    ]) {
      vi.mocked(fetch).mockResolvedValueOnce(Response.json({ ...paid, ...fields }))
      await whop(req, res)
      expect(res.status.mock.lastCall?.[0]).toBeGreaterThanOrEqual(400)
    }
    expect(db.insert).not.toHaveBeenCalled()
  })
})

describe('/api/whop-webhook', () => {
  function sign(raw: string, id = 'msg_1', ts = String(Math.floor(Date.now() / 1000))) {
    const key = new Uint8Array(Buffer.from('dGVzdHNlY3JldGtleQ==', 'base64'))
    const sig = createHmac('sha256', key).update(`${id}.${ts}.${raw}`).digest('base64')
    return { 'webhook-id': id, 'webhook-timestamp': ts, 'webhook-signature': `v1,${sig}` }
  }

  it('rejects bad or expired signatures and records verified payment.succeeded events', async () => {
    const uid = '11111111-1111-4111-8111-111111111111'
    const raw = JSON.stringify({ type: 'payment.succeeded', data: { ...paid, metadata: { user_id: uid } } })
    const res = makeRes()

    await webhook({ method: 'POST', rawBody: raw, headers: { 'webhook-id': 'msg_1', 'webhook-timestamp': '100', 'webhook-signature': 'v1,bad' } }, res)
    expect(res.status).toHaveBeenLastCalledWith(401)

    await webhook({ method: 'POST', rawBody: raw, headers: sign(raw, 'msg_1', String(Math.floor(Date.now() / 1000) - 600)) }, res)
    expect(res.status).toHaveBeenLastCalledWith(401)

    db.maybeSingle.mockResolvedValueOnce({ data: null }).mockResolvedValueOnce({ data: null })
    db.insert.mockResolvedValueOnce({})
    await webhook({ method: 'POST', rawBody: raw, headers: sign(raw) }, res)
    expect(res.status).toHaveBeenLastCalledWith(200)
    expect(db.insert).toHaveBeenLastCalledWith(expect.objectContaining({ user_id: uid, amount: 2000 }))
  })
})

describe('/api/claim', () => {
  it('normalizes Base and Bitcoin addresses and rejects junk', () => {
    const evm = '0xAbCdEf0123456789aBcDeF0123456789AbCdEf01'
    expect(normalizeAddress('base', ` ${evm} `)).toEqual({ chain: 'base', address: evm.toLowerCase() })
    expect(normalizeAddress('base', '0x123')).toBeNull()
    const taproot = 'bc1p' + 'q'.repeat(58)
    expect(normalizeAddress('btc', taproot.toUpperCase())).toEqual({ chain: 'btc', address: taproot })
    expect(normalizeAddress('btc', 'not-a-btc-address')).toBeNull()
  })

  it('issues challenge, verifies signature, and rolls back allowlist on payment insert failure', async () => {
    const address = '0xabcdef0123456789abcdef0123456789abcdef01'
    const res = makeRes()

    db.maybeSingle.mockResolvedValueOnce({ data: { collection: 'fate', claimed_by: null } })
    await claim({ method: 'POST', headers: { origin: 'https://fate.cx' }, body: { action: 'challenge', chain: 'base', address, jwt: 't' } }, res)
    expect(res.status).toHaveBeenLastCalledWith(200)
    const { nonce } = res.json.mock.lastCall?.[0] as { nonce: string }
    expect(nonce).toBeTruthy()

    // Invalid signature rejected
    mockVerifyMessage.mockResolvedValueOnce(false)
    await claim({ method: 'POST', headers: { origin: 'https://fate.cx' }, body: { action: 'verify', chain: 'base', address, nonce, signature: '0x1234', jwt: 't' } }, res)
    expect(res.status).toHaveBeenLastCalledWith(401)

    // Valid signature + payment insert failure triggers rollback update
    mockVerifyMessage.mockResolvedValueOnce(true)
    db.maybeSingle
      .mockResolvedValueOnce({ data: null }) // prior payment check
      .mockResolvedValueOnce({ data: { collection: 'fate' } }) // atomic allowlist claim
      .mockResolvedValueOnce({ data: null }) // concurrent existing check
    db.insert.mockResolvedValueOnce({ error: { message: 'boom' } })
    await claim({ method: 'POST', headers: { origin: 'https://fate.cx' }, body: { action: 'verify', chain: 'base', address, nonce, signature: '0x1234', jwt: 't' } }, res)
    expect(res.status).toHaveBeenLastCalledWith(502)
    expect(db.update).toHaveBeenLastCalledWith({ claimed_by: null, claimed_at: null })
  })
})
