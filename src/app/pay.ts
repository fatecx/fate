/**
 * The filing fee — $20 USDC on Base, verified server-side at /api/pay.
 * Also provides feeCents() (reads settled fee in cents, or null when unpaid)
 * and silent Base USDC balance lookup for the incorporation invoice.
 */
import { encodeFunctionData, formatUnits, parseAbi } from 'viem'
import {
  BASE_CHAIN_HEX,
  BASE_USDC,
  DEFAULT_BASE_RPC,
  DEFAULT_TREASURY,
  FILING_FEE_USDC,
} from '../shared/config'
import { apiUrl } from './api'
import { supa } from './cloud'
import { resolveProviderFor, type Eip1193Provider } from './wallet'

const ERC20_ABI = parseAbi([
  'function balanceOf(address owner) view returns (uint256)',
  'function transfer(address to, uint256 value) returns (bool)',
])

const PENDING_KEY = 'fate-pending-tx-'
const RPC_URL = (import.meta.env.VITE_BASE_RPC_URL as string | undefined) || DEFAULT_BASE_RPC

export const TREASURY = ((import.meta.env.VITE_TREASURY_ADDRESS as string | undefined)?.trim() || DEFAULT_TREASURY) as `0x${string}`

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

/** Read the wallet's USDC balance on Base (6 decimals). Returns null if RPC fails. */
export async function readUsdcBalance(address: string): Promise<bigint | null> {
  try {
    const data = encodeFunctionData({
      abi: ERC20_ABI,
      functionName: 'balanceOf',
      args: [address as `0x${string}`],
    })
    const res = await fetch(RPC_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'eth_call', params: [{ to: BASE_USDC, data }, 'latest'] }),
    })
    const body = (await res.json()) as { result?: string }
    if (!body?.result || !/^0x[0-9a-fA-F]+$/.test(body.result)) return null
    return BigInt(body.result)
  } catch {
    return null
  }
}

export function fmtUsdc(units: bigint): string {
  const num = Number(formatUnits(units, 6))
  if (!Number.isFinite(num)) return '0.00'
  return num.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

async function ensureBaseChain(provider: Eip1193Provider): Promise<void> {
  const cur = (await provider.request({ method: 'eth_chainId' }).catch(() => '')) as string
  if (typeof cur === 'string' && cur.toLowerCase() === BASE_CHAIN_HEX) return
  try {
    await provider.request({ method: 'wallet_switchEthereumChain', params: [{ chainId: BASE_CHAIN_HEX }] })
  } catch (err) {
    const code = (err as { code?: number })?.code
    if (code === 4001) throw new Error('Switch to Base to send the filing fee.')
    if (code !== 4902) throw err
    await provider.request({
      method: 'wallet_addEthereumChain',
      params: [
        {
          chainId: BASE_CHAIN_HEX,
          chainName: 'Base',
          nativeCurrency: { name: 'Ether', symbol: 'ETH', decimals: 18 },
          rpcUrls: [DEFAULT_BASE_RPC],
          blockExplorerUrls: ['https://basescan.org'],
        },
      ],
    })
  }
  // Adding a network does not guarantee the wallet switched to it.
  const active = await provider.request({ method: 'eth_chainId' })
  if (typeof active !== 'string' || active.toLowerCase() !== BASE_CHAIN_HEX) {
    throw new Error('Switch to Base to send the filing fee.')
  }
}

const inMemory = new Map<string, string>()

function savePending(uid: string, tx: string): void {
  inMemory.set(uid, tx)
  try { localStorage.setItem(PENDING_KEY + uid, JSON.stringify({ tx, uid })) } catch { /* ignore */ }
}

function clearPending(uid: string): void {
  inMemory.delete(uid)
  try { localStorage.removeItem(PENDING_KEY + uid) } catch { /* ignore */ }
}

/** Poll /api/pay until Base mines the tx and the server writes the payments row. */
async function verifyTx(uid: string, tx: string, jwt: string, onStage?: (s: string) => void): Promise<void> {
  for (let i = 0; i < 60; i++) {
    const res = await fetch(apiUrl('/api/pay'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ jwt, tx }),
    })
    const data = (await res.json().catch(() => ({}))) as { ok?: boolean; pending?: boolean; error?: string }
    if (res.ok && data.ok) {
      clearPending(uid)
      onStage?.('Filed ✓')
      return
    }
    if (res.status === 202 && data.pending) {
      onStage?.('Confirming on Base…')
      await new Promise((r) => setTimeout(r, 1500))
      continue
    }
    if (res.status === 503) {
      onStage?.('Waiting on Base RPC…')
      await new Promise((r) => setTimeout(r, 2000))
      continue
    }
    if ([400, 402, 403, 409].includes(res.status)) clearPending(uid)
    throw new Error(data.error || `Could not verify transaction (HTTP ${res.status}).`)
  }
  throw new Error('Base is taking longer than usual. Your tx is saved — reload in a minute to finish filing.')
}

// Serialize payment attempts across tabs. A retry only confirms the old transfer.
export async function payFilingFee(uid: string, expectedWallet: string, onStage?: (s: string) => void): Promise<void> {
  const file = async () => {
    onStage?.('Checking filing…')
    if (await feeCents(uid) !== null || await claimPendingPayment(uid, onStage)) return
    const provider = await resolveProviderFor()
    if (!provider) throw new Error('No wallet provider found. Reconnect your wallet.')
    const tx = await sendTransfer(provider, expectedWallet, onStage)
    await confirm(uid, tx, onStage)
  }
  if (globalThis.navigator?.locks) {
    return navigator.locks.request(PENDING_KEY + uid, { ifAvailable: true }, async lock => {
      if (!lock) throw new Error('Check the filing in your other tab.')
      await file()
    })
  }
  await file()
}

async function sendTransfer(
  provider: Eip1193Provider,
  expectedWallet: string,
  onStage?: (s: string) => void,
): Promise<string> {
  try {
    onStage?.('Checking wallet…')
    const accounts = (await provider.request({ method: 'eth_requestAccounts' })) as string[]
    const active = accounts?.[0]?.toLowerCase() ?? ''
    if (!active) throw new Error('No active account in wallet.')
    if (active !== expectedWallet.toLowerCase()) {
      throw new Error(`Your wallet is on ${active.slice(0, 6)}…${active.slice(-4)}. Switch back to ${expectedWallet.slice(0, 6)}…${expectedWallet.slice(-4)} or switch accounts.`)
    }

    onStage?.('Switching to Base…')
    await ensureBaseChain(provider)

    onStage?.('Confirm in wallet…')
    const data = encodeFunctionData({
      abi: ERC20_ABI,
      functionName: 'transfer',
      args: [TREASURY, FILING_FEE_USDC],
    })
    const tx = (await provider.request({
      method: 'eth_sendTransaction',
      params: [{ from: active, to: BASE_USDC, data, value: '0x0' }],
    })) as string
    if (!tx || !/^0x[0-9a-fA-F]{64}$/.test(tx)) throw new Error('Wallet did not return a transaction hash.')

    return tx
  } catch (err) {
    const code = (err as { code?: number })?.code
    const raw = err instanceof Error ? err.message : String(err ?? '')
    if (code === 4001 || /user rejected|user denied|cancelled|canceled/i.test(raw)) {
      throw new Error('Transfer cancelled. Nothing was charged.')
    }
    if (/insufficient|exceeds balance/i.test(raw)) {
      throw new Error('Not enough USDC (or ETH for gas) on Base.')
    }
    throw new Error(raw || 'Transfer failed.')
  }
}

export function pendingPayment(uid: string): string | null {
  const tx = inMemory.get(uid)
  if (tx) return tx
  try {
    const pending = JSON.parse(localStorage.getItem(PENDING_KEY + uid) ?? 'null')
    if (pending?.uid === uid && /^0x[0-9a-fA-F]{64}$/.test(pending.tx)) return pending.tx
  } catch { /* no readable device copy */ }
  return null
}

async function confirm(uid: string, tx: string, onStage?: (s: string) => void): Promise<void> {
  savePending(uid, tx)
  onStage?.('Confirming on Base…')
  const session = (await supa?.auth.getSession())?.data.session
  if (session?.user.id !== uid) throw new Error('Sign back in to confirm your payment.')
  await verifyTx(uid, tx, session.access_token, onStage)
}

export async function claimPendingPayment(uid: string, onStage?: (s: string) => void): Promise<boolean> {
  const tx = pendingPayment(uid)
  if (!tx) return false
  await confirm(uid, tx, onStage)
  return true
}
