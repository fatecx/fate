/**
 * /api/auth — stateless SIWE (EIP-4361) authentication on Base.
 *
 * Replaces custom WebAuthn passkeys. Works across EOAs (MetaMask, Rabby,
 * Phantom, Rainbow, Coinbase Wallet) AND EIP-1271 / ERC-6492 counterfactual
 * smart wallets (Base Account) via viem publicClient.verifyMessage.
 *
 * Stores the verified lowercase 0x address in Supabase `app_metadata`
 * (service-role only — never client-editable `user_metadata`), then returns
 * a real Supabase session so the derived password never leaves the server.
 *
 * POST { action: 'nonce', address }
 * POST { action: 'verify', address, message, signature }
 */
import { createHmac, timingSafeEqual } from 'node:crypto'
import { createClient } from '@supabase/supabase-js'
import { createPublicClient, getAddress, http } from 'viem'
import { base } from 'viem/chains'
import { BASE_CHAIN_ID, DEFAULT_BASE_RPC } from '../src/shared/config'
import { allowedHosts, allowedOrigins, applyCors } from './_cors'

const STATEMENT = 'Sign the incorporation papers. One wallet, one life, three companies.'
const NONCE_TTL_MS = 5 * 60_000
const EVM_RE = /^0x[0-9a-fA-F]{40}$/
const SIG_RE = /^0x[0-9a-fA-F]+$/

function hmac(pepper: string, msg: string): string {
  return createHmac('sha256', pepper).update(msg).digest('hex')
}

/** Alphanumeric-only EIP-4361 nonce carrying an HMAC-bound expiry (`<exp>z<sig>`). */
export function issueNonce(pepper: string, addrLower: string, now = Date.now()): string {
  const exp = (now + NONCE_TTL_MS).toString(36)
  const sig = hmac(pepper, `siwe|${addrLower}|${exp}`).slice(0, 32)
  return `${exp}z${sig}`
}

export function verifyNonce(pepper: string, addrLower: string, nonce: string, now = Date.now()): boolean {
  const parts = nonce.split('z')
  if (parts.length !== 2) return false
  const [expStr, sig] = parts
  if (!expStr || !/^[0-9a-z]+$/.test(expStr) || !/^[0-9a-f]{32}$/.test(sig)) return false
  const exp = parseInt(expStr, 36)
  if (!Number.isFinite(exp) || now > exp) return false
  const want = hmac(pepper, `siwe|${addrLower}|${expStr}`).slice(0, 32)
  return timingSafeEqual(new Uint8Array(Buffer.from(sig)), new Uint8Array(Buffer.from(want)))
}

export function buildSiweMessage(opts: {
  domain: string
  uri: string
  address: string
  nonce: string
  issuedAt: string
}): string {
  return [
    `${opts.domain} wants you to sign in with your Ethereum account:`,
    opts.address,
    '',
    STATEMENT,
    '',
    `URI: ${opts.uri}`,
    'Version: 1',
    `Chain ID: ${BASE_CHAIN_ID}`,
    `Nonce: ${opts.nonce}`,
    `Issued At: ${opts.issuedAt}`,
  ].join('\n')
}

export function parseSiweMessage(message: string): {
  domain: string
  address: string
  nonce: string
  chainId: number
  uri: string
} | null {
  const lines = message.replace(/\r\n/g, '\n').split('\n')
  const suffix = ' wants you to sign in with your Ethereum account:'
  if (lines.length < 9 || !lines[0].endsWith(suffix)) return null
  const domain = lines[0].slice(0, -suffix.length)
  const address = lines[1]
  if (!domain || !EVM_RE.test(address)) return null
  const fields = new Map<string, string>()
  for (const line of lines.slice(2)) {
    const idx = line.indexOf(': ')
    if (idx > 0) fields.set(line.slice(0, idx), line.slice(idx + 2))
  }
  const nonce = fields.get('Nonce') ?? ''
  const uri = fields.get('URI') ?? ''
  const chainId = Number(fields.get('Chain ID') ?? '')
  if (!nonce || !uri || !Number.isInteger(chainId) || fields.get('Version') !== '1') return null
  return { domain, address, nonce, chainId, uri }
}

function requestOrigin(req: any): { origin: string; domain: string } {
  const raw = typeof req.headers?.origin === 'string' ? req.headers.origin : ''
  if (raw && allowedOrigins().includes(raw)) {
    return { origin: raw, domain: new URL(raw).host }
  }
  return { origin: 'https://fate.cx', domain: 'fate.cx' }
}

function derivedEmail(addrLower: string): string {
  return `w-${addrLower.slice(2)}@wallet.fate.cx`
}

function derivedPassword(pepper: string, addrLower: string): string {
  return `W1!${hmac(pepper, `wallet-pw|${addrLower}`).slice(0, 48)}`
}

export default async function handler(req: any, res: any) {
  if (applyCors(req, res)) return

  const pepper = process.env.FATE_AUTH_PEPPER
  const url = process.env.SUPABASE_URL
  const service = process.env.SUPABASE_SERVICE_ROLE
  if (!pepper || !url || !service) return res.status(500).json({ error: 'server not configured' })

  const body = req.body ?? {}
  const rawAddress = typeof body.address === 'string' ? body.address.trim() : ''
  if (!EVM_RE.test(rawAddress)) return res.status(400).json({ error: 'Invalid wallet address.' })

  const checksummed = getAddress(rawAddress)
  const addrLower = checksummed.toLowerCase()

  try {
    if (body.action === 'nonce') {
      const { origin, domain } = requestOrigin(req)
      const nonce = issueNonce(pepper, addrLower)
      const issuedAt = new Date().toISOString()
      const message = buildSiweMessage({ domain, uri: origin, address: checksummed, nonce, issuedAt })
      return res.status(200).json({ address: checksummed, nonce, message, issuedAt })
    }

    if (body.action === 'verify') {
      const message = typeof body.message === 'string' ? body.message : ''
      const signature = typeof body.signature === 'string' ? body.signature.trim() : ''
      if (!message || !SIG_RE.test(signature)) {
        return res.status(400).json({ error: 'Missing or invalid signature.' })
      }
      const parsed = parseSiweMessage(message)
      if (!parsed || parsed.address.toLowerCase() !== addrLower) {
        return res.status(400).json({ error: 'Sign-in message does not match that wallet.' })
      }
      if (!allowedHosts().includes(parsed.domain.toLowerCase())) {
        return res.status(400).json({ error: 'Sign-in domain is not allowed.' })
      }
      let uriHost = ''
      try { uriHost = new URL(parsed.uri).host.toLowerCase() } catch { uriHost = '' }
      if (uriHost !== parsed.domain.toLowerCase()) {
        return res.status(400).json({ error: 'Sign-in URI does not match domain.' })
      }
      if (!verifyNonce(pepper, addrLower, parsed.nonce)) {
        return res.status(401).json({ error: 'Sign-in expired — tap your wallet to try again.' })
      }

      const client = createPublicClient({
        chain: base,
        transport: http(process.env.BASE_RPC_URL || DEFAULT_BASE_RPC),
      })
      let valid = false
      try {
        valid = await client.verifyMessage({
          address: checksummed,
          message,
          signature: signature as `0x${string}`,
        })
      } catch {
        valid = false
      }
      if (!valid) return res.status(401).json({ error: 'Signature could not be verified.' })

      const admin = createClient(url, service, { auth: { persistSession: false, autoRefreshToken: false } })
      const email = derivedEmail(addrLower)
      const password = derivedPassword(pepper, addrLower)

      const created = await admin.auth.admin.createUser({
        email,
        password,
        email_confirm: true,
        app_metadata: { address: addrLower, provider: 'wallet' },
      })
      if (created.error && !/already|exists|registered/i.test(created.error.message)) {
        return res.status(502).json({ error: 'Could not create founder record. Try again.' })
      }

      const signer = createClient(url, service, { auth: { persistSession: false, autoRefreshToken: false } })
      const signed = await signer.auth.signInWithPassword({ email, password })
      if (signed.error || !signed.data.session || !signed.data.user) {
        return res.status(502).json({ error: 'Could not open founder session. Try again.' })
      }

      // Ensure app_metadata.address is always stamped on the verified account.
      if (signed.data.user.app_metadata?.address !== addrLower) {
        await admin.auth.admin.updateUserById(signed.data.user.id, {
          app_metadata: { ...signed.data.user.app_metadata, address: addrLower, provider: 'wallet' },
        })
        const refreshed = await signer.auth.refreshSession({ refresh_token: signed.data.session.refresh_token })
        if (refreshed.data.session) {
          return res.status(200).json({
            address: checksummed,
            access_token: refreshed.data.session.access_token,
            refresh_token: refreshed.data.session.refresh_token,
          })
        }
      }

      return res.status(200).json({
        address: checksummed,
        access_token: signed.data.session.access_token,
        refresh_token: signed.data.session.refresh_token,
      })
    }

    return res.status(400).json({ error: 'unknown action' })
  } catch (err: any) {
    return res.status(502).json({ error: String(err?.message ?? err) })
  }
}
