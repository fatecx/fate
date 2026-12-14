/**
 * The landing scroll — fate.cx's front door for a founder the game has never
 * met. Mirrors FATE.app's iconic 50/50 split stage:
 *   - Left 50%: fixed full-bleed living cinemagraph & risograph print stage
 *     (zero text ever obscures the artwork), smoothly crossfading in lockstep
 *     with the right folio's exact scroll position in BOTH directions.
 *   - Right 50%: dark-ink sticky masthead + warm archival folio (#efeade)
 *     with high-contrast ink typography, spacious individual company chapters,
 *     live clickable Mrs. Delgado Scene 1 preview, 1,000,000-life odds,
 *     and direct Incorporation CTA above the fold and at the close.
 */
import { CONTENT } from '../content/world'
import { getScene, newGame, reduce } from '../engine/reduce'
import { fetchDecisionSplit } from './cloud'
import { artUrl, cineUrl, pubUrl } from './assets'
import {
  EN_LANDING,
  LANDING_BACKDROPS,
  LANDING_COPY,
  LANDING_LOCALIZATION_ENABLED,
  type LandingCopy,
  type LandingLocale,
} from '../content/landing'
import SIM_COMMUNITY from '../../sim/community.json'

const LANDING_LOCALE_KEY = 'fate:landing-locale'

function esc(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}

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

function fxChips(effects: readonly { e: string; d?: number }[], copy: LandingCopy): string {
  let money = 0
  let stress = 0
  let rep = 0
  let stake = 0
  for (const fx of effects) {
    if (fx.e === 'treasury') money += fx.d ?? 0
    else if (fx.e === 'stress') stress += fx.d ?? 0
    else if (fx.e === 'rep') rep += fx.d ?? 0
    else if (fx.e === 'stake') stake += fx.d ?? 0
  }
  const chips: string[] = []
  const chip = (good: boolean, label: string): void => {
    chips.push(`<span class="ld-fx ${good ? 'good' : 'bad'}">${label}</span>`)
  }
  if (money) chip(money > 0, `${money > 0 ? '+' : '−'}$${Math.round(Math.abs(money) / 1000)}k`)
  if (stake) chip(stake < 0, `${stake > 0 ? '−' : '+'}${Math.abs(stake)}% ${copy.ui.effects.equity}`)
  if (stress) chip(stress < 0, `${stress > 0 ? '+' : '−'} ${copy.ui.effects.stress}`)
  if (rep) chip(rep > 0, `${rep > 0 ? '+' : '−'} ${copy.ui.effects.reputation}`)
  return chips.length ? `<span class="ld-fx-row">${chips.join('')}</span>` : ''
}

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
  const scene = getScene(CONTENT, 'hyperchute', copy.cliffhanger.sceneId)
  const demo = copy.cliffhanger.demo
  return `
  <section class="ld-sec" id="ld-demo" data-ld-stop data-art="${esc(LANDING_BACKDROPS.demo)}" data-portrait="1" data-slate="MRS. DELGADO · SCENE 1">
    <div class="ld-kicker">${esc(copy.cliffhanger.kicker)}</div>
    <h2 class="ld-h2">${esc(scene.title)}</h2>
    <p class="ld-body ld-demo-intro">Try each offer to see how your cash, ownership, and reputation change. This preview leaves your biography untouched.</p>
    <div class="ld-playbox" id="ldDemo">
      <div class="ld-demo-ledger">
        <div class="ld-dl-cell"><span>DATE</span><b>MAR 2031</b></div>
        <div class="ld-dl-cell" data-ld-bank><span>BANK</span><b>$120k</b></div>
        <div class="ld-dl-cell"><span>CASH FLOW</span><b>−$${CONTENT.chapters.hyperchute.opening.burn.toLocaleString("en-US")}<i>/wk</i></b></div>
        <div class="ld-dl-cell" data-ld-stress><span>STRESS</span><b>15</b></div>
        <div class="ld-dl-cell" data-ld-cred><span>CRED</span><b>+0</b></div>
      </div>
      <div class="ld-demo-own">
        <span>OWNERSHIP</span>
        <b data-ld-own-pct>100%</b>
        <div class="ld-own-bar"><i data-ld-own-bar style="width:100%"></i></div>
        <span class="ld-own-tag" data-ld-own-tag>100% founder-owned</span>
      </div>
      <div class="ld-demo-cardbox">
        <div class="ld-demo-speaker-row">
          ${scene.speaker ? `<img class="ld-demo-face" src="${artUrl(scene.speaker)}" alt="${esc(demo.speakerName)}" loading="lazy" onerror="this.remove()">` : ''}
          <div>
            <div class="ld-demo-speaker">${esc(demo.speakerName)}</div>
            <div class="ld-demo-role">${esc(demo.speakerRole)}</div>
          </div>
        </div>
        <div class="ld-leadin">${esc(demo.leadIn)}</div>
        <p class="ld-prose">${esc(demo.prose)}</p>
        <div class="ld-demo-outcome" id="ldDemoOutcome" hidden></div>
      </div>
      <div class="ld-choices">
        ${scene.choices
          .map(
            (c, i) =>
              `<button class="ld-choice" type="button" data-demo-choice="${i}"><span class="ld-cnum">${i + 1}</span><span class="c-label">${esc(demo.choices[i] ?? c.label)}</span>${fxChips(
                (c.effects ?? []) as { e: string; d?: number }[],
                copy,
              )}</button>`,
          )
          .join('')}
      </div>
    </div>
  </section>`
}

function oddsAndFeaturesHtml(copy: LandingCopy, locale: LandingLocale): string {
  const f = (x: number): string => x.toLocaleString(locale)
  const odds = copy.ui.odds
  return `
  <section class="ld-sec" id="ld-odds" data-ld-stop data-art="${LANDING_BACKDROPS.odds}" data-slate="ALEPH · THE FIRST SIMULATIONS">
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
            <span class="ld-pillar-glyph">${ft.glyph ?? '◆'}</span>
            <span class="ld-pillar-kick">${esc(ft.kicker)}</span>
          </div>
          <h3>${esc(ft.head ?? '')}</h3>
          ${ft.paras.map((t) => `<p>${esc(t)}</p>`).join('')}
          ${
            ft.pills
              ? `<div class="ld-pills">${ft.pills.map((p) => `<span class="ld-pill ${p.k}">${esc(p.t)}</span>`).join('')}</div>`
              : ''
          }
          ${
            ft.cast
              ? `<div class="ld-castrow">${Object.entries(CONTENT.characters)
                  .map(
                    ([id, ch]) =>
                      `<span class="ld-face" title="${esc(copy.characterNames[id] ?? ch.name)}"><i>${esc((copy.characterNames[id] ?? ch.name)[0] ?? '·')}</i><img src="${artUrl(id)}" alt="" loading="lazy" onerror="this.remove()"></span>`,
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
  <section class="ld-sec" id="ld-ledger" data-ld-stop data-art="${LANDING_BACKDROPS.ledger}" data-slate="THE PUBLIC LEDGER">
    <div class="ld-kicker">${esc(copy.record.kicker)}</div>
    <h2 class="ld-h2">${esc(copy.record.head ?? '')}</h2>
    ${copy.record.paras.map((t) => `<p class="ld-body">${esc(t)}</p>`).join('')}
    <div class="ld-chips" id="ldChips"></div>
    <a class="ld-btn-ghost" href="/ledger" target="_blank" rel="noopener">${esc(copy.ui.ledgerLink)}</a>
  </section>`
}

function finaleSectionHtml(copy: LandingCopy): string {
  return `
  <section class="ld-sec ld-sec-finale" id="ld-incorporate" data-ld-stop data-art="${LANDING_BACKDROPS.finale}" data-slate="THE COVENANT · OUT NOW">
    <div class="ld-kicker">${esc(copy.finale.kicker)}</div>
    <h2 class="ld-h2">${esc(copy.finale.head ?? '')}</h2>
    ${copy.finale.paras.map((t) => `<p class="ld-body">${esc(t)}</p>`).join('')}
    <div class="ld-invoice">
      <div class="ld-inv-head">
        <b>${esc(copy.priceChip)}</b>
        <span>PERMANENT RECORD</span>
      </div>
      <div class="ld-cta-row">
        <button class="ld-btn-primary" type="button" data-enter>${esc(copy.ctaLabel)}</button>
        <a class="ld-btn-ghost" href="/ledger" target="_blank" rel="noopener">${esc(copy.ui.ledgerLink)}</a>
      </div>
      <div class="ld-inv-guar">
        <strong>${esc(copy.guaranteeLabel)}</strong>
        ${esc(copy.guarantee)}
      </div>
    </div>
    <div class="ld-covenant-strip">${copy.covenant.map((l) => `<span>${esc(l)}</span>`).join('')}</div>
    <footer class="ld-foot">${esc(copy.ui.footer)}</footer>
  </section>`
}

function readLandingLocale(): LandingLocale {
  try {
    return localStorage.getItem(LANDING_LOCALE_KEY) === 'zh-CN' ? 'zh-CN' : 'en'
  } catch {
    return 'en'
  }
}

function writeLandingLocale(locale: LandingLocale): void {
  try {
    localStorage.setItem(LANDING_LOCALE_KEY, locale)
  } catch {}
}

function setMeta(selector: string, content: string): void {
  document.querySelector<HTMLMetaElement>(selector)?.setAttribute('content', content)
}

function applyDocumentLocale(locale: LandingLocale, copy: LandingCopy): void {
  document.documentElement.lang = locale
  document.title = copy.ui.meta.title
  setMeta('meta[name="description"]', copy.ui.meta.description)
  setMeta('meta[property="og:title"]', copy.ui.meta.title)
  setMeta('meta[property="og:description"]', copy.ui.meta.ogDescription)
  setMeta('meta[name="twitter:title"]', copy.ui.meta.title)
  setMeta('meta[name="twitter:description"]', copy.ui.meta.twitterDescription)
}

export function renderLanding(root: HTMLElement, onEnter: () => void, initialScrollTop = 0): void {
  const locale: LandingLocale = LANDING_LOCALIZATION_ENABLED ? readLandingLocale() : 'en'
  const copy = LANDING_COPY[locale]
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
  applyDocumentLocale(locale, copy)

  const el = document.createElement('div')
  el.className = 'landing'
  el.lang = locale
  el.innerHTML = `
    <aside class="ld-art-col" aria-hidden="true">
      <div class="ld-bg-img a"></div>
      <div class="ld-bg-img b"></div>
      <video class="ld-bg-vid a" autoplay loop muted playsinline style="opacity:0"></video>
      <video class="ld-bg-vid b" autoplay loop muted playsinline style="opacity:0"></video>
      <div class="ld-art-veil"></div>
      <div class="ld-art-slate" id="ldArtSlate">THE FLATS · 2031</div>
      <nav class="ld-art-dots" id="ldArtDots" aria-label="Sections"></nav>
    </aside>

    <div class="ld-scroll" id="ldScroll">
      <header class="ld-masthead">
        <a href="#ld-hero" class="ld-brand"><i class="ld-brand-pip"></i>FATE, INC.</a>
        <nav class="ld-nav">
          <a href="#ld-ch-1">CHAPTERS</a>
          <a href="#ld-demo">TRY IT</a>
          <a href="#ld-odds">SIMULATIONS</a>
          ${LANDING_LOCALIZATION_ENABLED ? `<button class="ld-lang-btn" type="button" aria-label="${esc(copy.ui.toggleLabel)}" data-locale>${esc(copy.ui.toggle)}</button>` : ''}
          <button class="ld-nav-cta" type="button" data-enter>PLAY · $20 →</button>
        </nav>
        <div class="ld-progress"><i id="ldProgBar"></i></div>
      </header>

      <div class="ld-folio-inner">
        <section class="ld-sec ld-sec-hero" id="ld-hero" data-ld-stop data-art="${LANDING_BACKDROPS.hero}" data-slate="THE FLATS · 2031">
          <div class="ld-kicker">${esc(copy.hero.kicker)}</div>
          <h1 class="ld-title">${esc(copy.hero.title)}</h1>
          <p class="ld-hero-lead">${esc(copy.hero.sub)}</p>
          <div class="ld-cta-row">
            <button class="ld-btn-primary" type="button" data-enter>${esc(copy.ctaLabel)}</button>
            <a class="ld-btn-ghost" href="#ld-demo">TRY SCENE 1 ↓</a>
          </div>
          <div class="ld-facts-strip">
            <div class="ld-fact"><b>3 COMPANIES</b><span>2031 — 2056</span></div>
            <div class="ld-fact"><b>1 LIFE ONLY</b><span>CHOICES ARE FINAL</span></div>
            <div class="ld-fact"><b>${ODDS.lives ? ODDS.lives.toLocaleString(locale) : '1,000,000'}</b><span>EARLY SIMULATIONS</span></div>
          </div>
        </section>

        <section class="ld-sec" id="ld-world" data-ld-stop data-art="${LANDING_BACKDROPS.garage}" data-slate="THE GARAGE · WEEK 1">
          <div class="ld-kicker">${esc(copy.pitch[0].kicker)} · ${esc(copy.pitch[0].head ?? '2031')}</div>
          <h2 class="ld-h2">ONE HUNDRED PERCENT OF NOTHING.</h2>
          ${copy.pitch[0].paras.map((t) => `<p class="ld-body">${esc(t)}</p>`).join('')}
          ${copy.pitch[1].paras.map((t) => `<p class="ld-body ld-body-gap">${esc(t)}</p>`).join('')}
        </section>

        ${chaptersHtml(copy)}
        ${demoSectionHtml(copy)}
        ${oddsAndFeaturesHtml(copy, locale)}
        ${recordSectionHtml(copy)}
        ${finaleSectionHtml(copy)}
      </div>
    </div>`
  root.appendChild(el)

  const scroller = el.querySelector<HTMLElement>('#ldScroll')
  if (scroller && initialScrollTop > 0) scroller.scrollTop = initialScrollTop

  el.querySelectorAll<HTMLButtonElement>('[data-enter]').forEach((b) =>
    b.addEventListener('click', () => {
      window.removeEventListener('resize', onScroll)
      if (rafId) window.cancelAnimationFrame(rafId)
      applyDocumentLocale('en', EN_LANDING)
      onEnter()
    }),
  )

  // Smooth anchor scrolling inside .ld-scroll (or .landing on mobile)
  el.querySelectorAll<HTMLAnchorElement>('a[href^="#ld-"]').forEach((a) => {
    a.addEventListener('click', (ev) => {
      const target = el.querySelector<HTMLElement>(a.getAttribute('href') || '')
      if (!target) return
      ev.preventDefault()
      target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
    })
  })

  // ---- Dual-layer crossfading art + dual-layer crossfading cinemagraph videos ----
  const imgLayers = [
    el.querySelector('.ld-bg-img.a') as HTMLElement,
    el.querySelector('.ld-bg-img.b') as HTMLElement,
  ]
  const vidLayers = [
    el.querySelector('.ld-bg-vid.a') as HTMLVideoElement,
    el.querySelector('.ld-bg-vid.b') as HTMLVideoElement,
  ]
  const slateEl = el.querySelector<HTMLElement>('#ldArtSlate')
  let imgFront = 0
  let vidFront = 0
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

  function syncVideo(id: string, isPortrait: boolean): void {
    const vsrc = !reduced && !SMALL ? cineUrl(id) : null
    const curVid = vidLayers[vidFront]
    const nextIdx = 1 - vidFront
    const nextVid = vidLayers[nextIdx]

    if (!vsrc) {
      for (const v of vidLayers) {
        v.style.opacity = '0'
        v.pause()
        v.dataset.cur = ''
      }
      return
    }
    if (curVid.dataset.cur === vsrc) {
      curVid.style.opacity = '1'
      void curVid.play().catch(() => {})
      return
    }

    nextVid.dataset.cur = vsrc
    nextVid.style.opacity = '0'
    nextVid.classList.toggle('portrait', isPortrait)
    nextVid.src = vsrc
    nextVid.oncanplay = () => {
      if (nextVid.dataset.cur !== vsrc || !nextVid.isConnected) return
      nextVid.style.opacity = '1'
      curVid.style.opacity = '0'
      void nextVid.play().catch(() => {})
      const prev = curVid
      window.setTimeout(() => {
        if (prev !== vidLayers[vidFront]) prev.pause()
      }, 650)
      vidFront = nextIdx
    }
    nextVid.onerror = () => {
      nextVid.style.opacity = '0'
    }
  }

  function showArt(id: string, isPortrait: boolean, slate: string): void {
    if (slateEl && slate) slateEl.textContent = slate
    if (!id || id === shownArt) return
    shownArt = id
    warm(id)
    const next = 1 - imgFront
    imgLayers[next].style.backgroundImage = `url('${srcOf(id)}')`
    imgLayers[next].classList.toggle('portrait', isPortrait)
    imgLayers[next].style.opacity = '1'
    imgLayers[imgFront].style.opacity = '0'
    imgFront = next
    syncVideo(id, isPortrait)
  }

  // ---- Deterministic bidirectional scroll-position anchoring (ZERO jumps up or down!) ----
  const stops = [...el.querySelectorAll<HTMLElement>('[data-ld-stop]')]
  const dotsWrap = el.querySelector<HTMLElement>('#ldArtDots')
  const progBar = el.querySelector<HTMLElement>('#ldProgBar')

  // Pre-warm all section prints gently on idle
  stops.forEach((s) => warm(s.dataset.art ?? ''))

  if (dotsWrap) {
    dotsWrap.innerHTML = stops
      .map(
        (s, idx) =>
          `<button type="button" class="ld-art-dot${idx === 0 ? ' on' : ''}" data-jump="${idx}" title="${esc(s.dataset.slate ?? '')}" aria-label="${esc(s.dataset.slate ?? `Section ${idx + 1}`)}"></button>`,
      )
      .join('')
    dotsWrap.querySelectorAll<HTMLButtonElement>('[data-jump]').forEach((b) => {
      b.addEventListener('click', () => {
        const target = stops[Number(b.dataset.jump)]
        target?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
      })
    })
  }
  const dots = dotsWrap ? [...dotsWrap.querySelectorAll<HTMLElement>('.ld-art-dot')] : []

  let activeIdx = -1
  let rafId = 0

  const getScrollContainer = (): HTMLElement => {
    // Desktop: .ld-scroll scrolls independently. Mobile (<=900px): .landing scrolls.
    if (scroller && scroller.scrollHeight > scroller.clientHeight + 4) return scroller
    return el
  }

  const syncScroll = (): void => {
    rafId = 0
    if (!el.isConnected) return
    const box = getScrollContainer()
    const sTop = box.scrollTop
    const max = Math.max(1, box.scrollHeight - box.clientHeight)
    if (progBar) progBar.style.width = `${Math.min(100, Math.max(0, (sTop / max) * 100)).toFixed(2)}%`

    let nextIdx = 0
    if (sTop >= max - 16) {
      nextIdx = stops.length - 1
    } else if (sTop > 16) {
      const rect = box.getBoundingClientRect()
      const focusY = rect.top + rect.height * 0.42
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

  scroller?.addEventListener('scroll', onScroll, { passive: true })
  el.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll, { passive: true })
  syncScroll()

  // ---- Live interactive Scene 1 preview (Mrs. Delgado) ----
  const demo = el.querySelector<HTMLElement>('#ldDemo')
  if (demo) {
    const firstScene = getScene(CONTENT, 'hyperchute', copy.cliffhanger.sceneId)
    demo.querySelectorAll<HTMLButtonElement>('[data-demo-choice]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.demoChoice)
        const ch = firstScene.choices[idx]
        if (!ch) return
        const opening = newGame(CONTENT, 1)
        const { company, world } = reduce(CONTENT, opening, { t: 'choose', index: idx })
        const { treasury: bank, stress } = company
        const cred = world.reputation
        const own = company.capTable.find(x => x.who === 'founder')!.pct
        const stake = 100 - own
        const bankEl = demo.querySelector<HTMLElement>('[data-ld-bank]')
        const stressEl = demo.querySelector<HTMLElement>('[data-ld-stress]')
        const credEl = demo.querySelector<HTMLElement>('[data-ld-cred]')
        const ownPct = demo.querySelector<HTMLElement>('[data-ld-own-pct]')
        const ownBar = demo.querySelector<HTMLElement>('[data-ld-own-bar]')
        const ownTag = demo.querySelector<HTMLElement>('[data-ld-own-tag]')
        if (bankEl) {
          bankEl.querySelector('b')!.textContent = `$${Math.round(bank / 1000)}k`
          bankEl.classList.toggle('good', bank > opening.company.treasury)
        }
        if (stressEl) stressEl.querySelector('b')!.textContent = String(stress)
        if (credEl) {
          credEl.querySelector('b')!.textContent = `${cred >= 0 ? '+' : ''}${cred}`
          credEl.classList.toggle('good', cred > 0)
        }
        if (ownPct) ownPct.textContent = `${own}%`
        if (ownBar) ownBar.style.width = `${own}%`
        if (ownTag) ownTag.textContent = stake > 0 ? `You ${own}% · Delgado ${stake}%` : '100% founder-owned'
        demo.querySelectorAll<HTMLButtonElement>('[data-demo-choice]').forEach((b) => b.classList.toggle('picked', b === btn))
        const out = demo.querySelector<HTMLElement>('#ldDemoOutcome')
        if (out && ch.result) {
          out.innerHTML = `<div class="ld-out-tag">OUTCOME</div><p>${esc(ch.result)}</p>`
          out.hidden = false
        }
      })
    })
  }

  if (LANDING_LOCALIZATION_ENABLED) {
    el.querySelector<HTMLButtonElement>('[data-locale]')?.addEventListener('click', () => {
      const next: LandingLocale = locale === 'en' ? 'zh-CN' : 'en'
      const scrollTop = getScrollContainer().scrollTop
      writeLandingLocale(next)
      window.removeEventListener('resize', onScroll)
      el.remove()
      renderLanding(root, onEnter, scrollTop)
    })
  }

  // ---- Live community decision splits for THE LEDGER section ----
  void (async () => {
    const holder = el.querySelector('#ldChips')
    if (!holder) return
    const split = await fetchDecisionSplit('hyperchute')
    const sigs = CONTENT.chapters.hyperchute.signatures ?? []
    const rows: { pct: number; label: string }[] = []
    for (const sig of sigs) {
      const counts = split[sig.scene] ?? []
      const total = counts.reduce((s, c) => s + c.n, 0)
      if (total < 5) continue
      const n = counts.find((c) => c.choice === sig.choice)?.n ?? 0
      rows.push({ pct: Math.round((100 * n) / total), label: copy.signatures[sig.text] ?? sig.text })
    }
    holder.innerHTML = rows
      .slice(0, 3)
      .map((r) => `<div class="ld-chip"><b>${r.pct}%</b>${esc(copy.ui.signatureJoin)}${esc(r.label)}</div>`)
      .join('')
  })()
}
