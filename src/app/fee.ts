/**
 * The filing fee — paid once on Whop (or waived via /api/claim snapshot).
 */
import { WHOP_PLAN_ID } from '../shared/config'
import { apiUrl } from './api'
import { supa } from './cloud'

export { WHOP_PLAN_ID }
const RECEIPT_KEY = 'fate-fee-receipt-'

/** Settled fee in cents, or null when no payment/claim is on record. */
export async function feeCents(uid: string): Promise<number | null> {
  if (!supa || (await supa.auth.getSession()).data.session?.user.id !== uid) {
    throw new Error('Sign in again to check your filing.')
  }
  const { data, error } = await supa.from('payments').select('amount').eq('user_id', uid).maybeSingle()
  if (error) throw new Error('Could not verify your filing. Reconnect and retry.')
  if (!data) return null
  const amount = Number(data.amount)
  if (data.amount == null || !Number.isFinite(amount) || amount < 0) {
    throw new Error('Could not read your filing fee.')
  }
  return amount
}

/** Verify a fresh Whop receipt server-side and write the payments row. */
export async function claimFeeReceipt(receipt: string, uid: string): Promise<void> {
  if (!supa) throw new Error('auth is not configured')
  const session = (await supa.auth.getSession()).data.session
  if (session?.user.id !== uid) throw new Error('Sign in with the original signature to verify your receipt.')
  try {
    localStorage.setItem(RECEIPT_KEY + uid, JSON.stringify({ receipt, uid }))
  } catch {
    /* private mode */
  }
  const res = await fetch(apiUrl('/api/whop'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ receipt, jwt: session.access_token }),
  })
  const j = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string }
  if (!res.ok || j.ok !== true) throw new Error(j.error || 'Could not confirm the filing. Reload to retry.')
  try {
    localStorage.removeItem(RECEIPT_KEY + uid)
  } catch {
    /* ignore */
  }
}

/** Retry a confirmed receipt whose server write was interrupted. */
export async function claimPendingFee(uid: string): Promise<boolean> {
  if (!supa) return false
  const session = (await supa.auth.getSession()).data.session
  if (session?.user.id !== uid) throw new Error('Sign in again to check your receipt.')
  let parsed: { receipt?: string; uid?: string } | null = null
  try {
    const raw = localStorage.getItem(RECEIPT_KEY + uid)
    if (!raw) return false
    parsed = JSON.parse(raw) as { receipt?: string; uid?: string }
  } catch {
    try { localStorage.removeItem(RECEIPT_KEY + uid) } catch { /* ignore */ }
    return false
  }
  if (!parsed?.receipt || parsed.uid !== uid) return false
  await claimFeeReceipt(parsed.receipt, uid)
  return true
}
