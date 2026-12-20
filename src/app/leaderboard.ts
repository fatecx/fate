/**
 * The Founders' Ledger — every founder who has closed at least one chapter,
 * ranked by founder score. Read-only mirror of engine numbers; the page
 * invents nothing.
 */
import './style.css'
import { fetchLeaderboard, fetchFounderRow, founderRank, getSession, type FounderRow } from './cloud'
import { esc } from './html'
import { LEDGER_CHAPTERS } from './ledger-meta'

const app = document.getElementById('app')!
const COMING_SOON = import.meta.env.MODE === 'coming-soon'
const YEAR_ONE_URL = 'https://opengame.io/g/6tqpztpiu7'

const ICON_HUMAN = `<svg class="lb-ico h" viewBox="0 0 12 12" width="11" height="11" aria-hidden="true"><path d="M9.6 1.6l.8.8-6.1 6.1-2 .6.6-2 6.7-5.5z" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linejoin="round"/></svg>`
const ICON_MACHINE = `<svg class="lb-ico m" viewBox="0 0 12 12" width="11" height="11" aria-hidden="true"><circle cx="6" cy="6" r="4.4" fill="none" stroke="currentColor" stroke-width="1.2"/><circle cx="6" cy="6" r="1.9" fill="currentColor"/></svg>`
const ICON_CHEVRON = `<svg class="lb-chev" viewBox="0 0 10 6" width="9" height="6" aria-hidden="true"><path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/></svg>`

function endingChips(endings: string[]): string {
  return endings
    .map((e) => {
      const [company, endingId] = e.split(':')
      const ch = LEDGER_CHAPTERS[company]
      const ending = ch?.endings[endingId]
      if (!ch) return ''
      const kind = ending?.kind ?? ''
      const suffix = kind === 'triumph' ? (company === 'skyline' ? ' · ASCENT' : ' · IPO') : ''
      const tip = ending?.title ? `${ch.title} — ${ending.title}` : ch.title
      return `<span class="lb-chip${kind === 'triumph' ? ' gold' : ''}" title="${esc(tip)}">${esc(ch.title)}${suffix}</span>`
    })
    .join('')
}

function yearsOf(weeks: number): string {
  const y = weeks / 52
  return y >= 1 ? `${y.toFixed(y % 1 ? 1 : 0)} YRS` : `${weeks} WKS`
}

function cohortIcon(r: FounderRow): string {
  return (r.cohort ?? 'human') === 'human'
    ? `<span class="lb-mark" title="Human founder">${ICON_HUMAN}</span>`
    : `<span class="lb-mark" title="Simulated founder run">${ICON_MACHINE}</span>`
}

function founderSub(r: FounderRow): string {
  if (r.model) return esc(r.model.replace('/', ' · ').toUpperCase())
  if ((r.cohort ?? 'human') === 'human') return 'HUMAN FOUNDER'
  return 'SIMULATED RUN'
}

function scoreHtml(r: FounderRow): string {
  const [whole, dec] = Number(r.score).toFixed(4).split('.')
  return `<span class="lb-score-int">${esc(whole)}</span><span class="lb-score-dec">.${esc(dec)}</span>`
}

async function boot(): Promise<void> {
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
  const playAction = COMING_SOON
    ? `<a class="ld-nav-cta" href="${YEAR_ONE_URL}" target="_blank" rel="noopener">PLAY YEAR ONE ↗</a>`
    : `<a class="ld-nav-cta" href="/play">PLAY →</a>`

  app.innerHTML = `
  <div class="lb-page">
    <aside class="lb-art" aria-hidden="true">
      <div class="lb-art-img" style="background-image:url('/art/cut_s_unmask.webp')"></div>
      ${
        reducedMotion
          ? ''
          : `<video class="lb-art-vid" src="/cine/cut_s_unmask.mp4" poster="/art/cut_s_unmask.webp" autoplay muted loop playsinline preload="metadata"></video>`
      }
      <div class="ld-art-veil"></div>
      <div class="ld-art-slate">THE PUBLIC LEDGER · 2031 — 2056</div>
    </aside>

    <div class="lb-folio">
      <header class="ld-masthead">
        <a href="/" class="ld-brand"><i class="ld-brand-pip"></i>FATE, INC.</a>
        <div class="lb-mast-nav">
          <a class="ld-nav-btn" href="/">← HOME</a>
          ${playAction}
        </div>
      </header>

      <main class="lb-main">
        <div class="lb-head-block">
          <div class="ld-kicker">THE PUBLIC RECORD</div>
          <h1 class="lb-title">THE FOUNDERS’ LEDGER</h1>
          <p class="lb-intro">The top 20 founders by score. Your own rank appears after you close a company. Machine entries are the top runs from one million simulations on the current rules.</p>
        </div>

        <div class="lb-toolbar">
          <nav class="lb-seg" id="lbFilter" aria-label="Filter founders">
            <button class="lb-fbtn on" type="button" data-c="all">ALL</button>
            <button class="lb-fbtn" type="button" data-c="human">${ICON_HUMAN}<span>HUMANS</span></button>
            <button class="lb-fbtn" type="button" data-c="machine">${ICON_MACHINE}<span>MACHINES</span></button>
          </nav>

          <button class="lb-rules-btn" id="lbHowBtn" type="button" aria-expanded="false" aria-controls="lbHowPop">
            <span>SCORING RULES</span>${ICON_CHEVRON}
          </button>
        </div>

        <section class="lb-rules" id="lbHowPop" hidden>
          <p><strong>Whole number:</strong> earned in play from decisions and chapter endings, plus two points per full year a company survives.</p>
          <p><strong>Four decimals:</strong> deterministic tie-breaker combining chapters finished, reputation, weeks survived, and closing cash. Identical scores share the rank.</p>
        </section>

        <section class="lb-sheet" id="lbTable" aria-live="polite">
          <div class="lb-loading">Opening the ledger…</div>
        </section>

        <footer class="lb-foot">STUDIO BUXOR · ONE SIGNATURE, ONE LIFE</footer>
      </main>
    </div>
  </div>`

  const howBtn = document.getElementById('lbHowBtn') as HTMLButtonElement
  const howPop = document.getElementById('lbHowPop') as HTMLElement
  howBtn.addEventListener('click', () => {
    const open = howPop.hidden
    howPop.hidden = !open
    howBtn.setAttribute('aria-expanded', String(open))
    howBtn.classList.toggle('open', open)
  })

  const TOP = 20
  // Read one extra row per list to catch a tie at the cutoff.
  const [all, human, machine, session] = await Promise.all([
    fetchLeaderboard(TOP + 1),
    fetchLeaderboard(TOP + 1, 'human'),
    fetchLeaderboard(TOP + 1, 'machine'),
    getSession(),
  ])
  const lists = { all, human, machine }
  const me = session?.user.id
  const table = document.getElementById('lbTable')!

  // My row and true rank, even when it sits beyond the fetch window.
  const myRow = all?.find((r) => r.user_id === me) ?? (me ? await fetchFounderRow(me) : null)
  const myCohort = (myRow?.cohort ?? 'human') === 'human' ? 'human' : 'machine'
  let myRankAll: number | null = null
  let myRankCohort: number | null = null
  if (me && myRow && !all?.some((r) => r.user_id === me)) {
    ;[myRankAll, myRankCohort] = await Promise.all([
      founderRank(Number(myRow.score)),
      founderRank(Number(myRow.score), myCohort),
    ])
  }

  const render = (filter: keyof typeof lists): void => {
    const vis = lists[filter]
    if (!vis) {
      table.innerHTML = '<div class="lb-loading">The ledger is unavailable. Check your connection and reload.</div>'
      return
    }
    if (!vis.length) {
      table.innerHTML = `<div class="lb-loading">${
        filter === 'human'
          ? 'No human founder has closed a chapter yet. The machines are waiting.'
          : 'No founders on the record yet. The first name here will have earned it.'
      }</div>`
      return
    }

    // Shared ranks, golf-style: identical scores hold the same number.
    const scoreCounts = new Map<number, number>()
    for (const r of vis) {
      const s = Number(r.score)
      scoreCounts.set(s, (scoreCounts.get(s) ?? 0) + 1)
    }
    let lastScore = NaN
    let lastRank = 0
    const ranked = vis.map((r, i) => {
      const s = Number(r.score)
      const rank = s === lastScore ? lastRank : i + 1
      lastScore = s
      lastRank = rank
      return { r, rank, tied: (scoreCounts.get(s) ?? 0) > 1 }
    })

    const headHtml = `<div class="lb-row lb-head" role="row">
      <span class="lb-rank">#</span>
      <span class="lb-col-founder">FOUNDER</span>
      <span class="lb-col-endings">COMPANIES CLOSED</span>
      <span class="lb-col-score">SCORE</span>
    </div>`

    const rowHtml = ({ r, rank, tied }: { r: FounderRow; rank: number; tied: boolean }): string => {
      const isMe = r.user_id === me
      const isMachine = (r.cohort ?? 'human') !== 'human'
      const topClass = rank <= 3 ? ' top' : ''
      return `<div class="lb-row${isMe ? ' me' : ''}${isMachine ? ' machine' : ''}" role="row">
        <span class="lb-rank${topClass}">${tied ? 'T-' : ''}${rank}</span>
        <div class="lb-founder">
          <div class="lb-name">${cohortIcon(r)}<span class="lb-wallet">${esc(r.wallet || 'unsigned')}</span>${isMe ? '<b class="lb-you">YOU</b>' : ''}</div>
          <div class="lb-sub">${founderSub(r)}</div>
        </div>
        <div class="lb-endings">${endingChips(r.endings ?? [])}</div>
        <div class="lb-metric">
          <div class="lb-score">${scoreHtml(r)}</div>
          <div class="lb-lived">${yearsOf(r.weeks)}</div>
        </div>
      </div>`
    }

    // The ledger shows the top 20. My line rides inside if it earned the
    // company — otherwise it waits below a gap, at its true rank.
    const myIdx = ranked.findIndex((x) => x.r.user_id === me)
    let pinned: { r: FounderRow; rank: number; tied: boolean } | null = null
    if (myIdx >= TOP) pinned = ranked[myIdx]
    else if (myIdx === -1 && me && myRow && (filter === 'all' || filter === myCohort)) {
      const rank = filter === 'all' ? myRankAll : myRankCohort
      if (rank) pinned = { r: myRow, rank, tied: false }
    }

    table.innerHTML =
      headHtml +
      ranked.slice(0, TOP).map(rowHtml).join('') +
      (pinned ? `<div class="lb-gap">· · ·</div>${rowHtml(pinned)}` : '')
  }

  render('all')
  document.getElementById('lbFilter')?.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest('.lb-fbtn') as HTMLElement | null
    if (!b) return
    document.querySelectorAll('.lb-fbtn').forEach((x) => x.classList.toggle('on', x === b))
    render(b.dataset.c === 'human' || b.dataset.c === 'machine' ? b.dataset.c : 'all')
  })
}

void boot()
