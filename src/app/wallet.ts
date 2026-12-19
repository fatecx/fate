/**
 * Headless wallet discovery & SIWE sign-in for FATE (vanilla TS, zero vendor modal).
 *
 * - Discovers installed EVM wallets via EIP-6963 (Rabby, MetaMask, Phantom,
 *   Coinbase Wallet, Rainbow, etc.) plus legacy window.ethereum fallback.
 * - Offers Base Account (Coinbase's passkey smart wallet — no extension needed),
 *   lazy-loaded strictly on click so it never probes or pops up on page load.
 * - Signs a server-issued EIP-4361 message (EIP-55 checksummed via viem) and
 *   verifies at /api/auth (supports EOAs + EIP-1271 + ERC-6492 smart wallets).
 */
import { getAddress, stringToHex } from 'viem'
import { apiUrl } from './api'
import { supa } from './cloud'

export interface Eip1193Provider {
  request: (args: { method: string; params?: unknown }) => Promise<unknown>
  on?: (event: string, listener: (...args: any[]) => void) => void
  removeListener?: (event: string, listener: (...args: any[]) => void) => void
}

export interface DiscoveredWallet {
  id: string
  name: string
  icon?: string
  kind: 'injected' | 'base'
  tag: string
  getProvider: () => Promise<Eip1193Provider>
}

interface Announced {
  id: string
  rdns: string
  name: string
  icon?: string
  provider: Eip1193Provider
}

const LAST_WALLET_KEY = 'fate-wallet-id'
const CHUNK_RELOAD_KEY = 'fate-chunk-reloaded'

const PHANTOM_ICON =
  'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDgiIGhlaWdodD0iMTA4IiB2aWV3Qm94PSIwIDAgMTA4IDEwOCIgZmlsbD0ibm9uZSI+CjxyZWN0IHdpZHRoPSIxMDgiIGhlaWdodD0iMTA4IiByeD0iMjYiIGZpbGw9IiNBQjlGRjIiLz4KPHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik00Ni41MjY3IDY5LjkyMjlDNDIuMDA1NCA3Ni44NTA5IDM0LjQyOTIgODUuNjE4MiAyNC4zNDggODUuNjE4MkMxOS41ODI0IDg1LjYxODIgMTUgODMuNjU2MyAxNSA3NS4xMzQyQzE1IDUzLjQzMDUgNDQuNjMyNiAxOS44MzI3IDcyLjEyNjggMTkuODMyN0M4Ny43NjggMTkuODMyNyA5NCAzMC42ODQ2IDk0IDQzLjAwNzlDOTQgNTguODI1OCA4My43MzU1IDc2LjkxMjIgNzMuNTMyMSA3Ni45MTIyQzcwLjI5MzkgNzYuOTEyMiA2OC43MDUzIDc1LjEzNDIgNjguNzA1MyA3Mi4zMTRDNjguNzA1MyA3MS41NzgzIDY4LjgyNzUgNzAuNzgxMiA2OS4wNzE5IDY5LjkyMjlDNjUuNTg5MyA3NS44Njk5IDU4Ljg2ODUgODEuMzg3OCA1Mi41NzU0IDgxLjM4NzhDNDcuOTkzIDgxLjM4NzggNDUuNjcxMyA3OC41MDYzIDQ1LjY3MTMgNzQuNDU5OEM0NS42NzEzIDcyLjk4ODQgNDUuOTc2OCA3MS40NTU2IDQ2LjUyNjcgNjkuOTIyOVpNODMuNjc2MSA0Mi41Nzk0QzgzLjY3NjEgNDYuMTcwNCA4MS41NTc1IDQ3Ljk2NTggNzkuMTg3NSA0Ny45NjU4Qzc2Ljc4MTYgNDcuOTY1OCA3NC42OTg5IDQ2LjE3MDQgNzQuNjk4OSA0Mi41Nzk0Qzc0LjY5ODkgMzguOTg4NSA3Ni43ODE2IDM3LjE5MzEgNzkuMTg3NSAzNy4xOTMxQzgxLjU1NzUgMzcuMTkzMSA4My42NzYxIDM4Ljk4ODUgODMuNjc2MSA0Mi41Nzk0Wk03MC4yMTAzIDQyLjU3OTVDNzAuMjEwMyA0Ni4xNzA0IDY4LjA5MTYgNDcuOTY1OCA2NS43MjE2IDQ3Ljk2NThDNjMuMzE1NyA0Ny45NjU4IDYxLjIzMyA0Ni4xNzA0IDYxLjIzMyA0Mi41Nzk1QzYxLjIzMyAzOC45ODg1IDYzLjMxNTcgMzcuMTkzMSA2NS43MjE2IDM3LjE5MzFDNjguMDkxNiAzNy4xOTMxIDcwLjIxMDMgMzguOTg4NSA3MC4yMTAzIDQyLjU3OTVaIiBmaWxsPSIjRkZGREY4Ii8+Cjwvc3ZnPg=='

const BASE_ICON =
  'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMTEgMTExIj48cmVjdCB3aWR0aD0iMTExIiBoZWlnaHQ9IjExMSIgcng9IjI0IiBmaWxsPSIjMDA1MkZGIi8+PHJlY3QgeD0iMjQiIHk9IjI0IiB3aWR0aD0iNjMiIGhlaWdodD0iNjMiIHJ4PSIxMiIgZmlsbD0iI0ZGRkZGRiIvPjwvc3ZnPg=='

const announced: Announced[] = []
const listeners = new Set<() => void>()
let discoveryStarted = false
let baseSdkProvider: Eip1193Provider | null = null
let activeProvider: Eip1193Provider | null = null
let accountListenerCleanup: (() => void) | null = null

function safeIcon(icon?: string): string | undefined {
  return typeof icon === 'string' && icon.startsWith('data:image/') ? icon : undefined
}

export function initWalletDiscovery(): void {
  if (discoveryStarted || typeof window === 'undefined') return
  discoveryStarted = true
  window.addEventListener('eip6963:announceProvider', (e) => {
    const detail = (e as CustomEvent<{ info?: { uuid?: string; rdns?: string; name?: string; icon?: string }; provider?: Eip1193Provider }>).detail
    if (!detail?.provider || !detail.info?.name) return
    const rdns = detail.info.rdns ?? ''
    const id = detail.info.uuid ?? rdns ?? detail.info.name
    if (announced.some((w) => w.id === id || (rdns && w.rdns === rdns))) return
    announced.push({
      id,
      rdns,
      name: detail.info.name,
      icon: safeIcon(detail.info.icon),
      provider: detail.provider,
    })
    for (const fn of listeners) fn()
  })
  window.dispatchEvent(new Event('eip6963:requestProvider'))
}

export function onWalletsChanged(fn: () => void): () => void {
  listeners.add(fn)
  return () => listeners.delete(fn)
}

async function getBaseAccountProvider(): Promise<Eip1193Provider> {
  if (baseSdkProvider) return baseSdkProvider
  let mod: typeof import('@base-org/account')
  try {
    mod = await import('@base-org/account')
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err)
    if (/dynamically imported module|importing a module script|failed to fetch/i.test(msg)) {
      try {
        if (!sessionStorage.getItem(CHUNK_RELOAD_KEY)) {
          sessionStorage.setItem(CHUNK_RELOAD_KEY, '1')
          location.assign('/play?connect=1')
          return await new Promise<never>(() => {})
        }
        sessionStorage.removeItem(CHUNK_RELOAD_KEY)
      } catch { /* ignore */ }
      throw new Error('A new version of FATE just deployed. Refresh the page and tap Base Account again.')
    }
    throw err
  }
  try { sessionStorage.removeItem(CHUNK_RELOAD_KEY) } catch { /* ignore */ }
  const sdk = mod.createBaseAccountSDK({
    appName: 'FATE, INC.',
    appLogoUrl: 'https://www.fate.cx/icon-512.png',
  })
  baseSdkProvider = sdk.getProvider() as unknown as Eip1193Provider
  return baseSdkProvider
}

/** Ordered list of detected browser wallets plus Base Account (passkey smart wallet). */
export function listWallets(): DiscoveredWallet[] {
  initWalletDiscovery()
  const out: DiscoveredWallet[] = []
  const priority = ['rabby', 'metamask', 'phantom', 'coinbase', 'rainbow']
  const sorted = announced.slice().sort((a, b) => {
    const ai = priority.findIndex((p) => a.name.toLowerCase().includes(p) || a.rdns.toLowerCase().includes(p))
    const bi = priority.findIndex((p) => b.name.toLowerCase().includes(p) || b.rdns.toLowerCase().includes(p))
    return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi) || a.name.localeCompare(b.name)
  })
  for (const w of sorted) {
    out.push({
      id: w.rdns || w.id,
      name: w.name,
      icon: w.icon ?? (w.name.toLowerCase().includes('phantom') ? PHANTOM_ICON : undefined),
      kind: 'injected',
      tag: 'INSTALLED',
      getProvider: async () => w.provider,
    })
  }
  const win = window as unknown as { phantom?: { ethereum?: Eip1193Provider }; ethereum?: Eip1193Provider }
  if (win.phantom?.ethereum && !out.some((w) => w.name.toLowerCase().includes('phantom'))) {
    const p = win.phantom.ethereum
    out.push({ id: 'phantom-legacy', name: 'Phantom', icon: PHANTOM_ICON, kind: 'injected', tag: 'INSTALLED', getProvider: async () => p })
  }
  if (!out.length && win.ethereum) {
    const p = win.ethereum
    out.push({ id: 'injected', name: 'Browser wallet', kind: 'injected', tag: 'INSTALLED', getProvider: async () => p })
  }
  out.push({
    id: 'base-account',
    name: 'Base Account',
    icon: BASE_ICON,
    kind: 'base',
    tag: 'PASSKEY · NO EXTENSION',
    getProvider: getBaseAccountProvider,
  })
  return out
}

export function getActiveProvider(): Eip1193Provider | null {
  return activeProvider
}

/** Resolve the remembered provider without eagerly instantiating Base Account on boot. */
export async function resolveProviderFor(walletId?: string | null): Promise<Eip1193Provider | null> {
  if (activeProvider) return activeProvider
  let id = walletId
  if (!id) {
    try { id = sessionStorage.getItem(LAST_WALLET_KEY) } catch { id = null }
  }
  const all = listWallets()
  const match = id ? all.find((w) => w.id === id) : all.find((w) => w.kind === 'injected') ?? all[0]
  if (!match) return null
  activeProvider = await match.getProvider()
  return activeProvider
}

export function clearActiveWallet(): void {
  accountListenerCleanup?.()
  accountListenerCleanup = null
  activeProvider = null
  try { sessionStorage.removeItem(LAST_WALLET_KEY) } catch { /* ignore */ }
}

function attachAccountWatcher(provider: Eip1193Provider, expectedLower: string): void {
  accountListenerCleanup?.()
  accountListenerCleanup = null
  if (!provider.on) return
  const onAccounts = (accounts: unknown) => {
    const list = Array.isArray(accounts) ? accounts : []
    const next = typeof list[0] === 'string' ? list[0].toLowerCase() : ''
    if (next && next !== expectedLower && typeof document !== 'undefined') {
      document.dispatchEvent(new CustomEvent('fate-wallet-changed', { detail: { expected: expectedLower, current: next } }))
    }
  }
  provider.on('accountsChanged', onAccounts)
  accountListenerCleanup = () => provider.removeListener?.('accountsChanged', onAccounts)
}

function friendlyError(err: unknown): string {
  const code = (err as { code?: number })?.code
  const raw = err instanceof Error ? err.message : String(err ?? '')
  if (code === 4001 || /user rejected|user denied|cancelled|canceled|abort/i.test(raw)) {
    return 'Signature cancelled. Tap your wallet to try again.'
  }
  if (code === -32002 || /already pending/i.test(raw)) {
    return 'A request is already open in your wallet extension.'
  }
  return raw || 'Could not connect wallet.'
}

async function callAuth(body: Record<string, unknown>): Promise<Record<string, any>> {
  const res = await fetch(apiUrl('/api/auth'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  const data = (await res.json().catch(() => ({}))) as Record<string, any>
  if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`)
  return data
}

/** Connect chosen wallet, sign server-issued SIWE message, and establish Supabase session. */
export async function connectAndSign(wallet: DiscoveredWallet, onStatus?: (msg: string) => void): Promise<string> {
  if (!supa) throw new Error('Auth is not configured.')
  try {
    onStatus?.('Connecting…')
    const provider = await wallet.getProvider()
    const accounts = (await provider.request({ method: 'eth_requestAccounts' })) as string[]
    const raw = accounts?.[0]
    if (!raw) throw new Error('No account returned by wallet.')
    const address = getAddress(raw)

    onStatus?.('Preparing signature…')
    const challenge = await callAuth({ action: 'nonce', address })
    const message = String(challenge.message ?? '')
    if (!message) throw new Error('Could not start sign-in.')

    onStatus?.('Approve in wallet…')
    const signature = (await provider.request({
      method: 'personal_sign',
      params: [stringToHex(message), address],
    })) as string
    if (!signature) throw new Error('No signature returned.')

    onStatus?.('Verifying…')
    const verified = await callAuth({ action: 'verify', address, message, signature })
    const { access_token, refresh_token } = verified
    if (!access_token || !refresh_token) throw new Error('Could not establish session.')

    const { error } = await supa.auth.setSession({ access_token, refresh_token })
    if (error) throw new Error(error.message)

    activeProvider = provider
    try { sessionStorage.setItem(LAST_WALLET_KEY, wallet.id) } catch { /* ignore */ }
    attachAccountWatcher(provider, address.toLowerCase())
    return address
  } catch (err) {
    throw new Error(friendlyError(err))
  }
}
