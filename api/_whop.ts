import { FILING_FEE_CENTS } from './_config.js'

export const WHOP_ACCOUNT = 'biz_Qw8u9WL6J8L2bm'
export const WHOP_PLAN = 'plan_oXvp9t9S4YzeQ'
export const WHOP_VERSION = '2026-12-16-2'

type Money = { amount: string; currency: string }
export interface WhopPayment {
  id: string
  account_id: string
  variant_id: string
  status: string
  substatus?: string
  metadata?: { fate_founder?: string }
  currency: string
  total: Money
  subtotal: Money
  auto_refunded?: boolean
  refunded_amount?: Money | null
  refunded_at?: string | null
}

function cents(value?: Money): number {
  if (value?.currency !== 'usd' || !/^\d+(?:\.\d{1,2})?$/.test(value.amount)) return NaN
  return Math.round(Number(value.amount) * 100)
}

// Whop amounts are decimal strings in major units. Total can include tax.
export function filingFor(payment: WhopPayment | undefined) {
  const uid = payment?.metadata?.fate_founder
  if (!payment || !uid || !/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i.test(uid)) return null
  const amount = cents(payment.total)
  if (!/^pay_[a-z0-9]+$/i.test(payment.id) || payment.account_id !== WHOP_ACCOUNT ||
      payment.variant_id !== WHOP_PLAN || payment.status !== 'paid' || payment.currency !== 'usd' ||
      /refund|disput|void/i.test(payment.substatus ?? '') || payment.auto_refunded || payment.refunded_at ||
      (payment.refunded_amount != null && cents(payment.refunded_amount) !== 0) ||
      cents(payment.subtotal) !== FILING_FEE_CENTS || !Number.isSafeInteger(amount) || amount < FILING_FEE_CENTS) return null
  return { user_id: uid, tx: payment.id, wallet: '', payer: 'whop', chain: 'whop', asset: 'usd', amount }
}
