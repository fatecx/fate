import { unwrapWebhook } from '@whop/sdk/helpers'
import { createClient } from '@supabase/supabase-js'
import { filingFor, type WhopPayment } from './_whop.js'

export const config = { api: { bodyParser: false } }

// Process even after switching the default back to wallet. An earlier checkout may still settle.
export default async function handler(req: any, res: any) {
  res.setHeader('Cache-Control', 'no-store')
  if (req.method !== 'POST') return res.status(405).end()
  const { WHOP_WEBHOOK_SECRET: key, SUPABASE_URL: url, SUPABASE_SERVICE_ROLE: service } = process.env
  if (!key || !url || !service) return res.status(503).end()
  let event: { type: string; data?: WhopPayment }
  try {
    const chunks: Uint8Array[] = []
    for await (const chunk of req) chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk)
    event = unwrapWebhook(Buffer.concat(chunks).toString('utf8'), { headers: req.headers, key })
  } catch {
    return res.status(401).end()
  }
  if (event.type !== 'payment.succeeded' || !event.data?.metadata?.fate_founder) return res.status(204).end()
  const filing = filingFor(event.data)
  if (!filing) return res.status(422).end()
  const admin = createClient(url, service, { auth: { persistSession: false } })
  const result = await admin.from('payments').insert(filing)
  if (!result.error) return res.status(204).end()
  if (result.error.code !== '23505') return res.status(503).end()
  const prior = await admin.from('payments').select('tx').eq('user_id', filing.user_id).maybeSingle()
  if (prior.error) return res.status(503).end()
  return res.status(prior.data?.tx === filing.tx ? 204 : 409).end()
}
