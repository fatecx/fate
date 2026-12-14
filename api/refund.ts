/**
 * /api/refund — THE FILING GUARANTEE, honored by machine.
 *
 * A founder may withdraw the filing any time before their first company's
 * papers are stamped (legal_solid / lawyer_ally / diy_legal). The server is
 * the judge: it reads the cloud save, verifies the life is still pre-stamp,
 * refunds the Whop payment in full, and dissolves the record — the payments
 * row and the save are deleted. A withdrawn venture was never incorporated;
 * the fiction requires that it leaves no trace.
 *
 * POST { jwt } → { ok: true }
 */
import { createClient } from '@supabase/supabase-js'
import type { GameState } from '../src/engine/types'

const STAMPS = ['legal_solid', 'lawyer_ally', 'diy_legal']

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
  const admin = createClient(url, service, { auth: { persistSession: false } })

  const jwt = typeof req.body?.jwt === 'string' ? req.body.jwt : ''
  if (!jwt) return res.status(401).json({ error: 'not signed in' })

  try {
    const who = await admin.auth.getUser(jwt)
    const uid = who.data.user?.id
    if (!uid) return res.status(401).json({ error: 'not signed in' })

    const pay = await admin.from('payments').select('tx,chain,amount').eq('user_id', uid).maybeSingle()
    if (pay.error) return res.status(503).json({ error: 'could not check the filing fee' })
    if (!pay.data) return res.status(400).json({ error: 'no filing fee on record' })
    if (pay.data.chain !== 'whop')
      return res.status(400).json({ error: 'this filing predates the guarantee — write to dev@fate.cx' })
    if (typeof pay.data.tx !== 'string' || !/^[a-zA-Z0-9_-]{4,80}$/.test(pay.data.tx) || pay.data.amount == null ||
        !Number.isFinite(Number(pay.data.amount)) || Number(pay.data.amount) < 0)
      return res.status(503).json({ error: 'could not verify the filing amount' })
    // A fee waived in full (100% promo) moved no money.
    if (Number(pay.data.amount) === 0)
      return res.status(400).json({ error: 'the fee was waived — there is nothing to return' })

    // The judge reads the record: still the first company, still unstamped.
    const save = await admin.from('saves').select('state').eq('user_id', uid).maybeSingle()
    if (save.error) return res.status(503).json({ error: 'could not verify the biography' })
    if (save.data) {
      const st = save.data.state as GameState | undefined
      const c = st?.company
      if (!st || !c?.id || !c.flags || typeof c.flags !== 'object' || Array.isArray(c.flags) ||
          !Array.isArray(c.seen) || !Array.isArray(st.ledger?.completed) || !Array.isArray(st.history))
        return res.status(503).json({ error: 'could not verify the biography' })
      const stamped = STAMPS.some((f) => c.flags[f] === true) ||
        c.seen.includes('h_tomas_terms') || st.history.some((h) => h?.scene === 'h_tomas_terms')
      if (stamped || st.ledger.completed.length > 0 || c.id !== 'hyperchute')
        return res.status(409).json({ error: 'the papers are stamped — the filing is permanent now' })
      if (st.phase !== 'playing' || st.chapter !== 0 || c.status !== 'active' || c.endingId)
        return res.status(503).json({ error: 'could not verify the biography' })
    }

    // One full refund per filing. A retry after a failed cleanup uses the same key.
    const receipt = pay.data.tx
    const paymentUrl = `https://api.whop.com/api/v1/payments/${receipt}`
    const auth = { Authorization: `Bearer ${whopKey}` }
    const result = await fetch(paymentUrl + '/refund', {
      method: 'POST',
      headers: { ...auth, 'Content-Type': 'application/json', 'Idempotency-Key': 'filing-' + receipt },
      body: '{}',
    })
    const fullyRefunded = (row: { id?: string; substatus?: string } | null) =>
      row?.id === receipt && (row?.substatus === 'refunded' || row?.substatus === 'auto_refunded')
    if (!result.ok || !fullyRefunded(await result.json().catch(() => null))) {
      // If the first request succeeded but the response was lost, verify the
      // payment itself before clearing the save. A partial refund keeps it.
      const check = await fetch(paymentUrl, { headers: auth })
      const prior = check.ok ? await check.json() : null
      if (!fullyRefunded(prior)) {
        return res.status(502).json({ error: 'Could not confirm a full refund. Your filing is intact. Write to dev@fate.cx.' })
      }
    }

    // The record dissolves: no fee, no biography, no ledger row.
    // Keep the receipt until last so an interrupted cleanup can be retried.
    for (const table of ['decisions', 'founders', 'saves', 'payments']) {
      const { error } = await admin.from(table).delete().eq('user_id', uid)
      if (error) return res.status(503).json({ error: 'Refund accepted. Record cleanup is pending. Contact dev@fate.cx.' })
    }
    return res.status(200).json({ ok: true })
  } catch (err: any) {
    return res.status(502).json({ error: String(err?.message ?? err) })
  }
}
