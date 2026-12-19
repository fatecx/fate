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
  // UTC keeps the founder's calendar identical across time zones and daylight-saving changes.
  const d = new Date(Date.UTC(2031, 2, 3 + epoch * 7))
  const monthIndex = d.getUTCMonth()
  const day = d.getUTCDate()
  const yearNum = d.getUTCFullYear()
  const daysInMonth = new Date(Date.UTC(yearNum, monthIndex + 1, 0)).getUTCDate()
  const monthQuarter = Math.min(4, Math.max(1, Math.ceil((day / daysInMonth) * 4)))
  const jan1 = Date.UTC(yearNum, 0, 1)
  const daysInYear = (Date.UTC(yearNum + 1, 0, 1) - jan1) / 86400_000
  const dayOfYear = Math.floor((d.getTime() - jan1) / 86400_000) + 1
  const yearPct = Math.min(100, Math.max(2, Math.round((dayOfYear / daysInYear) * 100)))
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

export function fmtMoney(n: number): string {
  const amount = Math.abs(n)
  const sign = n < 0 ? '−' : ''
  const value = amount >= 999_500_000 ? `${Number((amount / 1_000_000_000).toFixed(1))}B`
    : amount >= 999_500 ? `${Number((amount / 1_000_000).toFixed(amount >= 9_950_000 ? 0 : 1))}M`
    : amount >= 1_000 ? `${Math.round(amount / 1_000)}k` : String(Math.round(amount))
  return `${sign}$${value}`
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
  preview = false,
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
      ? `<span class="rw-pill hot">${rw <= 0 ? '<1w' : `${Math.ceil(rw)}w`}</span>`
      : ''

  const stressCells = Array.from({ length: 10 }, (_, k) => {
    const filled = stress > k * 10
    return `<i class="${filled ? (stressHot && k >= 6 ? 'on hot' : 'on') : ''}"></i>`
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

  const totalPct = Math.max(100, colored.reduce((sum, s) => sum + s.pct, 0))
  const segments = colored
    .map(
      (s) =>
        `<i class="cap-seg${s.isYou ? ' you' : ''}" style="width:${(s.pct / totalPct) * 100}%;background:${s.color}" title="${esc(s.fullName)}: ${s.pctStr}%"></i>`,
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
        <div class="ledger-cell${rwDanger ? ' danger' : ''}" data-stat="bank" title="${arrears ? 'In arrears' : Number.isFinite(rw) ? `~${Math.max(1, Math.ceil(rw))} weeks of runway at current burn` : cashFlow > 0 ? 'Cash-flow positive' : 'Break-even'}">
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
        <div class="sim-cap" title="${preview ? 'Ownership' : `Live cap table — click ${esc(st.company.id.toUpperCase())}, INC. for full breakdown`}">
          <span class="sim-kicker">OWNERSHIP</span>
          <b class="sim-pct">${founder.toFixed(founder % 1 ? 1 : 0)}%</b>
          <span class="cap-bar">${segments}</span>
        </div>
        <div class="cap-legend">${legendItems}</div>
      </div>
    </header>`
}
