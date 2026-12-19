/**
 * /api/passkey — identity without accounts, wallets, or passwords.
 *
 * A passkey (WebAuthn) is the founder's signature: created with a fingerprint
 * at incorporation, presented again to re-enter the biography from any device
 * in the same keychain. One passkey, one life.
 *
 * Each credential maps to one Supabase auth user whose password is
 * HMAC(FATE_AUTH_PEPPER, user_id) — released only after a verified WebAuthn
 * assertion. The browser then runs signInWithPassword; RLS sees a normal user.
 */
import { createHmac, randomBytes, timingSafeEqual } from 'node:crypto'
import {
  generateRegistrationOptions,
  verifyRegistrationResponse,
  generateAuthenticationOptions,
  verifyAuthenticationResponse,
} from '@simplewebauthn/server'
import { createClient } from '@supabase/supabase-js'
import { allowedOrigins, allowedRpIds, applyCors } from './_cors'

const RP_NAME = 'FATE'
const b64u = (b: Uint8Array): string => Buffer.from(b).toString('base64url')

function hmac(key: string, msg: string): string {
  return createHmac('sha256', key).update(msg).digest('base64url')
}

function signChallenge(pepper: string, challenge: string): string {
  const exp = Date.now() + 5 * 60_000
  const sig = hmac(pepper, `chal|${challenge}|${exp}`)
  return `${challenge}.${exp}.${sig}`
}

function readChallenge(pepper: string, token: unknown): string | null {
  if (typeof token !== 'string') return null
  const [challenge, expStr, sig] = token.split('.')
  if (!challenge || !expStr || !sig) return null
  const exp = Number(expStr)
  if (!Number.isFinite(exp) || Date.now() > exp) return null
  const want = hmac(pepper, `chal|${challenge}|${exp}`)
  const a = new Uint8Array(Buffer.from(sig))
  const bb = new Uint8Array(Buffer.from(want))
  if (a.length !== bb.length || !timingSafeEqual(a, bb)) return null
  return challenge
}

export default async function handler(req: any, res: any) {
  if (applyCors(req, res)) return

  const pepper = process.env.FATE_AUTH_PEPPER
  const url = process.env.SUPABASE_URL
  const service = process.env.SUPABASE_SERVICE_ROLE
  if (!pepper || !url || !service) return res.status(500).json({ error: 'server not configured' })
  const admin = createClient(url, service, { auth: { persistSession: false } })

  const rpIds = allowedRpIds()
  const origins = allowedOrigins()
  const body = req.body ?? {}
  const derivedPass = (uid: string): string => hmac(pepper, `pw|${uid}`)
  const emailOf = (credId: string): string => `${hmac(pepper, `em|${credId}`).slice(0, 24).toLowerCase()}@founders.fate.cx`

  try {
    if (body.action === 'regopts') {
      const tag = randomBytes(3).toString('hex')
      const options = await generateRegistrationOptions({
        rpName: RP_NAME,
        rpID: rpIds[0],
        userName: `founder-${tag}`,
        userDisplayName: `Founder ${tag.toUpperCase()}`,
        attestationType: 'none',
        authenticatorSelection: { residentKey: 'required', userVerification: 'required' },
      })
      return res.status(200).json({ options, chal: signChallenge(pepper, options.challenge) })
    }

    if (body.action === 'register') {
      const challenge = readChallenge(pepper, body.chal)
      if (!challenge) return res.status(400).json({ error: 'stale challenge — try again' })
      const verification = await verifyRegistrationResponse({
        response: body.att,
        expectedChallenge: challenge,
        expectedOrigin: origins,
        expectedRPID: rpIds,
        requireUserVerification: true,
      })
      if (!verification.verified || !verification.registrationInfo) {
        return res.status(400).json({ error: 'signature did not verify' })
      }
      const info = verification.registrationInfo
      const credId = info.credential.id
      const pubKey = b64u(info.credential.publicKey)

      const existing = await admin.from('passkeys').select('user_id').eq('cred_id', credId).maybeSingle()
      if (existing.error) return res.status(503).json({ error: 'could not check your signature — try again' })
      if (existing.data) return res.status(409).json({ error: 'this passkey already signs a biography — sign in instead' })

      const email = emailOf(credId)
      const tmpPass = randomBytes(24).toString('base64url')
      const created = await admin.auth.admin.createUser({ email, email_confirm: true, password: tmpPass })
      const uid = created.data.user?.id
      if (!uid) return res.status(502).json({ error: `could not create founder: ${created.error?.message ?? 'unknown'}` })

      const pass = derivedPass(uid)
      const upd = await admin.auth.admin.updateUserById(uid, { password: pass })
      if (upd.error) {
        await admin.auth.admin.deleteUser(uid).catch(() => {})
        return res.status(502).json({ error: `could not bind signature: ${upd.error.message}` })
      }
      const ins = await admin.from('passkeys').insert({
        cred_id: credId,
        user_id: uid,
        public_key: pubKey,
        counter: info.credential.counter ?? 0,
        transports: (body.att?.response?.transports ?? []).join(','),
      })
      if (ins.error) {
        await admin.auth.admin.deleteUser(uid).catch(() => {})
        return res.status(502).json({ error: ins.error.message })
      }
      return res.status(200).json({ email, pass })
    }

    if (body.action === 'authopts') {
      const options = await generateAuthenticationOptions({
        rpID: rpIds[0],
        userVerification: 'required',
      })
      return res.status(200).json({ options, chal: signChallenge(pepper, options.challenge) })
    }

    if (body.action === 'login') {
      const challenge = readChallenge(pepper, body.chal)
      if (!challenge) return res.status(400).json({ error: 'stale challenge — try again' })
      const credId = typeof body.asr?.id === 'string' ? body.asr.id : ''
      const row = await admin.from('passkeys').select('user_id,public_key,counter').eq('cred_id', credId).maybeSingle()
      if (row.error) return res.status(503).json({ error: 'could not read your signature — try again' })
      if (!row.data) return res.status(404).json({ error: 'this passkey has no biography here — create a new one' })
      const verification = await verifyAuthenticationResponse({
        response: body.asr,
        expectedChallenge: challenge,
        expectedOrigin: origins,
        expectedRPID: rpIds,
        requireUserVerification: true,
        credential: {
          id: credId,
          publicKey: new Uint8Array(Buffer.from(row.data.public_key, 'base64url')),
          counter: Number(row.data.counter) || 0,
        },
      })
      if (!verification.verified) return res.status(401).json({ error: 'signature did not verify' })
      const counterUpd = await admin
        .from('passkeys')
        .update({ counter: verification.authenticationInfo.newCounter })
        .eq('cred_id', credId)
      if (counterUpd?.error) console.warn('passkey counter update failed:', counterUpd.error.message)
      return res.status(200).json({ email: emailOf(credId), pass: derivedPass(row.data.user_id) })
    }

    return res.status(400).json({ error: 'unknown action' })
  } catch (err: any) {
    return res.status(502).json({ error: String(err?.message ?? err) })
  }
}
