import { createClient } from '@supabase/supabase-js'
import { allowedOrigins, applyCors } from './_cors.js'
import { WHOP_ACCOUNT, WHOP_PLAN, WHOP_VERSION } from './_whop.js'

/** A checkout belongs to the authenticated founder. Never accept a client-supplied user ID or price. */
export default async function handler(req: any, res: any) {
  if (applyCors(req, res)) return
  const origin = req.headers?.origin
  if (!allowedOrigins().includes(origin)) return res.status(403).json({ error: 'Invalid checkout origin.' })
  const { WHOP_API_KEY: key, WHOP_WEBHOOK_SECRET, SUPABASE_URL: url, SUPABASE_SERVICE_ROLE: service } = process.env
  const unavailable = () => res.status(503).json({ error: 'Checkout is unavailable. Please try again later.' })
  if (!key || !WHOP_WEBHOOK_SECRET || !url || !service || process.env.VITE_FATE_MODE !== 'passkey') return unavailable()
  const jwt = req.body?.jwt
  if (!jwt || typeof jwt !== 'string') return res.status(401).json({ error: 'Sign in first.' })
  try {
    const admin = createClient(url, service, { auth: { persistSession: false } })
    const { data: { user } } = await admin.auth.getUser(jwt)
    if (!user) return res.status(401).json({ error: 'Sign in again.' })
    const identity = await admin.from('passkeys').select('user_id').eq('user_id', user.id).limit(1).maybeSingle()
    if (identity.error) return unavailable()
    if (!identity.data) return res.status(403).json({ error: 'Sign in with a passkey to pay with Whop.' })
    const prior = await admin.from('payments').select('tx').eq('user_id', user.id).maybeSingle()
    if (prior.error) return unavailable()
    if (prior.data) return res.status(200).json({ paid: true })
    const response = await fetch('https://api.whop.com/api/v1/checkout_configurations', {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + key, 'Content-Type': 'application/json', 'Api-Version-Date': WHOP_VERSION },
      body: JSON.stringify({
        account_id: WHOP_ACCOUNT, variant_id: WHOP_PLAN, metadata: { fate_founder: user.id },
        redirect_url: origin + '/play?filing=return',
      }),
    })
    if (!response.ok) return unavailable()
    const checkout = await response.json()
    const destination = new URL(checkout.purchase_url)
    if (destination.origin !== 'https://whop.com' || !checkout.id?.startsWith('ch_')) return unavailable()
    return res.status(200).json({ url: destination.href })
  } catch {
    return unavailable()
  }
}
