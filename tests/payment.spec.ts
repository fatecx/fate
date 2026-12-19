import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { BASE_CHAIN_HEX, BASE_USDC } from '../src/shared/config'
import { payFilingFee, pendingPayment } from '../src/app/pay'

const db = vi.hoisted(() => ({
  auth: { getSession: vi.fn(async () => ({ data: { session: { user: { id: 'alice' }, access_token: 'jwt' } } })) },
  from: vi.fn().mockReturnThis(), select: vi.fn().mockReturnThis(), eq: vi.fn().mockReturnThis(),
  maybeSingle: vi.fn(),
}))
const provider = vi.hoisted(() => ({ request: vi.fn() }))
vi.mock('../src/app/cloud', () => ({ supa: db }))
vi.mock('../src/app/wallet', () => ({ resolveProviderFor: async () => provider }))

const address = '0x' + 'a'.repeat(40)
const hash = '0x' + 'b'.repeat(64)
const rpc = vi.fn()

beforeEach(() => {
  vi.clearAllMocks()
  db.maybeSingle.mockResolvedValue({ data: null })
  const storage = new Map()
  vi.stubGlobal('localStorage', {
    setItem: storage.set.bind(storage), getItem: storage.get.bind(storage), removeItem: storage.delete.bind(storage),
  })
  vi.stubGlobal('fetch', rpc)
  provider.request.mockImplementation(async ({ method }) => {
    if (method === 'eth_requestAccounts') return [address]
    if (method === 'eth_chainId') return BASE_CHAIN_HEX
    if (method === 'eth_sendTransaction') return hash
    throw new Error(method)
  })
})
afterEach(() => vi.unstubAllGlobals())

it.each([0, 2000])('does not send after a confirmed %i-cent filing', async amount => {
  db.maybeSingle.mockResolvedValue({ data: { amount } })
  await payFilingFee('alice', address)
  expect(provider.request).not.toHaveBeenCalled()
})

it('stops if adding Base leaves a different chain active', async () => {
  provider.request.mockResolvedValueOnce([address]).mockResolvedValueOnce('0x1')
    .mockRejectedValueOnce({ code: 4902 }).mockResolvedValueOnce(null).mockResolvedValueOnce('0x1')
  await expect(payFilingFee('alice', address)).rejects.toThrow('Switch to Base')
  expect(provider.request).toHaveBeenLastCalledWith({ method: 'eth_chainId' })
  expect(rpc).not.toHaveBeenCalled()
})

it('retries a submitted transfer after a service failure without sending another payment', async () => {
  rpc.mockResolvedValueOnce(Response.json({ error: 'offline' }, { status: 502 }))
    .mockResolvedValueOnce(Response.json({ ok: true }))
  await expect(payFilingFee('alice', address)).rejects.toThrow('offline')
  expect(pendingPayment('alice')).toBe(hash)
  expect(pendingPayment('bob')).toBeNull()
  await payFilingFee('alice', address)
  const transfers = provider.request.mock.calls.filter(([arg]) => arg.method === 'eth_sendTransaction')
  expect(transfers).toHaveLength(1)
  expect(transfers[0][0].params[0]).toMatchObject({ from: address, to: BASE_USDC })
  expect(rpc).toHaveBeenCalledTimes(2)
  for (const [, init] of rpc.mock.calls) expect(JSON.parse(init.body).tx).toBe(hash)
  expect(pendingPayment('alice')).toBeNull()
})

it('recovers the saved hash even with no connected wallet', async () => {
  localStorage.setItem('fate-pending-tx-alice', JSON.stringify({ uid: 'alice', tx: hash }))
  rpc.mockResolvedValueOnce(Response.json({ ok: true }))
  await payFilingFee('alice', address)
  expect(provider.request).not.toHaveBeenCalled()
  expect(pendingPayment('alice')).toBeNull()
})
