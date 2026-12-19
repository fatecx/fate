import { startAuthentication, startRegistration } from '@simplewebauthn/browser'
import { apiUrl } from './api'
import { supa } from './cloud'

async function request(path: string, body: Record<string, unknown>) {
  const response = await fetch(apiUrl(path), {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body),
  })
  const data = await response.json().catch(() => null)
  if (!response.ok || !data) throw new Error(data?.error || 'Connection failed. Please retry.')
  return data
}

export async function signPasskey(register: boolean): Promise<void> {
  if (!supa || !window.PublicKeyCredential) throw new Error('Use a browser that supports passkeys.')
  const { options } = await request('/api/passkey', { action: register ? 'regopts' : 'authopts' })
  const challenge = options.challenge
  const proof = register
    ? { action: 'register', att: await startRegistration({ optionsJSON: options }) }
    : { action: 'login', asr: await startAuthentication({ optionsJSON: options }) }
  const tokens = await request('/api/passkey', { ...proof, challenge })
  const { error } = await supa.auth.setSession(tokens)
  if (error) throw new Error('Sign in with your passkey again.')
}

export async function openWhop(uid: string): Promise<string | null> {
  const session = (await supa?.auth.getSession())?.data.session
  if (session?.user.id !== uid) throw new Error('Sign in again to check your filing.')
  const data = await request('/api/whop', { jwt: session.access_token })
  if (data.paid) return null
  if (typeof data.url !== 'string' || new URL(data.url).origin !== 'https://whop.com') {
    throw new Error('Could not open checkout.')
  }
  return data.url
}
