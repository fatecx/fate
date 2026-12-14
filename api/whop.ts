/**
 * /api/whop — the filing fee's receipt desk.
 *
 * The browser's embedded Whop checkout fires onComplete(planId, receiptId);
 * the client posts that receipt here with its Supabase access token. This
 * endpoint verifies the payment against Whop's API (server key, never in the
 * browser), confirms the plan and its status, then writes the payments row
 * with the service role. A receipt can be claimed exactly once.
 *
 * POST { receipt, jwt } → { ok: true }
 */
import { createClient } from '@supabase/supabase-js'

const PLAN_ID = 'plan_oXvp9t9S4YzeQ'

export default async function handler(req: any, res: any) {
  res.setHeader('Cache-Control', 'no-store')
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
  if (req.method === 'OPTIONS') return res.status(204).end()
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' })

  const whopKey = process.env.WHOP_API_KEY
  const url = process.env.SUPABASE_URL
  const service = process.env.SUPABASE_SERVICE_ROLE
  if (!whopKey || !url || !service) return res.status(500).json({ error: 'server not configured' })

  const receipt = typeof req.body?.receipt === 'string' ? req.body.receipt : ''
  const jwt = typeof req.body?.jwt === 'string' ? req.body.jwt : ''
  if (!/^[a-zA-Z0-9_-]{4,80}$/.test(receipt) || !jwt) return res.status(400).json({ error: 'bad request' })

  const admin = createClient(url, service, { auth: { persistSession: false } })

  try {
    // Whose fee is this? The caller proves who they are with their own token.
    const who = await admin.auth.getUser(jwt)
    const uid = who.data.user?.id
    if (!uid) return res.status(401).json({ error: 'not signed in' })

    // Whop v1 returns money in major units. Older account versions use a
    // numeric total and a nested plan. A missing total is never the list price.
    const response = await fetch(`https://api.whop.com/api/v1/payments/${receipt}`, {
      headers: { Authorization: `Bearer ${whopKey}` },
    })
    if (!response.ok) return res.status(503).json({ error: 'Could not verify the payment. Reload to retry.' })
    const payment = await response.json()
    if (payment.id !== receipt || payment.status !== 'paid' || /refund/i.test(payment.substatus ?? '') ||
        payment.auto_refunded || Number(payment.refunded_amount?.amount ?? payment.refunded_amount) > 0) {
      return res.status(402).json({ error: 'Whop has no settled payment under that receipt' })
    }
    const plan = payment.variant_id ?? payment.plan?.id ?? payment.plan_id
    if (plan !== PLAN_ID) return res.status(402).json({ error: 'receipt is for a different product' })
    const total = payment.usd_total ?? payment.total ?? payment.final_amount
    const raw = total?.amount ?? total
    const currency = total?.currency ?? payment.currency
    if (String(currency).toLowerCase() !== 'usd' || !['number', 'string'].includes(typeof raw) ||
        !String(raw).trim() || !Number.isFinite(Number(raw)) || Number(raw) < 0) {
      return res.status(502).json({ error: 'Could not confirm the USD filing amount. Contact dev@fate.cx.' })
    }
    const cents = Math.round(Number(raw) * 100)

    // One receipt, one founder — first claim wins, replays are no-ops for the same founder.
    const prior = await admin.from('payments').select('user_id').eq('tx', receipt).maybeSingle()
    if (prior.error) return res.status(503).json({ error: 'could not check the receipt' })
    if (prior.data && prior.data.user_id !== uid)
      return res.status(409).json({ error: 'this receipt already incorporated another founder' })

    if (prior.data) return res.status(200).json({ ok: true })
    const ins = await admin.from('payments').insert(
      { user_id: uid, wallet: '', payer: 'whop', chain: 'whop', tx: receipt, asset: 'usd', amount: cents },
    )
    if (ins.error) return res.status(502).json({ error: 'Could not record the receipt. Reload to check your filing.' })
    return res.status(200).json({ ok: true })
  } catch (err: any) {
    return res.status(502).json({ error: String(err?.message ?? err) })
  }
}
