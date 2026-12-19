/**
 * /api/whop — the filing fee's receipt desk.
 *
 * The browser's embedded Whop checkout fires onComplete(planId, receiptId);
 * the client posts that receipt here with its Supabase access token. This
 * endpoint verifies the payment against Whop's API (server key, never in the
 * browser), confirms the plan and its status, then writes the payments row
 * with the service role. A receipt can be claimed once.
 */
import { createClient, type SupabaseClient } from '@supabase/supabase-js'
import { WHOP_PLAN_ID } from '../src/shared/config'
import { applyCors } from './_cors'

export interface ParsedWhopPayment {
  id: string
  cents: number
}

export function parseWhopPayment(payment: any, expectedId?: string): { ok: true; data: ParsedWhopPayment } | { ok: false; status: number; error: string } {
  const id = typeof payment?.id === 'string' ? payment.id : ''
  if (!id || (expectedId && id !== expectedId) || payment.status !== 'paid' ||
      /refund/i.test(payment.substatus ?? '') || payment.auto_refunded ||
      Number(payment.refunded_amount?.amount ?? payment.refunded_amount) > 0) {
    return { ok: false, status: 402, error: 'Whop has no settled payment under that receipt' }
  }
  const plan = payment.variant_id ?? payment.plan?.id ?? payment.plan_id
  if (plan !== WHOP_PLAN_ID) {
    return { ok: false, status: 402, error: 'receipt is for a different product' }
  }
  const total = payment.usd_total ?? payment.total ?? payment.final_amount
  const raw = total?.amount ?? total
  const currency = total?.currency ?? payment.currency
  if (String(currency).toLowerCase() !== 'usd' || !['number', 'string'].includes(typeof raw) ||
      !String(raw).trim() || !Number.isFinite(Number(raw)) || Number(raw) < 0) {
    return { ok: false, status: 502, error: 'Could not confirm the USD filing amount. Contact dev@fate.cx.' }
  }
  return { ok: true, data: { id, cents: Math.round(Number(raw) * 100) } }
}

export async function recordWhopPayment(
  admin: SupabaseClient,
  uid: string,
  parsed: ParsedWhopPayment,
): Promise<{ status: number; body: Record<string, unknown> }> {
  const prior = await admin.from('payments').select('user_id').eq('tx', parsed.id).maybeSingle()
  if (prior.error) return { status: 503, body: { error: 'could not check the receipt' } }
  if (prior.data && prior.data.user_id !== uid) {
    return { status: 409, body: { error: 'this receipt already incorporated another founder' } }
  }
  if (prior.data) return { status: 200, body: { ok: true } }

  const existingUser = await admin.from('payments').select('tx').eq('user_id', uid).maybeSingle()
  if (existingUser.error) return { status: 503, body: { error: 'could not check the founder filing' } }
  if (existingUser.data) return { status: 200, body: { ok: true } }

  const ins = await admin.from('payments').insert({
    user_id: uid,
    wallet: '',
    payer: 'whop',
    chain: 'whop',
    tx: parsed.id,
    asset: 'usd',
    amount: parsed.cents,
  })
  if (ins.error) {
    return { status: 502, body: { error: 'Could not record the receipt. Reload to check your filing.' } }
  }
  return { status: 200, body: { ok: true } }
}

export default async function handler(req: any, res: any) {
  if (applyCors(req, res)) return

  const whopKey = process.env.WHOP_API_KEY
  const url = process.env.SUPABASE_URL
  const service = process.env.SUPABASE_SERVICE_ROLE
  if (!whopKey || !url || !service) return res.status(500).json({ error: 'server not configured' })

  const receipt = typeof req.body?.receipt === 'string' ? req.body.receipt : ''
  const jwt = typeof req.body?.jwt === 'string' ? req.body.jwt : ''
  if (!/^[a-zA-Z0-9_-]{4,80}$/.test(receipt) || !jwt) return res.status(400).json({ error: 'bad request' })

  const admin = createClient(url, service, { auth: { persistSession: false } })

  try {
    const who = await admin.auth.getUser(jwt)
    const uid = who.data.user?.id
    if (!uid) return res.status(401).json({ error: 'not signed in' })

    const response = await fetch(`https://api.whop.com/api/v1/payments/${receipt}`, {
      headers: { Authorization: `Bearer ${whopKey}` },
    })
    if (!response.ok) return res.status(503).json({ error: 'Could not verify the payment. Reload to retry.' })
    const parsed = parseWhopPayment(await response.json(), receipt)
    if (!parsed.ok) return res.status(parsed.status).json({ error: parsed.error })

    const result = await recordWhopPayment(admin, uid, parsed.data)
    return res.status(result.status).json(result.body)
  } catch (err: any) {
    return res.status(502).json({ error: String(err?.message ?? err) })
  }
}
