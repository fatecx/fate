import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import refund from '../api/refund'
import claim from '../api/whop'

const db = vi.hoisted(() => ({
  auth: { getUser: async () => ({ data: { user: { id: 'founder' } } }) },
  from: vi.fn().mockReturnThis(), select: vi.fn().mockReturnThis(), eq: vi.fn().mockReturnThis(),
  delete: vi.fn().mockReturnThis(), maybeSingle: vi.fn(), insert: vi.fn(),
}))
vi.mock('@supabase/supabase-js', () => ({ createClient: () => db }))
const request = { method: 'POST', body: { jwt: 'test', receipt: 'receipt' } }
const response = { setHeader: vi.fn(), status: vi.fn().mockReturnThis(), json: vi.fn() }
const payment = { data: { tx: 'receipt', amount: 2000, chain: 'whop' } }

beforeEach(() => {
  vi.clearAllMocks()
  for (const key of ['WHOP_API_KEY','SUPABASE_URL','SUPABASE_SERVICE_ROLE']) vi.stubEnv(key,'test')
  vi.stubGlobal('fetch',vi.fn())
})
afterEach(() => { vi.unstubAllGlobals(); vi.unstubAllEnvs() })

it('cannot authorize withdrawal from a failed or malformed save read', async () => {
  for (const read of [{error:{}}, {data:{state:{}}}]) {
    db.maybeSingle.mockResolvedValueOnce(payment).mockResolvedValueOnce(read)
    await refund(request,response)
    expect(response.status).toHaveBeenLastCalledWith(503)
  }
  expect(fetch).not.toHaveBeenCalled()
  expect(db.delete).not.toHaveBeenCalled()
})

it('protects filed lives and closed chapters', async () => {
  for (const [flags, completed] of [[{legal_solid:true},[]],[{},[{}]]]) {
    const state = { company:{id:'hyperchute', flags}, ledger:{completed} }
    db.maybeSingle.mockResolvedValueOnce(payment).mockResolvedValueOnce({data:{state}})
    await refund(request,response)
    expect(response.status).toHaveBeenLastCalledWith(409)
  }
  expect(fetch).not.toHaveBeenCalled()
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
  vi.mocked(fetch).mockResolvedValueOnce(new Response('{}'))
  db.delete.mockReturnValueOnce({ eq: async () => ({error:{}}) })
  await refund(request,response)
  expect(response.status).toHaveBeenLastCalledWith(503)
  expect(db.delete).toHaveBeenCalledTimes(1)
  expect(db.from).toHaveBeenLastCalledWith('decisions')
})

it('requires a matching plan and never replaces an existing receipt', async () => {
  vi.mocked(fetch).mockResolvedValueOnce(Response.json({ status:'paid' }))
  await claim(request,response)
  expect(response.status).toHaveBeenLastCalledWith(402)
  vi.mocked(fetch).mockResolvedValueOnce(Response.json({status:'paid',plan_id:'plan_oXvp9t9S4YzeQ'}))
  db.maybeSingle.mockResolvedValueOnce({ data:{user_id:'founder'} })
  await claim(request,response)
  expect(response.status).toHaveBeenLastCalledWith(200)
  expect(db.insert).not.toHaveBeenCalled()
})
