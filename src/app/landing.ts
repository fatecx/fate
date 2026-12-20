import { PASSKEY_FIRST } from '../shared/mode'
/**
 * The landing scroll — fate.cx's front door for a founder the game has never
 * met. Mirrors FATE.app's iconic 50/50 split stage:
 *   - Left 50%: fixed full-bleed living cinemagraph & risograph print stage
 *     (zero text ever obscures the artwork), smoothly crossfading in lockstep
 *     with the right folio's exact scroll position in BOTH directions.
 *   - Right 50%: dark-ink sticky masthead + warm archival folio (#efeade)
 *     with high-contrast ink typography, spacious individual company chapters,
 *     live clickable Mrs. Delgado Scene 1 preview, 1,000,000-life odds,
 *     and a Year One link or game controls at the top and bottom.
 */
import { CONTENT } from '../content/world'
import { getScene, newGame, reduce } from '../engine/reduce'
import { fetchDecisionSplit } from './cloud'
import { esc } from './html'
import { beatCardHtml, beatPipsHtml, fxChips } from './drama'
import { buildSceneBeats } from './stage'
import { simHudHtml } from './simhud'
import { artUrl, cineUrl, pubUrl } from './assets'
import { EN_LANDING, LANDING_BACKDROPS, OPEN_GAME, type LandingCopy } from '../content/landing'
import trailerUrl from '../../trailer/fate-launch-60s.mp4'
import SIM_COMMUNITY from '../../sim/community.json'

/** Rich per-chapter editorial beats so each company commands its own spacious stop and left cinemagraph. */
const CHAPTER_META: readonly {
  place: string
  slate: string
  stakes: string
  tags: readonly string[]
}[] = [
  {
    place: 'THE FLATS',
    slate: 'CHAPTER 01 · HYPERCHUTE',
    stakes:
      'Start above Mrs. Delgado’s laundromat with a hanging shuttle prototype and 100% of nothing. Outmaneuver city corridor regulators, angry couriers, and a ruthless rival while fighting to keep control of your own cap table.',
    tags: ['PERMITS OR ROGUE LAUNCH', 'BOARD CONTROL', 'GARAGE TO IPO'],
  },
  {
    place: 'LUNAR RELAY',
    slate: 'CHAPTER 02 · TELEPORT',
    stakes:
      'One brilliant physicist, a network of lunar relay satellites, and a 2.6-second signal gap you can either name honestly or hide behind magic. Meanwhile an AI fund called ALEPH is pricing every word you put on the record.',
    tags: ['THE 2.6s SIGNAL GAP', 'COFOUNDER SCHISM', 'ALEPH CAPITAL'],
  },
  {
    place: 'EQUATORIAL PLATFORM',
    slate: 'CHAPTER 03 · SKYLINE',
    stakes:
      'Anchor a thirty-six-thousand-kilometer carbon tether to an open-sea rig. Survive an eleven-ship naval blockade, face the World Orbital Seizure vote, and decide who rides humanity’s first road to space.',
    tags: ['NAVAL BLOCKADE', 'WORLD SEIZURE TREATY', 'WHO RIDES FIRST'],
  },
]

const ODDS = (() => {
  const e = (SIM_COMMUNITY as { lives: number; endings: Record<string, number>; allThreeTriumphs?: number }) ?? {
    lives: 0,
    endings: {},
  }
  const n = (k: string): number => e.endings[k] ?? 0
  return {
    lives: e.lives,
    bankrupt: n('hyperchute|bankrupt'),
    ousted: n('teleport|ousted'),
    bells: n('hyperchute|triumph_ipo'),
    allThree: e.allThreeTriumphs ?? 0,
  }
})()

function chaptersHtml(copy: LandingCopy): string {
  return copy.chapters
    .map((c, idx) => {
      const m = CHAPTER_META[idx] ?? CHAPTER_META[0]
      const art = c.art ?? LANDING_BACKDROPS.garage
      return `
      <section class="ld-sec ld-sec-chapter" id="ld-ch-${idx + 1}" data-ld-stop data-art="${esc(art)}" data-slate="${esc(m.slate)}">
        <div class="ld-chap-meta">
          <span class="ld-kicker">${esc(c.kicker)}</span>
          <span class="ld-chap-yr">${esc(m.place)}</span>
        </div>
        <h2 class="ld-chap-title">${esc(c.name)}</h2>
        <p class="ld-chap-lead">${esc(c.line)}</p>
        <p class="ld-body">${esc(m.stakes)}</p>
        <div class="ld-chap-tags">${m.tags.map((t) => `<span>${esc(t)}</span>`).join('')}</div>
      </section>`
    })
    .join('')
}

function demoSectionHtml(copy: LandingCopy): string {
  return `
  <section class="ld-sec" id="ld-demo" data-ld-stop data-art="${esc(LANDING_BACKDROPS.demo)}" data-portrait="1" data-slate="MRS. DELGADO · SCENE 1">
    <div class="ld-kicker">${esc(copy.cliffhanger.kicker)}</div>
    <div class="ld-playbox" id="ldDemo"></div>
  </section>`
}

/** A self-contained first decision. Every offer starts from the same untouched opening. */
function mountDemo(demo: HTMLElement, sceneId: string): void {
  const scene = getScene(CONTENT, 'hyperchute', sceneId)
  const opening = newGame(CONTENT, 1)
  const speaker = scene.speaker ? CONTENT.characters[scene.speaker] : null
  const beats = buildSceneBeats(scene, speaker, null)
  const last = beats.length - 1
  let index = 0
  let outcome = false

  demo.innerHTML = `
    <h2 class="ld-h2">${esc(scene.title)}</h2>
    <p class="ld-body">Try the first decision. Nothing here is saved.</p>
    <div class="ld-hud"></div>
    <div class="ld-beats" aria-live="polite" aria-atomic="true"></div>
    <div class="cs-bar">
      <button type="button" class="cs-nav-btn" aria-label="Previous beat">◂</button>
      <div class="cs-pips"></div>
      <button type="button" class="cs-next-btn"></button>
    </div>
    <button type="button" class="ld-skip">Skip to the offer ↓</button>
    <div class="cs-choices" hidden>
      <div class="cs-choice-head"><span class="cs-prompt-tag">YOUR CALL</span></div>
      <div class="cs-grid">${scene.choices.map((choice, i) => `
        <button type="button" class="cs-choice choice" data-demo-choice="${i}">
          <span class="cs-num">${i + 1}</span>
          <span class="cs-choice-body"><span class="c-label">${esc(choice.label)}</span>${fxChips(choice.effects)}</span>
        </button>`).join('')}
      </div>
    </div>`

  const hud = demo.querySelector<HTMLElement>('.ld-hud')!
  const card = demo.querySelector<HTMLElement>('.ld-beats')!
  const pips = demo.querySelector<HTMLElement>('.cs-pips')!
  const back = demo.querySelector<HTMLButtonElement>('.cs-nav-btn')!
  const next = demo.querySelector<HTMLButtonElement>('.cs-next-btn')!
  const skip = demo.querySelector<HTMLButtonElement>('.ld-skip')!
  const choices = demo.querySelector<HTMLElement>('.cs-choices')!

  function show(i: number, choiceIndex?: number): void {
    index = i
    const choice = choiceIndex === undefined ? undefined : scene.choices[choiceIndex]
    outcome = !!choice
    const state = choiceIndex === undefined ? opening : reduce(CONTENT, opening, { t: 'choose', index: choiceIndex })
    hud.innerHTML = simHudHtml(state, CONTENT.characters, esc, true)
    const beat = beats[i]
    const badge = beat.kind === 'dialogue' && speaker
      ? `<div class="cs-speaker-row">
          <span class="cast-face cs-speaker-face"><i>${esc(speaker.name[0])}</i><img src="${artUrl(speaker.id)}" alt="" onerror="this.remove()"></span>
          <div class="cs-speaker-meta"><span class="cs-speaker-name">${esc(speaker.name)}</span>
          <span class="cs-speaker-role">${esc(speaker.role)}</span></div>
        </div>`
      : ''
    card.innerHTML = choice?.result
      ? beatCardHtml({ ...beat, kind: 'outcome', text: choice.result }, '<div class="cs-beat-tag outcome-tag">OUTCOME</div>')
      : beatCardHtml(beat, badge)
    pips.innerHTML = beatPipsHtml(beats, i)
    back.disabled = i === 0
    next.textContent = choice ? 'TRY AGAIN' : i === last ? 'REPLAY' : 'NEXT ▸'
    skip.hidden = i === last
    choices.hidden = i !== last || !!choice
    if (choice) {
      hud.scrollIntoView({ block: 'start' })
      next.focus({ preventScroll: true })
    }
  }

  back.onclick = () => show(outcome ? last : index - 1)
  next.onclick = () => {
    if (outcome) show(last)
    else show(index < last ? index + 1 : 0)
  }
  skip.onclick = () => {
    show(last)
    choices.querySelector('button')?.focus({ preventScroll: true })
    card.scrollIntoView({ block: 'start' })
  }
  card.onclick = () => { if (index < last) show(index + 1) }
  demo.onkeydown = (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.repeat) return
    if (event.key === 'ArrowLeft') back.click()
    if (event.key === 'ArrowRight' && index < last) next.click()
    if (!choices.hidden && /^[1-9]$/.test(event.key)) {
      choices.querySelectorAll('button')[Number(event.key) - 1]?.click()
    }
  }
  pips.onclick = (event) => {
    const pip = (event.target as HTMLElement).closest<HTMLElement>('[data-beat]')
    if (!pip) return
    show(Number(pip.dataset.beat))
    pips.querySelector<HTMLButtonElement>('.on')?.focus({ preventScroll: true })
  }
  choices.onclick = (event) => {
    const button = (event.target as HTMLElement).closest<HTMLElement>('[data-demo-choice]')
    if (button) show(last, Number(button.dataset.demoChoice))
  }
  show(0)
}

function oddsAndFeaturesHtml(copy: LandingCopy): string {
  const f = (x: number): string => x.toLocaleString('en-US')
  const odds = copy.ui.odds
  return `
  <section class="ld-sec" id="ld-odds" data-ld-stop data-art="${esc(LANDING_BACKDROPS.odds)}" data-slate="THE MACHINE RECORD">
    <div class="ld-kicker">${esc(odds.kicker)}</div>
    <h2 class="ld-h2">${esc(odds.headBefore)}${f(ODDS.lives)}${esc(odds.headAfter)}</h2>
    <p class="ld-body">${esc(odds.body)}</p>
    ${
      ODDS.lives
        ? `<div class="ld-odds-grid">
            <div class="ld-odd-card"><b>${f(ODDS.bankrupt)}</b><span>${esc(odds.labels[0] ?? '')}</span></div>
            <div class="ld-odd-card"><b>${f(ODDS.ousted)}</b><span>${esc(odds.labels[1] ?? '')}</span></div>
            <div class="ld-odd-card"><b>${f(ODDS.bells)}</b><span>${esc(odds.labels[2] ?? '')}</span></div>
            <div class="ld-odd-card ld-odd-zero"><b>${f(ODDS.allThree)}</b><span>${esc(odds.labels[3] ?? '')}</span></div>
          </div>`
        : ''
    }
    <div class="ld-pillars">
      ${copy.features
        .map(
          (ft) => `
        <article class="ld-pillar">
          <div class="ld-pillar-top">
            <span class="ld-pillar-glyph">${esc(ft.glyph ?? '◆')}</span>
            <span class="ld-pillar-kick">${esc(ft.kicker)}</span>
          </div>
          <h3>${esc(ft.head ?? '')}</h3>
          ${ft.paras.map((t) => `<p>${esc(t)}</p>`).join('')}
          ${
            ft.pills
              ? `<div class="ld-pills">${ft.pills.map((p) => `<span class="ld-pill ${esc(p.k)}">${esc(p.t)}</span>`).join('')}</div>`
              : ''
          }
          ${
            ft.cast
              ? `<div class="ld-castrow">${Object.entries(CONTENT.characters)
                  .map(
                    ([id, ch]) =>
                      `<span class="ld-face" title="${esc(ch.name)}"><i>${esc(ch.name[0] ?? '·')}</i><img src="${artUrl(id)}" alt="" loading="lazy" onerror="this.remove()"></span>`,
                  )
                  .join('')}</div>`
              : ''
          }
          ${
            ft.sig
              ? `<div class="ld-sigrow"><span>${esc(ft.sig.label)}</span><b>${esc(ft.sig.value)}</b></div>`
              : ''
          }
        </article>`,
        )
        .join('')}
    </div>
  </section>`
}

function recordSectionHtml(copy: LandingCopy): string {
  return `
  <section class="ld-sec" id="ld-ledger" data-ld-stop data-art="${esc(LANDING_BACKDROPS.ledger)}" data-slate="THE PUBLIC LEDGER">
    <div class="ld-kicker">${esc(copy.record.kicker)}</div>
    <h2 class="ld-h2">${esc(copy.record.head ?? '')}</h2>
    ${copy.record.paras.map((t) => `<p class="ld-body">${esc(t)}</p>`).join('')}
    <div class="ld-chips" id="ldChips"></div>
    <a class="ld-btn-ghost" href="/ledger" target="_blank" rel="noopener">${esc(copy.ui.ledgerLink)}</a>
  </section>`
}

const watchTrailer = '<button type="button" class="ld-btn-ghost" data-trailer aria-haspopup="dialog"><span aria-hidden="true">▷</span> Watch Trailer</button>'

function yearOneLink(hero = false): string {
  return `<div class="ld-cta-row ld-year-one">
    <a class="ld-btn-primary" href="${OPEN_GAME.url}" target="_blank" rel="noopener" aria-label="${esc(OPEN_GAME.cta)}">${hero ? 'Play Year One ↗' : esc(OPEN_GAME.cta)}</a>
    ${hero ? watchTrailer : ''}
    <span>${esc(OPEN_GAME.note)}</span>
  </div>`
}

function finaleSectionHtml(copy: LandingCopy, cta?: string): string {
  const footer = `<div class="ld-covenant-strip">${copy.covenant.map((l) => `<span>${esc(l)}</span>`).join('')}</div>
    <footer class="ld-foot">${esc(copy.ui.footer)}</footer>`
  if (!cta) return `
  <section class="ld-sec ld-sec-finale" id="ld-incorporate" data-ld-stop data-art="${esc(LANDING_BACKDROPS.finale)}" data-slate="FATE, INC. · COMING SOON">
    <div class="ld-kicker">THE STANDALONE EDITION</div>
    <h2 class="ld-h2">YEAR ONE</h2>
    <p class="ld-body">${esc(OPEN_GAME.description)}</p>
    ${yearOneLink()}
    <p class="ld-body">${esc(OPEN_GAME.saves)}</p>
    ${footer}
  </section>`
  return `
  <section class="ld-sec ld-sec-finale" id="ld-incorporate" data-ld-stop data-art="${esc(LANDING_BACKDROPS.finale)}" data-slate="THE COVENANT · OUT NOW">
    <div class="ld-kicker">${esc(copy.finale.kicker)}</div>
    <h2 class="ld-h2">${esc(copy.finale.head ?? '')}</h2>
    ${copy.finale.paras.map((t) => `<p class="ld-body">${esc(t)}</p>`).join('')}
    <div class="ld-invoice">
      <div class="ld-inv-head">
        <b>${esc(copy.priceChip)}</b>
        <span>PERMANENT RECORD</span>
      </div>
      <div class="ld-cta-row">
        <button class="ld-btn-primary" type="button" data-enter>${esc(cta)}</button>
        <a class="ld-btn-ghost" href="/ledger" target="_blank" rel="noopener">${esc(copy.ui.ledgerLink)}</a>
      </div>
      <div class="ld-inv-guar">
        <strong>${esc(copy.guaranteeLabel)}</strong>
        ${esc(copy.guarantee)}
      </div>
    </div>
    ${footer}
  </section>`
}

export interface LandingOptions {
  onStartFree: () => void
  onSignIn: () => void
  hasProgress?: boolean
  signedLabel?: string
}

export function renderLanding(root: HTMLElement, game?: LandingOptions): void {
  const { hasProgress, signedLabel } = game ?? {}
  const copy = EN_LANDING
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
  const navCta = hasProgress ? 'CONTINUE →' : 'YEAR 1 FREE →'
  const heroCta = hasProgress ? 'Continue life →' : copy.ctaLabel
  const navAuth = signedLabel ? esc(signedLabel) : 'CONNECT'
  const heroAuth = signedLabel ? `SIGNED · ${esc(signedLabel)}` : PASSKEY_FIRST ? 'SIGN IN' : 'CONNECT WALLET'

  const el = document.createElement('div')
  el.className = 'landing'
  el.lang = 'en'
  el.innerHTML = `
    <aside class="ld-art-col">
      <div class="ld-bg-img a" aria-hidden="true"></div>
      <div class="ld-bg-img b" aria-hidden="true"></div>
      <div class="ld-art-veil" aria-hidden="true"></div>
      <div class="ld-art-slate" id="ldArtSlate" aria-hidden="true">THE FLATS · 2031</div>
      <nav class="ld-art-dots" id="ldArtDots" aria-label="Sections"></nav>
    </aside>

    <div class="ld-scroll" id="ldScroll">
      <header class="ld-masthead">
        <a href="#ld-hero" class="ld-brand"><i class="ld-brand-pip"></i>FATE, INC.</a>
        ${game ? `<nav class="ld-nav">
          <button class="ld-nav-btn" type="button" data-signin>${navAuth}</button>
          <button class="ld-nav-cta" type="button" data-enter>${navCta}</button>
        </nav>` : `<span class="ld-release">${esc(OPEN_GAME.status)}</span>`}
        <div class="ld-progress"><i id="ldProgBar"></i></div>
      </header>

      <div class="ld-folio-inner">
        <section class="ld-sec ld-sec-hero" id="ld-hero" data-ld-stop data-art="${esc(LANDING_BACKDROPS.hero)}" data-slate="THE FLATS · 2031">
          <div class="ld-kicker">${esc(copy.hero.kicker)}</div>
          <h1 class="ld-title">${esc(copy.hero.title)}</h1>
          <p class="ld-hero-lead">${esc(copy.hero.sub)}</p>
          ${game ? `<div class="ld-cta-row">
            <button class="ld-btn-primary" type="button" data-enter>${esc(heroCta)}</button>
            ${watchTrailer}
            <button class="ld-btn-ghost" type="button" data-signin>${heroAuth}</button>
          </div>` : yearOneLink(true)}
          <div class="ld-facts-strip">
            <div class="ld-fact"><b>3 COMPANIES</b><span>2031 — 2056</span></div>
            <div class="ld-fact"><b>1 LIFE ONLY</b><span>CHOICES ARE FINAL</span></div>
            <div class="ld-fact"><b>${ODDS.lives ? ODDS.lives.toLocaleString('en-US') : '1,000,000'}</b><span>SIMULATED LIVES</span></div>
          </div>
        </section>

        <section class="ld-sec" id="ld-world" data-ld-stop data-art="${esc(LANDING_BACKDROPS.garage)}" data-slate="THE GARAGE · WEEK 1">
          <div class="ld-kicker">${esc(copy.pitch[0].kicker)} · ${esc(copy.pitch[0].head ?? '2031')}</div>
          <h2 class="ld-h2">ONE HUNDRED PERCENT OF NOTHING.</h2>
          ${copy.pitch[0].paras.map((t) => `<p class="ld-body">${esc(t)}</p>`).join('')}
          ${copy.pitch[1].paras.map((t) => `<p class="ld-body ld-body-gap">${esc(t)}</p>`).join('')}
        </section>

        ${chaptersHtml(copy)}
        ${demoSectionHtml(copy)}
        ${oddsAndFeaturesHtml(copy)}
        ${recordSectionHtml(copy)}
        ${finaleSectionHtml(copy, game ? heroCta : undefined)}
      </div>
    </div>
    <dialog class="ld-trailer" aria-label="FATE, INC. trailer">
      <header><span>FATE, INC. · TRAILER</span><button type="button" aria-label="Close trailer">✕</button></header>
      <video controls playsinline preload="none" aria-label="FATE, INC. full game trailer"></video>
    </dialog>`
  root.appendChild(el)

  const trailer = el.querySelector<HTMLDialogElement>('.ld-trailer')!
  const video = trailer.querySelector('video')!
  el.querySelector<HTMLButtonElement>('[data-trailer]')!.onclick = () => {
    trailer.showModal()
    video.src = trailerUrl
    // Native controls remain available if the browser requires a second tap.
    void video.play().catch(() => {})
  }
  trailer.querySelector('button')!.onclick = () => trailer.close()
  trailer.onclick = (event) => { if (event.target === trailer) trailer.close() }
  trailer.onclose = () => {
    video.pause()
    video.removeAttribute('src')
    video.load()
  }

  const scroller = el.querySelector<HTMLElement>('#ldScroll')!
  const mobile = matchMedia('(max-width: 900px)')
  const scrollBox = () => mobile.matches ? el : scroller

  const leave = (cb: () => void): void => {
    layout.disconnect()
    window.removeEventListener('resize', onScroll)
    if (rafId) window.cancelAnimationFrame(rafId)
    cb()
  }
  if (game) {
    el.querySelectorAll('[data-enter]').forEach(b => b.addEventListener('click', () => leave(game.onStartFree)))
    el.querySelectorAll('[data-signin]').forEach(b => b.addEventListener('click', () => leave(game.onSignIn)))
  }

  // Smooth anchor scrolling inside .ld-scroll (or .landing on mobile)
  el.querySelectorAll<HTMLAnchorElement>('a[href^="#ld-"]').forEach((a) => {
    a.addEventListener('click', (ev) => {
      const target = el.querySelector<HTMLElement>(a.getAttribute('href') || '')
      if (!target) return
      ev.preventDefault()
      target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
    })
  })

  // Crossfade complete scenes so a late video can never cover a different print.
  const imgLayers = [...el.querySelectorAll<HTMLElement>('.ld-bg-img')]
  const slateEl = el.querySelector<HTMLElement>('#ldArtSlate')
  let imgFront = 0
  let shownArt = ''

  const SMALL = window.matchMedia('(max-width: 700px)').matches
  const badSmall = new Set<string>()
  const srcOf = (id: string): string => (SMALL && !badSmall.has(id) ? pubUrl(`artsm/${id}.webp`) : artUrl(id))
  const warmed = new Map<string, HTMLImageElement>()

  function warm(id: string): void {
    if (!id || warmed.has(id)) return
    const img = new Image()
    img.onerror = () => {
      if (SMALL && !badSmall.has(id)) {
        badSmall.add(id)
        if (shownArt === id) imgLayers[imgFront].style.backgroundImage = `url('${artUrl(id)}')`
        warmed.delete(id)
        warm(id)
      }
    }
    img.src = srcOf(id)
    img.decode?.().catch(() => {})
    warmed.set(id, img)
  }

  function showArt(id: string, isPortrait: boolean, slate: string): void {
    if (slateEl && slate) slateEl.textContent = slate
    if (!id || id === shownArt) return
    shownArt = id
    warm(id)
    const previous = imgLayers[imgFront]
    previous.querySelector('video')?.pause()
    imgFront = 1 - imgFront
    const layer = imgLayers[imgFront]
    layer.replaceChildren()
    layer.style.backgroundImage = `url('${srcOf(id)}')`
    layer.classList.toggle('portrait', isPortrait)
    layer.style.opacity = '1'
    previous.style.opacity = '0'

    const src = !reduced && !SMALL ? cineUrl(id) : null
    if (!src) return
    const video = document.createElement('video')
    video.className = 'ld-bg-vid'
    video.muted = true
    video.loop = true
    video.playsInline = true
    video.src = src
    layer.append(video)
    // Keep the print visible while buffering or when autoplay is unavailable.
    void video.play().then(() => { video.style.opacity = '1' }).catch(() => {})
  }

  const stops = [...el.querySelectorAll<HTMLElement>('[data-ld-stop]')]
  const dotsWrap = el.querySelector<HTMLElement>('#ldArtDots')
  const progBar = el.querySelector<HTMLElement>('#ldProgBar')

  // Pre-warm remaining section prints when the browser is idle.
  const idle = (window as unknown as { requestIdleCallback?: (fn: () => void) => void }).requestIdleCallback
  const warmAll = (): void => {
    if (!el.isConnected) return
    stops.forEach((s) => warm(s.dataset.art ?? ''))
  }
  if (idle) idle(warmAll)
  else window.setTimeout(warmAll, 1200)

  if (dotsWrap) {
    dotsWrap.innerHTML = stops
      .map(
        (s, idx) =>
          `<button type="button" class="ld-art-dot${idx === 0 ? ' on' : ''}" data-jump="${idx}" title="${esc(s.dataset.slate ?? '')}" aria-label="${esc(s.dataset.slate ?? `Section ${idx + 1}`)}"></button>`,
      )
      .join('')
    dotsWrap.querySelectorAll<HTMLButtonElement>('[data-jump]').forEach((b) => {
      b.addEventListener('click', () => {
        const index = Number(b.dataset.jump)
        const target = stops[index]
        if (!target) return
        // A short section aligned at the top can put the next section under the artwork trigger.
        const visibleHeight = scrollBox().getBoundingClientRect().bottom - masthead.getBoundingClientRect().bottom
        const center = index > 0 && index < stops.length - 1 && target.offsetHeight < visibleHeight
        target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: center ? 'center' : 'start' })
      })
    })
  }
  const dots = dotsWrap ? [...dotsWrap.querySelectorAll<HTMLElement>('.ld-art-dot')] : []

  let activeIdx = -1
  let rafId = 0

  const masthead = el.querySelector<HTMLElement>('.ld-masthead')!
  const syncScroll = (): void => {
    rafId = 0
    if (!el.isConnected) return
    const box = scrollBox()
    const sTop = box.scrollTop
    const max = Math.max(1, box.scrollHeight - box.clientHeight)
    if (progBar) progBar.style.width = `${Math.min(100, Math.max(0, (sTop / max) * 100)).toFixed(2)}%`

    let nextIdx = 0
    if (sTop >= max - 1) {
      nextIdx = stops.length - 1
    } else if (sTop > 1) {
      const rect = box.getBoundingClientRect()
      // On phones the sticky artwork and header cover the top of the viewport.
      const top = masthead.getBoundingClientRect().bottom
      const focusY = top + (rect.bottom - top) * 0.42
      for (let i = 0; i < stops.length; i++) {
        if (stops[i].getBoundingClientRect().top <= focusY) nextIdx = i
        else break
      }
    }

    if (nextIdx !== activeIdx) {
      activeIdx = nextIdx
      const st = stops[activeIdx]
      if (st) {
        showArt(st.dataset.art ?? '', st.dataset.portrait === '1', st.dataset.slate ?? '')
        dots.forEach((d, i) => d.classList.toggle('on', i === activeIdx))
        stops.forEach((s, i) => s.classList.toggle('on', i === activeIdx))
      }
    }
  }

  const onScroll = (): void => {
    if (!rafId) rafId = window.requestAnimationFrame(syncScroll)
  }

  // Fonts, ledger data and demo results can move boundaries without scrolling.
  const layout = new ResizeObserver(onScroll)
  for (const node of [masthead, ...stops]) layout.observe(node)
  scroller.addEventListener('scroll', onScroll, { passive: true })
  el.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll, { passive: true })
  syncScroll()

  // ---- Live interactive Scene 1 preview (Mrs. Delgado) ----
  mountDemo(el.querySelector<HTMLElement>('#ldDemo')!, copy.cliffhanger.sceneId)

  // ---- Live community decision splits for THE LEDGER section ----
  void (async () => {
    const holder = el.querySelector('#ldChips')
    if (!holder) return
    const split = await fetchDecisionSplit('hyperchute')
    if (!el.isConnected) return
    const sigs = CONTENT.chapters.hyperchute.signatures ?? []
    const rows: { pct: number; label: string }[] = []
    for (const sig of sigs) {
      const counts = split[sig.scene] ?? []
      const total = counts.reduce((s, c) => s + c.n, 0)
      if (total < 5) continue
      const n = counts.find((c) => c.choice === sig.choice)?.n ?? 0
      rows.push({ pct: Math.round((100 * n) / total), label: sig.text })
    }
    holder.innerHTML = rows
      .slice(0, 3)
      .map((r) => `<div class="ld-chip"><b>${r.pct}%</b>${esc(copy.ui.signatureJoin)}${esc(r.label)}</div>`)
      .join('')
  })()
}
