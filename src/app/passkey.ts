/**
 * Passkey identity — the founder's signature is a fingerprint, not a password.
 */
import { startRegistration, startAuthentication } from '@simplewebauthn/browser'
import { apiUrl } from './api'
import { supa } from './cloud'

async function api(body: Record<string, unknown>): Promise<Record<string, any>> {
  const res = await fetch(apiUrl('/api/passkey'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  const j = (await res.json().catch(() => ({}))) as Record<string, any>
  if (!res.ok) throw new Error(j.error || `HTTP ${res.status}`)
  return j
}

export function passkeySupported(): boolean {
  return typeof window !== 'undefined' && !!window.PublicKeyCredential
}

export async function passkeyRegister(): Promise<void> {
  if (!supa) throw new Error('auth is not configured')
  const { options, chal } = await api({ action: 'regopts' })
  const att = await startRegistration({ optionsJSON: options })
  const { email, pass } = await api({ action: 'register', att, chal })
  const { error } = await supa.auth.signInWithPassword({ email, password: pass })
  if (error) throw new Error(error.message)
}

export async function passkeyLogin(): Promise<void> {
  if (!supa) throw new Error('auth is not configured')
  const { options, chal } = await api({ action: 'authopts' })
  const asr = await startAuthentication({ optionsJSON: options })
  const { email, pass } = await api({ action: 'login', asr, chal })
  const { error } = await supa.auth.signInWithPassword({ email, password: pass })
  if (error) throw new Error(error.message)
}
