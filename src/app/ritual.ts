/**
 * Ritual blocking dialogs — confirm, notice, and step-log modals.
 * Ensures any replaced modal cleanly removes its keydown listener.
 */
import { esc } from './html'

export interface RitualStep {
  el: HTMLElement
  ok: (msg?: string) => void
  err: (msg: string) => void
}

let activeCleanup: (() => void) | null = null

function ritualOpen(kicker: string, title: string, bodyHtml: string, onBeforeOpen?: () => void): HTMLElement {
  onBeforeOpen?.()
  activeCleanup?.()
  activeCleanup = null
  document.querySelector('.ritual-veil')?.remove()
  const veil = document.createElement('div')
  veil.className = 'ritual-veil'
  veil.innerHTML = `<div class="ritual" role="dialog" aria-modal="true">
    <div class="rit-kicker">${esc(kicker)}</div>
    <div class="rit-title">${esc(title)}</div>
    <div class="rit-body">${bodyHtml}</div>
  </div>`
  document.body.appendChild(veil)
  veil.querySelector<HTMLElement>('[data-no], [data-ok]')?.focus()
  return veil
}

export function ritualConfirm(
  opts: { kicker: string; title: string; body: string; yes: string; no?: string; danger?: boolean },
  onBeforeOpen?: () => void,
): Promise<boolean> {
  return new Promise((resolve) => {
    const veil = ritualOpen(
      opts.kicker,
      opts.title,
      `<p class="rit-prose">${esc(opts.body)}</p>
       <div class="rit-actions">
         <button class="rit-btn ${opts.danger ? 'danger' : 'go'}" data-yes>${esc(opts.yes)}</button>
         <button class="rit-btn" data-no>${esc(opts.no ?? 'Go back')}</button>
       </div>`,
      onBeforeOpen,
    )
    let settled = false
    const done = (v: boolean): void => {
      if (settled) return
      settled = true
      veil.remove()
      document.removeEventListener('keydown', onKey)
      if (activeCleanup === cancel) activeCleanup = null
      resolve(v)
    }
    const cancel = (): void => done(false)
    activeCleanup = cancel
    const onKey = (e: KeyboardEvent): void => {
      if (e.key === 'Escape') {
        e.stopPropagation()
        done(false)
      }
    }
    document.addEventListener('keydown', onKey)
    veil.querySelector('[data-yes]')?.addEventListener('click', () => done(true), { once: true })
    veil.querySelector('[data-no]')?.addEventListener('click', () => done(false), { once: true })
  })
}
