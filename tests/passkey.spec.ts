import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { createHmac } from 'node:crypto'
import handler from '../api/passkey'

const db = vi.hoisted(() => ({
  from: vi.fn().mockReturnThis(), select: vi.fn().mockReturnThis(), eq: vi.fn().mockReturnThis(),
  update: vi.fn().mockReturnThis(), maybeSingle: vi.fn(),
}))
const verify = vi.hoisted(() => vi.fn())
vi.mock('@supabase/supabase-js', () => ({ createClient: () => db }))
vi.mock('@simplewebauthn/server', () => ({
  generateAuthenticationOptions: async () => ({ challenge:'test' }),
  verifyAuthenticationResponse: verify,
}))

beforeEach(() => {
  vi.clearAllMocks()
  for (const name of ['SUPABASE_URL','SUPABASE_SERVICE_ROLE','FATE_AUTH_PEPPER']) vi.stubEnv(name,'test')
})
afterEach(() => vi.unstubAllEnvs())

async function request(body: Record<string,unknown>) {
  const res = { setHeader:vi.fn(), status:vi.fn().mockReturnThis(), json:vi.fn() }
  await handler({ method:'POST', body },res)
  return { status:res.status.mock.calls[0][0], data:res.json.mock.calls[0][0] }
}

it('keeps the established encoding for returning founders and requires user verification', async () => {
  const { data } = await request({ action:'authopts' })
  db.maybeSingle.mockResolvedValueOnce({data:{ user_id:'example', public_key:'AA', counter:0 }})
  verify.mockResolvedValueOnce({verified:true,authenticationInfo:{newCounter:1}})
  const result = await request({action:'login',chal:data.chal,asr:{id:'fixture'}})
  expect(result.status).toBe(200)
  expect(verify).toHaveBeenCalledWith(expect.objectContaining({requireUserVerification:true}))
  const digest = createHmac('sha256','test').update('pw|example').digest()
  expect(result.data.pass).toBe(Buffer.from(new Uint8Array(digest)).toString('base64url'))
})

it('distinguishes a temporary outage from an unknown founder', async () => {
  const { data } = await request({action:'authopts'})
  db.maybeSingle.mockResolvedValueOnce({error:{message:'offline'}}).mockResolvedValueOnce({data:null})
  for (const status of [503,404]) {
    const response = await request({action:'login',chal:data.chal,asr:{id:'fixture'}})
    expect(response.status).toBe(status)
  }
  expect(verify).not.toHaveBeenCalled()
})
