import { createHmac, randomBytes } from 'node:crypto'
import { createClient } from '@supabase/supabase-js'
import {
  generateAuthenticationOptions, generateRegistrationOptions,
  verifyAuthenticationResponse, verifyRegistrationResponse,
} from '@simplewebauthn/server'
import { allowedOrigins, applyCors } from './_cors.js'

// Each challenge is short lived, bound to the ceremony and origin, and consumed
// atomically. Synced passkeys can legitimately keep their signature counter at 0.
export default async function handler(req: any, res: any) {
  if (applyCors(req, res)) return
  const origin = req.headers?.origin
  if (!allowedOrigins().includes(origin)) return res.status(403).json({ error: 'Invalid sign-in origin.' })
  const rpID = new URL(origin).hostname === 'localhost' ? 'localhost' : 'fate.cx'
  const { SUPABASE_URL: url, SUPABASE_SERVICE_ROLE: service, FATE_AUTH_PEPPER: pepper } = process.env
  const { action, att, asr, challenge } = req.body ?? {}
  const register = action === 'register' || action === 'regopts'
  if (!url || !service || !pepper || !process.env.WHOP_WEBHOOK_SECRET ||
      (register && process.env.VITE_FATE_MODE !== 'passkey')) {
    return res.status(503).json({ error: 'Passkey sign-in is not available.' })
  }
  const admin = createClient(url, service, { auth: { persistSession: false, autoRefreshToken: false } })
  const digest = (value: string) => createHmac('sha256', pepper).update(value).digest('base64url')
  // Keep the original account derivation. Only short-lived session credentials leave this endpoint.
  const email = (id: string) => digest('em|' + id).slice(0, 24).toLowerCase() + '@founders.fate.cx'
  const password = (uid: string) => digest('pw|' + uid)
  const unavailable = () => res.status(503).json({ error: 'Could not open your biography. Try again.' })
  const rejected = () => res.status(401).json({ error: 'Passkey verification failed or expired. Try again.' })
  const ceremony = register ? 'register' : 'login'
  const key = (value: string) => digest([ceremony, origin, value].join('|'))
  try {
    if (action === 'regopts' || action === 'authopts') {
      const tag = randomBytes(4).toString('hex')
      const options = register ? await generateRegistrationOptions({
        rpName: 'FATE, INC.', rpID, userName: 'founder-' + tag, userDisplayName: 'Founder ' + tag,
        attestationType: 'none', authenticatorSelection: { residentKey: 'required', userVerification: 'required' },
      }) : await generateAuthenticationOptions({ rpID, userVerification: 'required' })
      const table = admin.from('passkey_challenges')
      await table.delete().lt('expires_at', new Date().toISOString())
      const issued = await table.insert({ id: key(options.challenge) })
      if (issued.error) return unavailable()
      return res.status(200).json({ options })
    }
    if (!['register', 'login'].includes(action) || typeof challenge !== 'string' ||
        !/^[A-Za-z0-9_-]{20,128}$/.test(challenge)) return rejected()
    const consumed = await admin.from('passkey_challenges').delete().eq('id', key(challenge))
      .gt('expires_at', new Date().toISOString()).select('id').maybeSingle()
    if (consumed.error) return unavailable()
    if (!consumed.data) return rejected()
    const verification = { expectedChallenge: challenge, expectedOrigin: origin, expectedRPID: rpID, requireUserVerification: true }
    let uid: string
    let credId: string
    if (register) {
      const result = await verifyRegistrationResponse({ ...verification, response: att })
      if (!result.verified || !result.registrationInfo) return rejected()
      const credential = result.registrationInfo.credential
      credId = credential.id
      const created = await admin.auth.admin.createUser({
        email: email(credId), email_confirm: true, password: randomBytes(32).toString('base64url'),
        app_metadata: { fate_identity: 'passkey' },
      })
      if (!created.data.user) return unavailable()
      uid = created.data.user.id
      const bound = await admin.auth.admin.updateUserById(uid, { password: password(uid) })
      const saved = bound.error || (await admin.from('passkeys').insert({
        user_id: uid, cred_id: credId, public_key: Buffer.from(credential.publicKey).toString('base64url'),
        counter: credential.counter, transports: (credential.transports ?? []).join(','),
      })).error
      if (saved) {
        await admin.auth.admin.deleteUser(uid)
        return unavailable()
      }
    } else {
      credId = asr?.id
      if (typeof credId !== 'string' || !credId) return rejected()
      const found = await admin.from('passkeys').select('user_id,public_key,counter').eq('cred_id', credId).maybeSingle()
      if (found.error) return unavailable()
      if (!found.data) return rejected()
      const row = found.data
      const result = await verifyAuthenticationResponse({
        ...verification, response: asr,
        credential: { id: credId, publicKey: new Uint8Array(Buffer.from(row.public_key, 'base64url')), counter: Number(row.counter) },
      })
      if (!result.verified) return rejected()
      const update = await admin.from('passkeys').update({ counter: result.authenticationInfo.newCounter })
        .eq('cred_id', credId).eq('counter', row.counter).select('user_id').maybeSingle()
      if (update.error || !update.data) return unavailable()
      uid = row.user_id
    }
    const signed = await admin.auth.signInWithPassword({ email: email(credId), password: password(uid) })
    if (signed.data.user?.id !== uid || !signed.data.session) return unavailable()
    const { access_token, refresh_token } = signed.data.session
    return res.status(200).json({ access_token, refresh_token })
  } catch {
    return rejected()
  }
}
