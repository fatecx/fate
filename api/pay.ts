/**
 * /api/pay — server-side verification for the $20 USDC filing fee on Base.
 *
 * Checks the transaction receipt directly against Base RPC via viem:
 *   1. Receipt exists and status === 'success' (202 pending while mining).
 *   2. ERC-20 Transfer log emitted by exact Base USDC contract.
 *   3. Transfer `to` === configured Studio Buxor treasury Safe.
 *   4. Transfer `from` === signed-in user's verified `app_metadata.address`
 *      (works for both EOAs and ERC-4337/Base Account smart wallets, and
 *      prevents front-running/claiming another player's tx hash).
 *   5. Matched transfer value >= 20,000,000 (20.00 USDC, 6 decimals).
 *   6. Unique tx in `payments` table (one transaction, one founder).
 *
 * POST { jwt, tx }
 */
import { createClient } from '@supabase/supabase-js'
import { createPublicClient, http } from 'viem'
import { base } from 'viem/chains'
import {
  BASE_USDC,
  DEFAULT_BASE_RPC,
  DEFAULT_TREASURY,
  FILING_FEE_CENTS,
  FILING_FEE_USDC,
} from '../src/shared/config'
import { applyCors } from './_cors'

const TX_RE = /^0x[0-9a-fA-F]{64}$/
const EVM_RE = /^0x[0-9a-fA-F]{40}$/
const TRANSFER_TOPIC = '0xddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef'
const USDC_LOWER = BASE_USDC.toLowerCase()

function topicAddress(topic: string | undefined): string {
  if (!topic || !/^0x[0-9a-fA-F]{64}$/.test(topic)) return ''
  return `0x${topic.slice(26).toLowerCase()}`
}

export function treasuryAddress(): string {
  const raw = (process.env.FATE_TREASURY_ADDRESS || DEFAULT_TREASURY).trim()
  return EVM_RE.test(raw) ? raw.toLowerCase() : DEFAULT_TREASURY.toLowerCase()
}

export function sumUsdcTransfers(
  logs: readonly { address: string; topics: readonly string[]; data: string }[],
  treasuryLower: string,
  senderLower: string,
): { matched: bigint; otherSenderMatched: bigint } {
  let matched = 0n
  let otherSenderMatched = 0n
  for (const log of logs) {
    if (log.address.toLowerCase() !== USDC_LOWER) continue
    if (log.topics[0]?.toLowerCase() !== TRANSFER_TOPIC) continue
    const from = topicAddress(log.topics[1])
    const to = topicAddress(log.topics[2])
    if (to !== treasuryLower) continue
    if (!/^0x[0-9a-fA-F]+$/.test(log.data)) continue
    const value = BigInt(log.data)
    if (from === senderLower) matched += value
    else otherSenderMatched += value
  }
  return { matched, otherSenderMatched }
}

export default async function handler(req: any, res: any) {
  if (applyCors(req, res)) return

  const url = process.env.SUPABASE_URL
  const service = process.env.SUPABASE_SERVICE_ROLE
  if (!url || !service) return res.status(500).json({ error: 'server not configured' })

  const body = req.body ?? {}
  const jwt = typeof body.jwt === 'string' ? body.jwt : ''
  const rawTx = typeof body.tx === 'string' ? body.tx.trim() : ''
  if (!jwt) return res.status(401).json({ error: 'Not signed in.' })
  if (!TX_RE.test(rawTx)) return res.status(400).json({ error: 'Invalid transaction hash.' })
  const tx = rawTx.toLowerCase() as `0x${string}`

  const admin = createClient(url, service, { auth: { persistSession: false, autoRefreshToken: false } })

  try {
    const who = await admin.auth.getUser(jwt)
    const user = who.data.user
    if (!user) return res.status(401).json({ error: 'Not signed in.' })
    const uid = user.id
    const wallet = typeof user.app_metadata?.address === 'string' ? user.app_metadata.address.toLowerCase() : ''
    if (!EVM_RE.test(wallet)) {
      return res.status(400).json({ error: 'Sign in with a Base wallet to pay.' })
    }

    const priorTx = await admin.from('payments').select('user_id').eq('tx', tx).maybeSingle()
    if (priorTx.error) return res.status(503).json({ error: 'Could not check payment record. Try again.' })
    if (priorTx.data) {
      if (priorTx.data.user_id === uid) return res.status(200).json({ ok: true, amount: FILING_FEE_CENTS })
      return res.status(409).json({ error: 'That transaction already incorporated another founder.' })
    }

    const priorUser = await admin.from('payments').select('tx,amount').eq('user_id', uid).maybeSingle()
    if (priorUser.error) return res.status(503).json({ error: 'Could not check founder record. Try again.' })
    if (priorUser.data) return res.status(200).json({ ok: true, amount: Number(priorUser.data.amount ?? FILING_FEE_CENTS) })

    const client = createPublicClient({
      chain: base,
      transport: http(process.env.BASE_RPC_URL || DEFAULT_BASE_RPC),
    })

    let receipt: any = null
    try {
      receipt = await client.getTransactionReceipt({ hash: tx })
    } catch (err: any) {
      const name = String(err?.name ?? '')
      const msg = String(err?.message ?? '')
      if (/TransactionReceiptNotFound/i.test(name) || /could not be found/i.test(msg)) {
        return res.status(202).json({ pending: true })
      }
      return res.status(503).json({ error: 'Base RPC is busy. Retrying…' })
    }
    if (!receipt) return res.status(202).json({ pending: true })
    if (receipt.status !== 'success') {
      return res.status(402).json({ error: 'That transaction failed on Base. Nothing was charged.' })
    }

    const treasury = treasuryAddress()
    const { matched, otherSenderMatched } = sumUsdcTransfers(receipt.logs ?? [], treasury, wallet)
    if (matched < FILING_FEE_USDC) {
      if (otherSenderMatched >= FILING_FEE_USDC) {
        return res.status(403).json({ error: 'That transfer was sent from a different wallet. Sign in with the wallet that sent it.' })
      }
      return res.status(402).json({ error: 'No $20 USDC transfer to the Studio Buxor treasury found in that transaction.' })
    }

    const ins = await admin.from('payments').insert({
      user_id: uid,
      wallet,
      payer: wallet,
      chain: 'base',
      tx,
      asset: 'usdc',
      amount: FILING_FEE_CENTS,
    })
    if (ins.error) {
      // Handle race with another concurrent verify call.
      if (/23505|duplicate/i.test(String(ins.error.code ?? ins.error.message))) {
        const recheck = await admin.from('payments').select('user_id,amount').eq('tx', tx).maybeSingle()
        if (recheck.data?.user_id === uid) return res.status(200).json({ ok: true, amount: FILING_FEE_CENTS })
        return res.status(409).json({ error: 'That transaction already incorporated another founder.' })
      }
      return res.status(502).json({ error: 'Could not record your filing. Reload to retry — your payment is safe.' })
    }

    return res.status(200).json({ ok: true, amount: FILING_FEE_CENTS })
  } catch (err: any) {
    return res.status(502).json({ error: String(err?.message ?? err) })
  }
}
