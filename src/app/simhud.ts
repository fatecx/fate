/**
 * Live Founder Sim Ledger Header — fixed 5-column zero-shift financial readout
 * (DATE · BANK · CASH FLOW · STRESS · CRED) + color-keyed Cap Table ownership
 * bar & stakeholder legend, pinned cleanly above the right-pane decision deck.
 */
import type { CharacterDef } from '../content/schema'
import { netBurn, runwayWeeks, type GameState } from '../engine/types'

const SLICE_COLORS = ['#b4540a', '#2e6f95', '#1f7a5c', '#8c5a2b', '#6d597a', '#5c6b73']
const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'] as const

export interface CalendarInfo {
  monthYear: string    // "MAR 2031"
  fullDate: string     // "MAR 10, 2031"
  yearNum: number      // 2031
  monthIndex: number   // 0..11
  monthQuarter: number // 1..4 (clean 4-pip rhythm across every month)
  yearPct: number      // 2..100 across Jan 1..Dec 31
}

export function calendarFor(epoch: number): CalendarInfo {
  const base = new Date(2031, 2, 3) // Mar 3, 2031
  const d = new Date(base.getTime() + epoch * 7 * 86400_000)
  const monthIndex = d.getMonth()
  const day = d.getDate()
  const yearNum = d.getFullYear()
  const daysInMonth = new Date(yearNum, monthIndex + 1, 0).getDate()
  const monthQuarter = Math.min(4, Math.max(1, Math.ceil((day / daysInMonth) * 4)))
  const jan1 = new Date(yearNum, 0, 1).getTime()
  const dayOfYear = Math.floor((d.getTime() - jan1) / 86400_000) + 1
  const yearPct = Math.min(100, Math.max(2, Math.round((dayOfYear / 365) * 100)))
  const mon = MONTHS[monthIndex]
  return {
    monthYear: `${mon} ${yearNum}`,
    fullDate: `${mon} ${day}, ${yearNum}`,
    yearNum,
    monthIndex,
    monthQuarter,
    yearPct,
  }
}

function fmtMoney(n: number): string {
  const abs = Math.abs(n)
  const s = abs >= 1_000_000 ? `$${(abs / 1_000_000).toFixed(abs >= 10_000_000 ? 0 : 1)}M` : `$${Math.round(abs / 1000)}k`
  return (n < 0 ? '−' : '') + s
}

function shortHolderName(ch: CharacterDef | undefined, fallback: string): string {
  if (!ch) return fallback
  const cleaned = ch.name.replace(/^(Mrs\.|Mr\.|Ms\.|Dr\.|Cmdr\.|Sen\.|Senator|Admiral|Ambassador|Sheikh)\s+/i, '')
  return cleaned.split(/\s+/)[0] ?? ch.name
}

export function simHudHtml(
  st: GameState,
  characters: Record<string, CharacterDef>,
  esc: (s: string) => string,
): string {
  const cal = calendarFor(st.epoch)
  const rw = runwayWeeks(st.company)
  const nb = netBurn(st.company) // positive = burning cash, negative = earning cash
  const cashFlow = -nb
  const arrears = st.company.treasury < 0
  const cashPositive = !arrears && cashFlow >= 0
  const rwDanger = arrears || rw < 10
  const stress = Math.round(st.company.stress)
  const stressHot = stress >= 70
  const rep = st.world.reputation

  const cfText =
    cashFlow > 0
      ? `+${fmtMoney(cashFlow)}<span>/wk</span>`
      : cashFlow < 0
        ? `${fmtMoney(cashFlow)}<span>/wk</span>`
        : `$0<span>/wk</span>`

  // Visual fuel gauge under BANK: full when cash-flow positive or >= 26 wks;
  // drains visually toward empty as runway shrinks, and flashes a compact red
  // countdown badge ONLY in the danger zone (< 10 wks or arrears).
  const fuelPct = arrears
    ? 0
    : cashPositive || !Number.isFinite(rw)
      ? 100
      : Math.min(100, Math.max(4, Math.round((rw / 26) * 100)))
  const fuelTone = arrears || rw < 10 ? 'hot' : cashPositive ? 'good' : rw < 18 ? 'warn' : 'ok'
  const bankBadge = arrears
    ? `<span class="rw-pill hot">ARREARS</span>`
    : Number.isFinite(rw) && rw < 10
      ? `<span class="rw-pill hot">${Math.max(1, Math.ceil(rw))}w</span>`
      : ''

  const stressCells = Array.from({ length: 10 }, (_, k) => {
    const filled = stress > k * 10
    return `<i class="${filled ? (k >= 7 ? 'on hot' : 'on') : ''}"></i>`
  }).join('')

  const sorted = st.company.capTable.slice().sort((a, b) => {
    if (a.who === 'founder') return -1
    if (b.who === 'founder') return 1
    return b.pct - a.pct
  })
  const founder = sorted.find((s) => s.who === 'founder')?.pct ?? 100

  let colorIdx = 0
  const colored = sorted
    .filter((s) => s.pct > 0)
    .map((s) => {
      const isYou = s.who === 'founder'
      const color = isYou ? '#16181d' : SLICE_COLORS[colorIdx++ % SLICE_COLORS.length]
      const fullName = isYou ? 'You' : (characters[s.who]?.name ?? s.who)
      const shortName = isYou ? 'You' : shortHolderName(characters[s.who], s.who)
      const pctStr = s.pct.toFixed(s.pct % 1 ? 1 : 0)
      return { ...s, isYou, color, fullName, shortName, pctStr }
    })

  const segments = colored
    .map(
      (s) =>
        `<i class="cap-seg${s.isYou ? ' you' : ''}" style="width:${s.pct}%;background:${s.color}" title="${esc(s.fullName)}: ${s.pctStr}%"></i>`,
    )
    .join('')

  const nonFounder = colored.filter((s) => !s.isYou)
  const legendItems = nonFounder.length
    ? nonFounder
        .slice(0, 5)
        .map(
          (s) =>
            `<span class="cap-legend-item" title="${esc(s.fullName)}: ${s.pctStr}%"><i class="cap-dot" style="background:${s.color}"></i>${esc(s.shortName)} <b>${s.pctStr}%</b></span>`,
        )
        .join('') +
      (nonFounder.length > 5 ? `<span class="cap-legend-more">+${nonFounder.length - 5} more</span>` : '')
    : `<span class="cap-legend-solo">100% founder-owned</span>`

  const weekPips = Array.from({ length: 4 }, (_, k) => `<i class="${k < cal.monthQuarter ? 'on' : ''}"></i>`).join('')

  return `
    <header class="ledger-hud" id="simStrip">
      <div class="ledger-grid cols-5">
        <div class="ledger-cell ledger-date-cell" data-stat="date" id="ledgerDateCell" title="${cal.fullDate}">
          <span class="ledger-label">DATE <span class="date-pips" id="scPips">${weekPips}</span></span>
          <b class="ledger-val ledger-date-val" id="scDate">${cal.monthYear}</b>
          <span class="cell-horizon"><i id="yearHorizon" style="width:${cal.yearPct}%"></i></span>
        </div>
        <div class="ledger-cell${rwDanger ? ' danger' : ''}" data-stat="bank" title="${arrears ? 'In arrears' : Number.isFinite(rw) ? `~${Math.max(1, Math.ceil(rw))} weeks of runway at current burn` : 'Cash-flow positive'}">
          <span class="ledger-label">BANK ${bankBadge}</span>
          <b class="ledger-val">${esc(fmtMoney(st.company.treasury))}</b>
          <span class="cell-horizon"><i class="fuel-${fuelTone}" style="width:${fuelPct}%"></i></span>
        </div>
        <div class="ledger-cell${cashFlow < 0 && rwDanger ? ' danger' : ''}" data-stat="cashflow" title="Weekly net cash flow">
          <span class="ledger-label">CASH FLOW</span>
          <b class="ledger-val${cashPositive ? ' good' : ''}">${cfText}</b>
        </div>
        <div class="ledger-cell${stressHot ? ' danger' : ''}" data-stat="stress">
          <span class="ledger-label">STRESS <i>${stress}</i></span>
          <div class="ledger-stress">${stressCells}</div>
        </div>
        <div class="ledger-cell" data-stat="cred">
          <span class="ledger-label">CRED</span>
          <b class="ledger-val${rep > 0 ? ' good' : rep < 0 ? ' bad' : ''}">${rep >= 0 ? '+' : ''}${rep}</b>
        </div>
      </div>
      <div class="ledger-sub" data-stat="stake">
        <div class="sim-cap" title="Live cap table — click ${esc(st.company.id.toUpperCase())}, INC. for full breakdown">
          <span class="sim-kicker">OWNERSHIP</span>
          <b class="sim-pct">${founder.toFixed(founder % 1 ? 1 : 0)}%</b>
          <span class="cap-bar">${segments}</span>
        </div>
        <div class="cap-legend">${legendItems}</div>
      </div>
    </header>`
}
