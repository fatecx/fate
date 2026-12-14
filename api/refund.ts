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
    // A fee waived in full (100% promo) moved no money; the filing is simply permanent.
    if (Number(pay.data.amount) === 0)
      return res.status(400).json({ error: 'the fee was waived — there is nothing to return' })

    // The judge reads the record: still the first company, still unstamped.
    const save = await admin.from('saves').select('state').eq('user_id', uid).maybeSingle()
    if (save.error || (save.data && (!save.data.state?.company?.flags || !Array.isArray(save.data.state.ledger?.completed))))
      return res.status(503).json({ error: 'could not verify the biography' })
    if (save.data?.state) {
      const st = save.data.state as {
        company?: { id?: string; flags?: Record<string, unknown> }
        ledger?: { completed?: unknown[] }
      }
      const stamped = STAMPS.some((f) => st.company?.flags?.[f] === true)
      const closed = (st.ledger?.completed?.length ?? 0) > 0
      const moved = st.company?.id && st.company.id !== 'hyperchute'
      if (stamped || closed || moved)
        return res.status(409).json({ error: 'the papers are stamped — the filing is permanent now' })
    }

    // Full refund through Whop; the money goes back the way it came.
    let refunded = false
    let lastErr = ''
    let cryptoWall = false
    for (const path of [
      `/api/v1/payments/${pay.data.tx}/refund`,
      `/api/v2/payments/${pay.data.tx}/refund`,
      `/api/v5/company/payments/${pay.data.tx}/refund`,
    ]) {
      const r = await fetch(`https://api.whop.com${path}`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${whopKey}`, 'Content-Type': 'application/json' },
        body: '{}',
      })
      if (r.ok) {
        refunded = true
        break
      }
      const text = (await r.text()).slice(0, 160)
      // Whop's crypto rail can't reverse: "CoinFlow refunds are not yet supported."
      if (/coinflow|crypto/i.test(text)) cryptoWall = true
      // Keep the most informative failure — an empty 404 must not clobber a spoken 400.
      if (text.trim() || !lastErr) lastErr = `${r.status} ${text.slice(0, 120)}`
      if (r.status === 400 && /already (?:been )?(?:fully )?refunded/i.test(text)) {
        refunded = true // idempotent retry after a half-completed withdrawal
        break
      }
    }
    if (!refunded) {
      if (cryptoWall)
        return res.status(409).json({
          error:
            'this fee was paid in crypto, and the register can’t reverse a crypto payment automatically. Write to dev@fate.cx and it comes back by hand — usually within a day. Your filing stays intact until then.',
        })
      return res.status(502).json({ error: `the processor declined the refund (${lastErr}) — write to dev@fate.cx` })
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
