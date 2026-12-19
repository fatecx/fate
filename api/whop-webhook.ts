/**
 * /api/whop-webhook — server-to-server backstop for Whop payments.
 *
 * If a player closes their tab during Apple Pay / 3DS redirect before the
 * browser's onComplete callback fires, Whop posts the settled payment here
 * with `metadata.user_id` (attached to the embedded checkout element).
 * Verifies Standard Webhooks signatures (webhook-id, webhook-timestamp,
 * webhook-signature) using WHOP_WEBHOOK_SECRET.
 */
import { createHmac, timingSafeEqual } from 'node:crypto'
import { createClient } from '@supabase/supabase-js'
import { parseWhopPayment, recordWhopPayment } from './whop'

export const config = { api: { bodyParser: false } }

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

async function readRawBody(req: any): Promise<string> {
  if (typeof req.rawBody === 'string') return req.rawBody
  if (typeof req.body === 'string') return req.body
  const chunks: Uint8Array[] = []
  for await (const chunk of req) chunks.push(typeof chunk === 'string' ? new Uint8Array(Buffer.from(chunk)) : new Uint8Array(chunk))
  return Buffer.concat(chunks).toString('utf8')
}

function verifySignature(raw: string, headers: Record<string, string | undefined>, secret: string): boolean {
  const id = headers['webhook-id'] ?? ''
  const ts = headers['webhook-timestamp'] ?? ''
  const sigHeader = headers['webhook-signature'] ?? ''
  if (!id || !ts || !sigHeader) return false
  const sec = Number(ts)
  if (!Number.isFinite(sec) || Math.abs(Date.now() / 1000 - sec) > 300) return false

  // Standard Webhooks secrets are prefixed with whsec_ followed by base64 key bytes.
  const key = new Uint8Array(secret.startsWith('whsec_') ? Buffer.from(secret.slice(6), 'base64') : Buffer.from(secret, 'utf8'))
  const expected = createHmac('sha256', key).update(`${id}.${ts}.${raw}`).digest('base64')
  const expectedBuf = new Uint8Array(Buffer.from(expected))

  for (const part of sigHeader.split(/\s+/)) {
    const [ver, sig] = part.split(',')
    if (ver !== 'v1' || !sig) continue
    const got = new Uint8Array(Buffer.from(sig))
    if (got.length === expectedBuf.length && timingSafeEqual(got, expectedBuf)) return true
  }
  return false
}

export default async function handler(req: any, res: any) {
  res.setHeader('Cache-Control', 'no-store')
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' })

  const secret = process.env.WHOP_WEBHOOK_SECRET
  const url = process.env.SUPABASE_URL
  const service = process.env.SUPABASE_SERVICE_ROLE
  if (!secret || !url || !service) return res.status(500).json({ error: 'webhook not configured' })

  try {
    const raw = await readRawBody(req)
    if (!verifySignature(raw, req.headers ?? {}, secret)) {
      return res.status(401).json({ error: 'invalid signature' })
    }
    const event = JSON.parse(raw)
    const type = String(event?.type ?? event?.action ?? '')
    if (type !== 'payment.succeeded' && type !== 'payment_succeeded') {
      return res.status(200).json({ ignored: true })
    }
    const payment = event?.data ?? event
    const uid = String(payment?.metadata?.user_id ?? payment?.checkout_metadata?.user_id ?? '')
    if (!UUID_RE.test(uid)) return res.status(200).json({ ignored: true, reason: 'no user_id' })

    const parsed = parseWhopPayment(payment)
    if (!parsed.ok) return res.status(200).json({ ignored: true, reason: parsed.error })

    const admin = createClient(url, service, { auth: { persistSession: false } })
    const result = await recordWhopPayment(admin, uid, parsed.data)
    return res.status(result.status >= 500 ? result.status : 200).json(result.body)
  } catch (err: any) {
    return res.status(500).json({ error: String(err?.message ?? err) })
  }
}
