/**
 * The filing fee — paid once, on Whop, and written to the record.
 *
 * The embedded checkout fires onComplete(planId, receiptId); the receipt goes
 * to /api/whop with this founder's access token, the server verifies it
 * against Whop's API and writes the payments row. A receipt that confirmed
 * but failed to land (network, closed tab) waits in localStorage and is
 * claimed on the next visit.
 */
import { supa } from './cloud'

export const WHOP_PLAN_ID = 'plan_oXvp9t9S4YzeQ'
const RECEIPT_KEY = 'fate-fee-receipt'

const API = (): string =>
  self.origin && self.origin.startsWith('http') && !self.origin.includes('localhost')
    ? `${self.origin}/api/whop`
    : 'https://www.fate.cx/api/whop'

/**
 * What the fee actually settled at, in cents — null when no payment is on
 * record. Promo codes make this less than 2000; a 100%-off code makes it 0,
 * and a $0 filing has nothing to withdraw.
 */
export async function feeCents(uid: string): Promise<number | null> {
  if (!supa || (await supa.auth.getSession()).data.session?.user.id !== uid) throw new Error('Sign in again to check your filing.')
  const { data, error } = await supa.from('payments').select('amount').eq('user_id', uid).maybeSingle()
  if (error) throw new Error('Could not verify your filing. Reconnect and retry.')
  if (!data) return null
  const amount = Number(data.amount)
  if (data.amount == null || !Number.isFinite(amount) || amount < 0) throw new Error('Could not read your filing fee.')
  return amount
}

/** Verify a fresh receipt server-side and write the payments row. */
export async function claimFeeReceipt(receipt: string, uid: string): Promise<void> {
  if (!supa) throw new Error('auth is not configured')
  const session = (await supa.auth.getSession()).data.session
  if (session?.user.id !== uid) throw new Error('Sign in with the original signature to verify your receipt.')
  try {
    localStorage.setItem(RECEIPT_KEY + session.user.id, JSON.stringify({ receipt, uid: session.user.id }))
  } catch {
    /* private mode — the claim below still runs */
  }
  const res = await fetch(API(), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ receipt, jwt: session.access_token }),
  })
  const j = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string }
  if (!res.ok || j.ok !== true) throw new Error(j.error || 'Could not confirm the filing. Reload to retry.')
  try {
    localStorage.removeItem(RECEIPT_KEY + session.user.id)
  } catch {
    /* ignore */
  }
}

/** A confirmed fee whose row never landed gets claimed on the next visit. */
export async function claimPendingFee(uid: string): Promise<boolean> {
  if (!supa) return false
  const session = (await supa.auth.getSession()).data.session
  if (session?.user.id !== uid) throw new Error('Sign in again to check your receipt.')
  let raw: string | null
  try {
    raw = localStorage.getItem(RECEIPT_KEY + uid) ?? localStorage.getItem(RECEIPT_KEY)
  } catch {
    return false
  }
  if (!raw) return false
  const r = JSON.parse(raw) as { receipt?: string; uid?: string }
  if (!r?.receipt || r.uid !== uid) return false
  await claimFeeReceipt(r.receipt, uid)
  if (localStorage.getItem(RECEIPT_KEY) === raw) localStorage.removeItem(RECEIPT_KEY)
  return true
}
