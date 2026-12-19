/**
 * /api/claim — one-time static snapshot waiver for $FATE (Base) and
 * Bureaucrats (Bitcoin Ordinals) holders.
 *
 * Actions:
 *   POST { action: 'status', jwt }
 *     → checks if the signed-in user's verified `app_metadata.address` is on
 *       the Base snapshot allowlist.
 *   POST { action: 'self', jwt }
 *     → 1-click claim using the signed-in user's already-verified Base wallet
 *       (no second signature required).
 *   POST { action: 'challenge', address, chain, jwt }
 *     → issues a 5-min HMAC challenge for a BTC Ordinals wallet or a separate
 *       (e.g. cold-vault) Base wallet.
 *   POST { action: 'verify', address, chain, signature, nonce, jwt }
 *     → verifies EIP-191/EIP-1271/ERC-6492 or BIP-322 signature and claims.
 */
import { createHmac, timingSafeEqual } from 'node:crypto'
import { createClient, type SupabaseClient } from '@supabase/supabase-js'
import { createPublicClient, http } from 'viem'
import { base } from 'viem/chains'
import { verifyBtcSignature } from './_bip322.js'
import { DEFAULT_BASE_RPC } from './_config.js'
import { applyCors } from './_cors.js'

export type ClaimChain = 'base' | 'btc'

const EVM_RE = /^0x[0-9a-fA-F]{40}$/
const BTC_BECH32_RE = /^bc1[pq][a-z0-9]{25,87}$/i
const BTC_LEGACY_RE = /^[13][a-km-zA-HJ-NP-Z1-9]{25,34}$/

export function normalizeAddress(chain: unknown, raw: unknown): { chain: ClaimChain; address: string } | null {
  if (typeof raw !== 'string') return null
  const trimmed = raw.trim()
  if (chain === 'base') {
    return EVM_RE.test(trimmed) ? { chain: 'base', address: trimmed.toLowerCase() } : null
  }
  if (chain === 'btc') {
    if (BTC_BECH32_RE.test(trimmed)) return { chain: 'btc', address: trimmed.toLowerCase() }
    if (BTC_LEGACY_RE.test(trimmed)) return { chain: 'btc', address: trimmed }
  }
  return null
}

function hmac(key: string, msg: string): string {
  return createHmac('sha256', key).update(msg).digest('base64url')
}

function signNonce(pepper: string, uid: string, chain: ClaimChain, address: string): string {
  const exp = Date.now() + 5 * 60_000
  const sig = hmac(pepper, `claim|${uid}|${chain}|${address}|${exp}`)
  return `${exp}.${sig}`
}

function checkNonce(pepper: string, uid: string, chain: ClaimChain, address: string, nonce: unknown): boolean {
  if (typeof nonce !== 'string') return false
  const [expStr, sig] = nonce.split('.')
  if (!expStr || !sig) return false
  const exp = Number(expStr)
  if (!Number.isFinite(exp) || Date.now() > exp) return false
  const want = hmac(pepper, `claim|${uid}|${chain}|${address}|${exp}`)
  const a = new Uint8Array(Buffer.from(sig))
  const b = new Uint8Array(Buffer.from(want))
  return a.length === b.length && timingSafeEqual(a, b)
}

export function claimMessage(uid: string, chain: ClaimChain, address: string, nonce: string): string {
  return [
    'FATE filing waiver — Studio Buxor',
    `Founder: ${uid}`,
    `Chain: ${chain}`,
    `Address: ${address}`,
    `Nonce: ${nonce}`,
  ].join('\n')
}

async function verifyChainSignature(chain: ClaimChain, address: string, message: string, signature: string): Promise<boolean> {
  if (chain === 'base') {
    if (!/^0x[0-9a-fA-F]+$/.test(signature)) return false
    const client = createPublicClient({
      chain: base,
      transport: http(process.env.BASE_RPC_URL || DEFAULT_BASE_RPC),
    })
    return client.verifyMessage({
      address: address as `0x${string}`,
      message,
      signature: signature as `0x${string}`,
    })
  }
  return verifyBtcSignature(address, message, signature)
}

async function redeemAllowlist(
  admin: SupabaseClient,
  uid: string,
  chain: ClaimChain,
  address: string,
): Promise<{ status: number; body: Record<string, unknown> }> {
  const tx = `allow:${chain}:${address}`
  const prior = await admin.from('payments').select('tx').eq('user_id', uid).maybeSingle()
  if (prior.error) return { status: 503, body: { error: 'Could not check your filing. Try again.' } }
  if (prior.data?.tx === tx) return { status: 200, body: { ok: true, alreadyClaimed: true } }
  if (prior.data) return { status: 409, body: { error: 'This wallet already has an active filing.' } }

  const claimed = await admin
    .from('allowlist')
    .update({ claimed_by: uid, claimed_at: new Date().toISOString() })
    .eq('address', address)
    .eq('chain', chain)
    .is('claimed_by', null)
    .select('collection')
    .maybeSingle()
  if (claimed.error) return { status: 503, body: { error: 'Could not record the claim. Try again.' } }
  let collection = claimed.data?.collection
  if (!claimed.data) {
    const again = await admin
      .from('allowlist')
      .select('collection,claimed_by')
      .eq('address', address)
      .eq('chain', chain)
      .maybeSingle()
    if (again.error) return { status: 503, body: { error: 'Could not check the claim. Try again.' } }
    if (again.data?.claimed_by !== uid) {
      return { status: 409, body: { error: 'This address is not eligible or was already claimed.' } }
    }
    // A previous request reserved the address but did not finish writing the filing.
    collection = again.data.collection
  }

  const success = { status: 200, body: { ok: true, collection } }
  const release = () => admin.from('allowlist')
    .update({ claimed_by: null, claimed_at: null })
    .eq('address', address).eq('chain', chain).eq('claimed_by', uid)
  const existing = await admin.from('payments').select('tx').eq('user_id', uid).maybeSingle()
  if (existing.error) return { status: 503, body: { error: 'Could not check your filing. Try again.' } }
  if (existing.data?.tx === tx) return success
  if (existing.data) {
    await release()
    return { status: 409, body: { error: 'This wallet already has an active filing.' } }
  }

  const ins = await admin.from('payments').insert({
    user_id: uid,
    wallet: address,
    payer: chain,
    chain: `snapshot-${chain}`,
    tx,
    asset: collection,
    amount: 0,
  })
  if (!ins.error) return success

  // A concurrent confirmation can win the insert. Never release its snapshot.
  const settled = await admin.from('payments').select('tx').eq('user_id', uid).maybeSingle()
  if (settled.data?.tx === tx) return success
  if (!settled.error) await release()
  return { status: 502, body: { error: 'Could not activate your filing. Try again.' } }
}

export default async function handler(req: any, res: any) {
  if (applyCors(req, res)) return

  const pepper = process.env.FATE_AUTH_PEPPER
  const url = process.env.SUPABASE_URL
  const service = process.env.SUPABASE_SERVICE_ROLE
  if (!pepper || !url || !service) return res.status(500).json({ error: 'server not configured' })

  const body = req.body ?? {}
  const jwt = typeof body.jwt === 'string' ? body.jwt : ''
  if (!jwt) return res.status(401).json({ error: 'Not signed in.' })

  const admin = createClient(url, service, { auth: { persistSession: false, autoRefreshToken: false } })

  try {
    const who = await admin.auth.getUser(jwt)
    const user = who.data.user
    const uid = user?.id
    if (!uid) return res.status(401).json({ error: 'Not signed in.' })

    const ownWallet = typeof user.app_metadata?.address === 'string' ? user.app_metadata.address.toLowerCase() : ''

    if (body.action === 'status') {
      if (!EVM_RE.test(ownWallet)) return res.status(200).json({ eligible: false })
      const row = await admin
        .from('allowlist')
        .select('collection,claimed_by')
        .eq('address', ownWallet)
        .eq('chain', 'base')
        .maybeSingle()
      if (row.error) return res.status(503).json({ error: 'Could not check the snapshot.' })
      if (!row.data) return res.status(200).json({ eligible: false })
      if (row.data.claimed_by && row.data.claimed_by !== uid) {
        return res.status(200).json({ eligible: false, claimedElsewhere: true, collection: row.data.collection })
      }
      if (row.data.claimed_by === uid) {
        const payment = await admin.from('payments').select('tx').eq('user_id', uid).maybeSingle()
        if (payment.error) return res.status(503).json({ error: 'Could not check your filing. Try again.' })
        if (payment.data) return res.status(200).json({ eligible: false, alreadyClaimed: true, collection: row.data.collection })
      }
      return res.status(200).json({ eligible: true, collection: row.data.collection })
    }

    if (body.action === 'self') {
      if (!EVM_RE.test(ownWallet)) return res.status(400).json({ error: 'Sign in with a Base wallet first.' })
      const result = await redeemAllowlist(admin, uid, 'base', ownWallet)
      return res.status(result.status).json(result.body)
    }

    const parsed = normalizeAddress(body.chain, body.address)
    if (!parsed) return res.status(400).json({ error: 'Enter a valid Base (0x…) or Bitcoin (bc1p… / bc1q…) address.' })
    const { chain, address } = parsed

    if (body.action === 'challenge') {
      const row = await admin
        .from('allowlist')
        .select('collection,claimed_by')
        .eq('address', address)
        .eq('chain', chain)
        .maybeSingle()
      if (row.error) return res.status(503).json({ error: 'Could not check the snapshot. Try again.' })
      if (!row.data) return res.status(404).json({ error: 'This address is not on the holder snapshot.' })
      if (row.data.claimed_by && row.data.claimed_by !== uid) {
        return res.status(409).json({ error: 'This address already claimed its free filing.' })
      }
      if (row.data.claimed_by === uid) {
        const payment = await admin.from('payments').select('tx').eq('user_id', uid).maybeSingle()
        if (payment.error) return res.status(503).json({ error: 'Could not check your filing. Try again.' })
        if (payment.data) return res.status(200).json({ ok: true, alreadyClaimed: true, collection: row.data.collection })
      }
      const nonce = signNonce(pepper, uid, chain, address)
      return res.status(200).json({
        address,
        chain,
        collection: row.data.collection,
        nonce,
        message: claimMessage(uid, chain, address, nonce),
      })
    }

    if (body.action === 'verify') {
      const signature = typeof body.signature === 'string' ? body.signature.trim() : ''
      const nonce = body.nonce
      if (!signature || !checkNonce(pepper, uid, chain, address, nonce)) {
        return res.status(400).json({ error: 'Expired challenge — request a fresh message and sign again.' })
      }
      const message = claimMessage(uid, chain, address, nonce as string)
      let valid = false
      try {
        valid = await verifyChainSignature(chain, address, message, signature)
      } catch {
        valid = false
      }
      if (!valid) return res.status(401).json({ error: 'Signature did not match that address.' })
      const result = await redeemAllowlist(admin, uid, chain, address)
      return res.status(result.status).json(result.body)
    }

    return res.status(400).json({ error: 'unknown action' })
  } catch (err: any) {
    return res.status(502).json({ error: String(err?.message ?? err) })
  }
}
