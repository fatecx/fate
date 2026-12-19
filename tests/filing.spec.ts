import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import auth, { issueNonce, parseSiweMessage, verifyNonce } from '../api/auth'
import pay, { sumUsdcTransfers } from '../api/pay'
import claim, { normalizeAddress } from '../api/claim'
import { BASE_USDC, DEFAULT_TREASURY, FILING_FEE_CENTS } from '../src/shared/config'

const USER_ADDR = '0xabcdef0123456789abcdef0123456789abcdef01'
const OTHER_ADDR = '0x1111111111111111111111111111111111111111'
const TX_HASH = '0x' + 'a'.repeat(64)
const TRANSFER_TOPIC = '0xddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef'

function padAddr(addr: string): string {
  return '0x' + addr.toLowerCase().replace(/^0x/, '').padStart(64, '0')
}

function padUint(v: bigint): string {
  return '0x' + v.toString(16).padStart(64, '0')
}

const db = vi.hoisted(() => ({
  auth: {
    getUser: vi.fn(async () => ({
      data: { user: { id: 'founder-1', app_metadata: { address: '0xabcdef0123456789abcdef0123456789abcdef01' } } },
    })),
    admin: {
      createUser: vi.fn(async () => ({ data: { user: { id: 'founder-1' } }, error: null })),
      updateUserById: vi.fn(async () => ({ data: {}, error: null })),
    },
    signInWithPassword: vi.fn(async () => ({
      data: {
        user: { id: 'founder-1', app_metadata: { address: '0xabcdef0123456789abcdef0123456789abcdef01' } },
        session: { access_token: 'tok-access', refresh_token: 'tok-refresh' },
      },
      error: null,
    })),
    refreshSession: vi.fn(),
  },
  from: vi.fn().mockReturnThis(),
  select: vi.fn().mockReturnThis(),
  update: vi.fn().mockReturnThis(),
  eq: vi.fn().mockReturnThis(),
  is: vi.fn().mockReturnThis(),
  maybeSingle: vi.fn(),
  insert: vi.fn(),
}))

const mockVerifyMessage = vi.hoisted(() => vi.fn(async () => true))
const mockGetReceipt = vi.hoisted(() => vi.fn())
const mockBip322Verify = vi.hoisted(() => vi.fn(() => true))

vi.mock('@supabase/supabase-js', () => ({ createClient: () => db }))
vi.mock('viem', async (importOriginal) => {
  const actual = await importOriginal<typeof import('viem')>()
  return {
    ...actual,
    createPublicClient: () => ({ verifyMessage: mockVerifyMessage, getTransactionReceipt: mockGetReceipt }),
    http: () => ({}),
  }
})
vi.mock('viem/chains', () => ({ base: { id: 8453 } }))
vi.mock('../api/_bip322.js', () => ({ verifyBtcSignature: mockBip322Verify }))

function makeRes() {
  return { setHeader: vi.fn(), status: vi.fn().mockReturnThis(), json: vi.fn(), end: vi.fn() }
}

beforeEach(() => {
  vi.clearAllMocks()
  mockVerifyMessage.mockReset().mockResolvedValue(true)
  db.auth.getUser.mockResolvedValue({
    data: { user: { id: 'founder-1', app_metadata: { address: USER_ADDR } } },
  })
  db.auth.admin.createUser.mockResolvedValue({ data: { user: { id: 'founder-1' } }, error: null })
  db.auth.signInWithPassword.mockResolvedValue({
    data: {
      user: { id: 'founder-1', app_metadata: { address: USER_ADDR } },
      session: { access_token: 'tok-access', refresh_token: 'tok-refresh' },
    },
    error: null,
  })
  for (const key of ['FATE_AUTH_PEPPER', 'SUPABASE_URL', 'SUPABASE_SERVICE_ROLE']) {
    vi.stubEnv(key, 'test-secret')
  }
  vi.stubEnv('VERCEL_ENV', 'production')
})

afterEach(() => {
  vi.unstubAllEnvs()
})

describe('/api/auth', () => {
  it('accepts a nonce with z in the base-36 expiry until it expires', () => {
    const now = Date.parse('2026-12-19T07:37:10Z')
    const nonce = issueNonce('pepper', USER_ADDR, now)
    expect(verifyNonce('pepper', USER_ADDR, nonce, now)).toBe(true)
    expect(verifyNonce('pepper', USER_ADDR, nonce, now + 300_001)).toBe(false)
  })

  it('issues and validates alphanumeric HMAC nonces with expiry', () => {
    const now = 1_700_000_000_000
    const nonce = issueNonce('pepper', USER_ADDR, now)
    expect(nonce).toMatch(/^[0-9a-zA-Z]+$/)
    expect(verifyNonce('pepper', USER_ADDR, nonce, now + 1000)).toBe(true)
    expect(verifyNonce('pepper', OTHER_ADDR, nonce, now + 1000)).toBe(false)
    expect(verifyNonce('pepper', USER_ADDR, nonce, now + 6 * 60_000)).toBe(false)
  })

  it('rejects disallowed domains, bad signatures, and returns a session on valid SIWE', async () => {
    const res = makeRes()
    await auth({ method: 'POST', headers: { origin: 'https://fate.cx' }, body: { action: 'nonce', address: USER_ADDR } }, res)
    expect(res.status).toHaveBeenLastCalledWith(200)
    const { message, address } = res.json.mock.lastCall?.[0] as { message: string; address: string }
    const parsed = parseSiweMessage(message)
    expect(parsed?.domain).toBe('fate.cx')
    expect(parsed?.chainId).toBe(8453)

    // Disallowed domain (localhost in production)
    const evil = message.replace('fate.cx wants', 'localhost:5173 wants').replace('https://fate.cx', 'http://localhost:5173')
    await auth({ method: 'POST', headers: { origin: 'https://fate.cx' }, body: { action: 'verify', address, message: evil, signature: '0x1234' } }, res)
    expect(res.status).toHaveBeenLastCalledWith(400)

    // Invalid signature
    mockVerifyMessage.mockResolvedValueOnce(false)
    await auth({ method: 'POST', headers: { origin: 'https://fate.cx' }, body: { action: 'verify', address, message, signature: '0x1234' } }, res)
    expect(res.status).toHaveBeenLastCalledWith(401)

    // Valid signature -> creates user with app_metadata.address and returns session tokens (never password)
    mockVerifyMessage.mockResolvedValueOnce(true)
    await auth({ method: 'POST', headers: { origin: 'https://fate.cx' }, body: { action: 'verify', address, message, signature: '0x1234' } }, res)
    expect(res.status).toHaveBeenLastCalledWith(200)
    expect(db.auth.admin.createUser).toHaveBeenCalledWith(expect.objectContaining({
      app_metadata: { address: USER_ADDR, provider: 'wallet' },
    }))
    const body = res.json.mock.lastCall?.[0] as Record<string, unknown>
    expect(body.access_token).toBe('tok-access')
    expect(body.password).toBeUndefined()
  })
})

describe('/api/pay', () => {
  const validLog = {
    address: BASE_USDC,
    topics: [TRANSFER_TOPIC, padAddr(USER_ADDR), padAddr(DEFAULT_TREASURY)],
    data: padUint(20_000_000n),
  }

  it('sums only matching Base USDC transfers to the treasury', () => {
    const out = sumUsdcTransfers(
      [
        validLog,
        { ...validLog, address: OTHER_ADDR }, // fake token ignored
        { ...validLog, topics: [TRANSFER_TOPIC, padAddr(OTHER_ADDR), padAddr(DEFAULT_TREASURY)] }, // wrong sender tracked separately
      ],
      DEFAULT_TREASURY.toLowerCase(),
      USER_ADDR,
    )
    expect(out.matched).toBe(20_000_000n)
    expect(out.otherSenderMatched).toBe(20_000_000n)
  })

  it('returns 202 while pending, rejects failed/underpaid/wrong-sender/duplicate, and records 20 USDC', async () => {
    const req = { method: 'POST', headers: { origin: 'https://fate.cx' }, body: { jwt: 't', tx: TX_HASH } }
    const res = makeRes()

    // Pending
    db.maybeSingle.mockResolvedValueOnce({ data: null }).mockResolvedValueOnce({ data: null })
    mockGetReceipt.mockRejectedValueOnce(Object.assign(new Error('not found'), { name: 'TransactionReceiptNotFoundError' }))
    await pay(req, res)
    expect(res.status).toHaveBeenLastCalledWith(202)

    // Reverted tx
    db.maybeSingle.mockResolvedValueOnce({ data: null }).mockResolvedValueOnce({ data: null })
    mockGetReceipt.mockResolvedValueOnce({ status: 'reverted', logs: [validLog] })
    await pay(req, res)
    expect(res.status).toHaveBeenLastCalledWith(402)

    // Underpaid (19.99 USDC)
    db.maybeSingle.mockResolvedValueOnce({ data: null }).mockResolvedValueOnce({ data: null })
    mockGetReceipt.mockResolvedValueOnce({ status: 'success', logs: [{ ...validLog, data: padUint(19_990_000n) }] })
    await pay(req, res)
    expect(res.status).toHaveBeenLastCalledWith(402)

    // Wrong sender (front-run attempt)
    db.maybeSingle.mockResolvedValueOnce({ data: null }).mockResolvedValueOnce({ data: null })
    mockGetReceipt.mockResolvedValueOnce({
      status: 'success',
      logs: [{ ...validLog, topics: [TRANSFER_TOPIC, padAddr(OTHER_ADDR), padAddr(DEFAULT_TREASURY)] }],
    })
    await pay(req, res)
    expect(res.status).toHaveBeenLastCalledWith(403)

    // Duplicate tx claimed by someone else
    db.maybeSingle.mockResolvedValueOnce({ data: { user_id: 'other-founder' } })
    await pay(req, res)
    expect(res.status).toHaveBeenLastCalledWith(409)

    // Valid exact 20 USDC
    db.maybeSingle.mockResolvedValueOnce({ data: null }).mockResolvedValueOnce({ data: null })
    mockGetReceipt.mockResolvedValueOnce({ status: 'success', logs: [validLog] })
    db.insert.mockResolvedValueOnce({})
    await pay(req, res)
    expect(res.status).toHaveBeenLastCalledWith(200)
    expect(db.insert).toHaveBeenLastCalledWith(expect.objectContaining({
      user_id: 'founder-1',
      wallet: USER_ADDR,
      chain: 'base',
      asset: 'usdc',
      tx: TX_HASH,
      amount: FILING_FEE_CENTS,
    }))
  })
})

describe('/api/claim', () => {
  it('normalizes Base and Bitcoin addresses and supports 1-click self status/claim', async () => {
    const taproot = 'bc1p' + 'q'.repeat(58)
    expect(normalizeAddress('btc', taproot.toUpperCase())).toEqual({ chain: 'btc', address: taproot })
    expect(normalizeAddress('base', '0x123')).toBeNull()

    const res = makeRes()
    db.maybeSingle.mockResolvedValueOnce({ data: { collection: 'fate', claimed_by: null } })
    await claim({ method: 'POST', headers: { origin: 'https://fate.cx' }, body: { action: 'status', jwt: 't' } }, res)
    expect(res.status).toHaveBeenLastCalledWith(200)
    expect(res.json).toHaveBeenLastCalledWith({ eligible: true, collection: 'fate' })

    // 1-click self claim
    db.maybeSingle
      .mockResolvedValueOnce({ data: null }) // prior payment
      .mockResolvedValueOnce({ data: { collection: 'fate' } }) // atomic update
      .mockResolvedValueOnce({ data: null }) // concurrent payment check
    db.insert.mockResolvedValueOnce({})
    await claim({ method: 'POST', headers: { origin: 'https://fate.cx' }, body: { action: 'self', jwt: 't' } }, res)
    expect(res.status).toHaveBeenLastCalledWith(200)
    expect(db.insert).toHaveBeenLastCalledWith(expect.objectContaining({
      user_id: 'founder-1',
      chain: 'snapshot-base',
      amount: 0,
    }))
  })

  it('finishes an interrupted waiver and keeps the reservation when another confirmation wins', async () => {
    const res = makeRes()
    const req = { method: 'POST', headers: { origin: 'https://fate.cx' }, body: { action: 'self', jwt: 't' } }
    db.maybeSingle
      .mockResolvedValueOnce({ data: null })
      .mockResolvedValueOnce({ data: null })
      .mockResolvedValueOnce({ data: { claimed_by: 'founder-1', collection: 'fate' } })
      .mockResolvedValueOnce({ data: null })
      .mockResolvedValueOnce({ data: { tx: 'allow:base:' + USER_ADDR } })
    db.insert.mockResolvedValueOnce({ error: { code: '23505' } })
    await claim(req, res)
    expect(res.status).toHaveBeenLastCalledWith(200)
    expect(db.insert).toHaveBeenCalledTimes(1)
    expect(db.update).not.toHaveBeenCalledWith({ claimed_by: null, claimed_at: null })
  })

  it('rolls back allowlist on payment insert failure', async () => {
    const res = makeRes()
    db.maybeSingle.mockResolvedValueOnce({ data: { collection: 'fate', claimed_by: null } })
    await claim({ method: 'POST', headers: { origin: 'https://fate.cx' }, body: { action: 'challenge', chain: 'base', address: OTHER_ADDR, jwt: 't' } }, res)
    const { nonce } = res.json.mock.lastCall?.[0] as { nonce: string }

    mockVerifyMessage.mockResolvedValueOnce(true)
    db.maybeSingle
      .mockResolvedValueOnce({ data: null })
      .mockResolvedValueOnce({ data: { collection: 'fate' } })
      .mockResolvedValueOnce({ data: null })
    db.maybeSingle.mockResolvedValueOnce({ data: null })
    db.insert.mockResolvedValueOnce({ error: { message: 'boom' } })
    await claim({ method: 'POST', headers: { origin: 'https://fate.cx' }, body: { action: 'verify', chain: 'base', address: OTHER_ADDR, nonce, signature: '0x1234', jwt: 't' } }, res)
    expect(res.status).toHaveBeenLastCalledWith(502)
    expect(db.update).toHaveBeenLastCalledWith({ claimed_by: null, claimed_at: null })
  })
})
