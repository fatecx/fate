import type { Effect } from '../engine/effects'
import { esc } from './html'
import { contractualPreview, formatBeatHtml, type StageBeat } from './stage'

/** Keep the homepage scene and the playable stage on the same presentation. */
export function beatCardHtml(beat: StageBeat, header: string, stakes?: 'crisis' | 'reckoning'): string {
  const emphasis = stakes && beat.kind !== 'outcome' ? ` cs-is-${stakes}` : ''
  return `<div class="cs-card cs-kind-${beat.kind}${beat.kind === 'dialogue' ? ' cs-is-dialogue' : ''}${emphasis}">
    ${header}
    <p class="cs-text">${formatBeatHtml(beat.text, esc)}</p>
  </div>`
}

export function beatPipsHtml(beats: readonly StageBeat[], index: number): string {
  return beats.map((_, i) =>
    `<button type="button" class="cs-pip${i === index ? ' on' : i < index ? ' done' : ''}" data-beat="${i}" aria-label="Beat ${i + 1}"${i === index ? ' aria-current="step"' : ''}></button>`,
  ).join('')
}

/** Renders explicit contractual terms ONLY (cash, equity, revenue, burn).
 *  Stress, cred, and relationship consequences stay hidden until committed so
 *  players read the room instead of shopping green/red pills. On crisis and
 *  reckoning scenes, chips vanish completely — raw stakes only. */
export function fxChips(effects: readonly Effect[], hideAll = false): string {
  if (hideAll) return ''
  const { money, stake, rev, burn } = contractualPreview(effects)
  const chips: string[] = []
  const chip = (good: boolean, label: string): void => {
    chips.push(`<span class="fx ${good ? 'good' : 'bad'}">${label}</span>`)
  }
  if (money) chip(money > 0, `${money > 0 ? '+' : '−'} cash`)
  if (stake) chip(stake < 0, `${stake > 0 ? '−' : '+'} equity`)
  if (rev) chip(rev > 0, `${rev > 0 ? '+' : '−'} revenue`)
  if (burn) chip(burn < 0, `${burn > 0 ? '+' : '−'} burn`)
  return chips.length ? `<span class="fx-row">${chips.join('')}</span>` : ''
}
