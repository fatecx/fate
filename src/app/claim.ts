/**
 * One-time static snapshot waiver client ($FATE on Base, Bureaucrats on BTC).
 *
 * Read-only message signing (no transactions, no gas). Supports injected
 * EVM/Bitcoin wallets plus a manual offline copy/paste signature fallback for
 * hardware wallets and Sparrow vaults.
 */
import { apiUrl } from './api'
import { supa } from './cloud'
import { esc } from './html'

export type ClaimChain = 'base' | 'btc'

interface ChallengeResp {
  ok?: boolean
  alreadyClaimed?: boolean
  address?: string
  chain?: ClaimChain
  collection?: string
  nonce?: string
  message?: string
  error?: string
}

async function callClaim(body: Record<string, unknown>): Promise<ChallengeResp> {
  const res = await fetch(apiUrl('/api/claim'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  const data = (await res.json().catch(() => ({}))) as ChallengeResp
  if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`)
  return data
}

async function getJwt(uid: string): Promise<string> {
  if (!supa) throw new Error('Auth is not configured.')
  const sess = (await supa.auth.getSession()).data.session
  if (!sess || sess.user.id !== uid) throw new Error('Sign in again to claim.')
  return sess.access_token
}

async function connectAndSignBase(uid: string, onStatus: (s: string) => void): Promise<string> {
  const eth = (window as any).ethereum
  if (!eth?.request) throw new Error('No Base/EVM wallet detected. Use manual sign below.')
  onStatus('Requesting wallet address…')
  const accounts = (await eth.request({ method: 'eth_requestAccounts' })) as string[]
  const address = accounts?.[0]
  if (!address) throw new Error('No account selected.')
  const jwt = await getJwt(uid)
  onStatus('Checking snapshot…')
  const ch = await callClaim({ action: 'challenge', chain: 'base', address, jwt })
  if (ch.alreadyClaimed) return ch.collection ?? 'fate'
  onStatus('Sign the read-only message in your wallet…')
  const signature = (await eth.request({ method: 'personal_sign', params: [ch.message, address] })) as string
  onStatus('Verifying signature…')
  const res = await callClaim({ action: 'verify', chain: 'base', address: ch.address, nonce: ch.nonce, signature, jwt })
  return res.collection ?? 'fate'
}

async function connectAndSignBtc(uid: string, onStatus: (s: string) => void): Promise<string> {
  const w = window as any
  const jwt = await getJwt(uid)
  let address = ''
  let signFn: ((msg: string) => Promise<string>) | null = null

  if (w.unisat) {
    onStatus('Connecting UniSat…')
    const accounts = (await w.unisat.requestAccounts()) as string[]
    address = accounts?.[0] ?? ''
    signFn = (msg) => w.unisat.signMessage(msg, 'bip322-simple')
  } else if (w.LeatherProvider) {
    onStatus('Connecting Leather…')
    const resp = await w.LeatherProvider.request('getAddresses')
    const list = resp?.result?.addresses ?? []
    const ord = list.find((a: any) => a.type === 'p2tr') ?? list.find((a: any) => a.symbol === 'BTC')
    address = ord?.address ?? ''
    signFn = async (msg) => {
      const r = await w.LeatherProvider.request('signMessage', { message: msg, paymentType: ord?.type === 'p2tr' ? 'p2tr' : 'p2wpkh' })
      return r?.result?.signature ?? ''
    }
  } else if (w.okxwallet?.bitcoin) {
    onStatus('Connecting OKX Wallet…')
    const acc = await w.okxwallet.bitcoin.connect()
    address = acc?.address ?? ''
    signFn = (msg) => w.okxwallet.bitcoin.signMessage(msg, 'bip322-simple')
  } else {
    throw new Error('No UniSat, Leather, or OKX Bitcoin wallet detected. For Xverse, Magic Eden, Sparrow, or Ledger, use manual sign below.')
  }

  if (!address || !signFn) throw new Error('Could not read an Ordinals address.')
  onStatus('Checking snapshot…')
  const ch = await callClaim({ action: 'challenge', chain: 'btc', address, jwt })
  if (ch.alreadyClaimed) return ch.collection ?? 'bureaucrats'
  onStatus('Sign the read-only BIP-322 message in your wallet…')
  const signature = await signFn(ch.message!)
  onStatus('Verifying signature…')
  const res = await callClaim({ action: 'verify', chain: 'btc', address: ch.address, nonce: ch.nonce, signature, jwt })
  return res.collection ?? 'bureaucrats'
}

export interface SelfClaimStatus {
  eligible: boolean
  collection?: string
  alreadyClaimed?: boolean
  claimedElsewhere?: boolean
}

export async function checkSelfClaim(uid: string): Promise<SelfClaimStatus> {
  try {
    const jwt = await getJwt(uid)
    const res = await callClaim({ action: 'status', jwt }) as SelfClaimStatus
    return res
  } catch {
    return { eligible: false }
  }
}

export async function claimSelf(uid: string): Promise<string> {
  const jwt = await getJwt(uid)
  const res = await callClaim({ action: 'self', jwt })
  return res.collection ?? 'fate'
}

export function mountClaimPanel(
  container: HTMLElement,
  uid: string,
  onClaimed: (collection: string) => void | Promise<void>,
  initialChain: ClaimChain = 'btc',
  setBusy: (busy: boolean) => void = () => {},
): void {
  let chain: ClaimChain = initialChain
  let pending: { address: string; nonce: string; message: string; collection: string } | null = null

  const draw = (): void => {
    container.innerHTML = `
      <div class="claim-box">
        <div class="claim-tabs" role="tablist">
          <button type="button" class="claim-tab${chain === 'btc' ? ' on' : ''}" data-chain="btc">Bureaucrats · BTC</button>
          <button type="button" class="claim-tab${chain === 'base' ? ' on' : ''}" data-chain="base">$FATE · Base</button>
        </div>
        <p class="claim-note">
          ${chain === 'base'
            ? 'Snapshot of Base $FATE holders. Read-only signature — no transaction, no gas. One free filing per address.'
            : 'Snapshot of Bitcoin Ordinals Bureaucrats holders. Use your Ordinals (bc1p) address, not your payment address. One free filing per address.'}
        </p>
        <button type="button" class="cta claim-connect" id="clConnect">
          ${chain === 'base' ? 'Connect Base wallet & sign →' : 'Connect UniSat / Leather / OKX →'}
        </button>
        <details class="claim-manual">
          <summary>Or sign manually (Xverse, Magic Eden, Sparrow, Ledger)</summary>
          <div class="claim-row">
            <input type="text" id="clAddr" class="claim-input" placeholder="${chain === 'base' ? '0x…' : 'bc1p…'}" value="${esc(pending?.address ?? '')}" autocomplete="off" spellcheck="false" />
            <button type="button" class="paction" id="clCheck">Get message</button>
          </div>
          ${pending ? `
            <label class="claim-lbl">Copy and sign this exact message (${chain === 'btc' ? 'BIP-322' : 'personal_sign'}):</label>
            <textarea class="claim-msg" id="clMsg" readonly rows="5">${esc(pending.message)}</textarea>
            <label class="claim-lbl" for="clSig">Paste signature:</label>
            <textarea class="claim-msg" id="clSig" rows="2" placeholder="Paste signature here"></textarea>
            <button type="button" class="cta" id="clVerify">Verify & unlock →</button>
          ` : ''}
        </details>
        <div class="werr" id="clErr" role="alert"></div>
      </div>`

    const err = container.querySelector<HTMLElement>('#clErr')!
    const setStatus = (msg: string): void => { err.textContent = msg }

    container.querySelectorAll<HTMLButtonElement>('[data-chain]').forEach((b) => {
      b.addEventListener('click', () => {
        chain = b.dataset.chain === 'btc' ? 'btc' : 'base'
        pending = null
        draw()
      })
    })

    const connectBtn = container.querySelector<HTMLButtonElement>('#clConnect')
    connectBtn?.addEventListener('click', () => {
      void (async () => {
        setBusy(true)
        setStatus('')
        try {
          const col = chain === 'base'
            ? await connectAndSignBase(uid, setStatus)
            : await connectAndSignBtc(uid, setStatus)
          await onClaimed(col)
        } catch (ex) {
          setStatus(ex instanceof Error ? ex.message : String(ex))
        } finally {
          setBusy(false)
        }
      })()
    })

    container.querySelector<HTMLButtonElement>('#clCheck')?.addEventListener('click', () => {
      void (async () => {
        const address = container.querySelector<HTMLInputElement>('#clAddr')?.value.trim() ?? ''
        if (!address) { setStatus('Enter your address first.'); return }
        setBusy(true)
        setStatus('Checking snapshot…')
        try {
          const jwt = await getJwt(uid)
          const ch = await callClaim({ action: 'challenge', chain, address, jwt })
          if (ch.alreadyClaimed) { await onClaimed(ch.collection ?? 'holder'); return }
          pending = { address: ch.address!, nonce: ch.nonce!, message: ch.message!, collection: ch.collection ?? 'holder' }
          draw()
          container.querySelector('details')?.setAttribute('open', '')
        } catch (ex) {
          setStatus(ex instanceof Error ? ex.message : String(ex))
        } finally {
          setBusy(false)
        }
      })()
    })

    container.querySelector<HTMLButtonElement>('#clVerify')?.addEventListener('click', () => {
      void (async () => {
        if (!pending) return
        const signature = container.querySelector<HTMLTextAreaElement>('#clSig')?.value.trim() ?? ''
        if (!signature) { setStatus('Paste the signature first.'); return }
        setBusy(true)
        setStatus('Verifying signature…')
        try {
          const jwt = await getJwt(uid)
          const res = await callClaim({
            action: 'verify',
            chain,
            address: pending.address,
            nonce: pending.nonce,
            signature,
            jwt,
          })
          await onClaimed(res.collection ?? pending.collection)
        } catch (ex) {
          setStatus(ex instanceof Error ? ex.message : String(ex))
        } finally {
          setBusy(false)
        }
      })()
    })
  }

  draw()
}
