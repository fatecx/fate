/**
 * The landing scroll — fate.cx's front door for a founder the game has never
 * met. Built like a film, paced like a pitch: key art first, the world, three
 * chapter title cards, then the play surface itself demonstrating the first
 * scene — the rail, the portrait, the typewriter, the choices — before any
 * ask. The first button on the page is the one that incorporates.
 * Copy and art live in src/content/landing.ts; this file only renders them.
 * Art never blocks: a missing print leaves a sigil field and the page reads on.
 */
import { CONTENT } from '../content/world'
import { getScene } from '../engine/reduce'
import { fetchDecisionSplit } from './cloud'
import { artUrl, cineUrl, pubUrl } from './assets'
import {
  HERO_ART,
  EN_LANDING,
  LANDING_COPY,
  LANDING_LOCALIZATION_ENABLED,
  type LandingCopy,
  type LandingLocale,
  type LandingPanel,
} from '../content/landing'

const LANDING_LOCALE_KEY = 'fate:landing-locale'

function esc(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}

/** A pinned full-screen beat: kicker, optional head, subtitle-grade prose. */
function panelHtml(p: LandingPanel, extra = ''): string {
  return `
  <section class="ld-scene" data-art="${p.art ?? ''}">
    <div class="ld-beat">
      <div class="ld-kicker">${esc(p.kicker)}</div>
      ${p.head ? `<h2 class="ld-head">${esc(p.head)}</h2>` : ''}
      ${p.paras.map((t) => `<p class="ld-sub">${esc(t)}</p>`).join('')}
      ${extra}
    </div>
  </section>`
}

/** Chapter title cards — one full screen each, like the game's own datelines. */
function chapterHtml(copy: LandingCopy): string {
  return copy.chapters.map(
    (c) => `
  <section class="ld-scene" data-art="${c.art ?? ''}">
    <div class="ld-beat">
      <div class="ld-kicker">${esc(c.kicker)}</div>
      <h2 class="ld-chapter">${esc(c.name)}</h2>
      <p class="ld-sub">${esc(c.line)}</p>
    </div>
  </section>`,
  ).join('')
}

/** The choice's declared costs, exactly as the play surface wears them. */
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
    chips.push(`<span class="fx ${good ? 'good' : 'bad'}">${label}</span>`)
  }
  if (money) chip(money > 0, `${money > 0 ? '+' : '−'} ${copy.ui.effects.cash}`)
  if (stake) chip(stake < 0, `${stake > 0 ? '−' : '+'} ${copy.ui.effects.equity}`)
  if (stress) chip(stress < 0, `${stress > 0 ? '+' : '−'} ${copy.ui.effects.stress}`)
  if (rep) chip(rep > 0, `${rep > 0 ? '+' : '−'} ${copy.ui.effects.reputation}`)
  return chips.length ? `<span class="fx-row">${chips.join('')}</span>` : ''
}

/** The live interactive preview — mirrors the real 50/50 desktop/web stage
 *  (full-bleed risograph portrait + dark-ink masthead + Company Ledger +
 *  archival letterpress card) and lets visitors click any choice to see the
 *  Ledger and Delgado's outcome react live. */
function demoHtml(copy: LandingCopy): string {
  const scene = getScene(CONTENT, 'hyperchute', copy.cliffhanger.sceneId)
  const demo = copy.cliffhanger.demo
  return `
  <section class="ld-scene ld-tall" data-art="" data-demo>
    <div class="ld-beat ld-wide">
      <div class="ld-kicker">${esc(copy.cliffhanger.kicker)}</div>
      <div class="ld-demo ld-demo-v2" id="ldDemo">
        <aside class="ld-demo-art">
          ${scene.speaker ? `<img src="${artUrl(scene.speaker)}" alt="" loading="lazy" onerror="this.remove()">` : ''}
          <div class="ld-demo-slate">THE GARAGE</div>
        </aside>
        <div class="ld-demo-folio">
          <div class="ld-demo-head">
            <span class="ld-demo-mark"><i class="ld-pip"></i>FATE, INC.</span>
            <span class="ld-demo-co">HYPERCHUTE, INC.</span>
          </div>
          <div class="ld-demo-ledger">
            <div class="ld-dl-cell"><span>DATE</span><b>MAR 2031</b></div>
            <div class="ld-dl-cell" data-ld-bank><span>BANK</span><b>$120k</b></div>
            <div class="ld-dl-cell"><span>CASH FLOW</span><b>−$4k<i>/wk</i></b></div>
            <div class="ld-dl-cell" data-ld-stress><span>STRESS</span><b>15</b></div>
            <div class="ld-dl-cell" data-ld-cred><span>CRED</span><b>+0</b></div>
          </div>
          <div class="ld-demo-own">
            <span>OWNERSHIP</span>
            <b data-ld-own-pct>100%</b>
            <div class="ld-own-bar"><i data-ld-own-bar style="width:100%"></i></div>
            <span class="ld-own-tag" data-ld-own-tag>100% founder-owned</span>
          </div>
          <div class="ld-demo-body">
            <div class="ld-demo-cardbox">
              <div class="ld-demo-speaker">${esc(demo.speakerName)} <span>${esc(demo.speakerRole)}</span></div>
              <div class="ld-leadin" data-text="${esc(demo.leadIn)}"></div>
              <p class="ld-prose" data-text="${esc(demo.prose)}"></p>
              <div class="ld-demo-outcome" id="ldDemoOutcome" hidden></div>
            </div>
            <div class="ld-choices" style="visibility:hidden">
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
        </div>
      </div>
    </div>
  </section>`
}

/** The feature band — three cards, each stamping its own game chips. */
// THE ODDS — the machines went first; these are real counts from real play.
import SIM_COMMUNITY from '../../sim/community.json'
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

function oddsHtml(copy: LandingCopy, locale: LandingLocale): string {
  if (!ODDS.lives) return ''
  const f = (x: number): string => x.toLocaleString(locale)
  const odds = copy.ui.odds
  return `
  <section class="ld-scene" data-art="">
    <div class="ld-beat ld-wide">
      <div class="ld-kicker">${esc(odds.kicker)}</div>
      <h2 class="ld-head">${esc(odds.headBefore)}${f(ODDS.lives)}${esc(odds.headAfter)}</h2>
      <div class="ld-odds">
        <div class="ld-odd"><b>${f(ODDS.bankrupt)}</b><span>${esc(odds.labels[0] ?? '')}</span></div>
        <div class="ld-odd"><b>${f(ODDS.ousted)}</b><span>${esc(odds.labels[1] ?? '')}</span></div>
        <div class="ld-odd"><b>${f(ODDS.bells)}</b><span>${esc(odds.labels[2] ?? '')}</span></div>
        <div class="ld-odd"><b>${f(ODDS.allThree)}</b><span>${esc(odds.labels[3] ?? '')}</span></div>
      </div>
      <p class="ld-sub">${esc(odds.body)}</p>
    </div>
  </section>`
}

function featuresHtml(copy: LandingCopy): string {
  return `
  <section class="ld-scene ld-tall" data-art="">
    <div class="ld-beat ld-wide">
      <div class="ld-features">
        ${copy.features.map(
          (f) => `
        <div class="ld-feature">
          <div class="ld-glyph">${f.glyph ?? ''}</div>
          <div class="ld-kicker">${esc(f.kicker)}</div>
          <h3 class="ld-feature-head">${esc(f.head ?? '')}</h3>
          ${f.paras.map((t) => `<p class="ld-feature-body">${esc(t)}</p>`).join('')}
          ${
            f.pills
              ? `<div class="ld-pills">${f.pills
                  .map((p, i) => `<span class="ld-pill ${p.k} loop" style="animation-delay:${(i * 0.9).toFixed(1)}s">${esc(p.t)}</span>`)
                  .join('')}</div>`
              : ''
          }
          ${
            f.cast
              ? `<div class="ld-castrow">${Object.entries(CONTENT.characters)
                  .map(
                    ([id, ch], i) =>
                      `<span class="ld-face" title="${esc(copy.characterNames[id] ?? ch.name)}" style="transition-delay:${(i * 0.045).toFixed(3)}s"><i>${esc((copy.characterNames[id] ?? ch.name)[0] ?? '·')}</i><img src="${artUrl(id)}" alt="" loading="lazy" onerror="this.remove()"></span>`,
                  )
                  .join('')}</div>`
              : ''
          }
          ${
            f.sig
              ? `<div class="ld-sigrow"><span class="ld-sig-label">${esc(f.sig.label)}</span><span class="ld-sig-value">${esc(f.sig.value)}</span></div>`
              : ''
          }
        </div>`,
        ).join('')}
      </div>
    </div>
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
  } catch {
    // Storage can be unavailable in a locked-down browser; the toggle still works.
  }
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
  // Keep the finished Chinese copy dormant without allowing an old saved
  // preference to leak it onto the currently English-only public landing.
  const locale: LandingLocale = LANDING_LOCALIZATION_ENABLED ? readLandingLocale() : 'en'
  const copy = LANDING_COPY[locale]
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
  applyDocumentLocale(locale, copy)

  const el = document.createElement('div')
  el.className = 'landing'
  el.lang = locale
  el.innerHTML = `
    <div class="ld-progress"><i id="ldProgBar"></i></div>
    <div class="ld-bar ld-bar-top" aria-hidden="true"></div>
    <div class="ld-bar ld-bar-bot" aria-hidden="true"></div>
    ${LANDING_LOCALIZATION_ENABLED ? `<button class="ld-lang" type="button" aria-label="${esc(copy.ui.toggleLabel)}" title="${esc(copy.ui.toggleLabel)}" data-locale>${esc(copy.ui.toggle)}</button>` : ''}
    <div class="ld-bg"><div class="ld-bg-img a"></div><div class="ld-bg-img b"></div><video class="ld-bg-vid" autoplay loop muted playsinline style="opacity:0"></video><div class="ld-veil"></div></div>
    <nav class="ld-rail" id="ldRail" aria-label="Chapters"></nav>
    <div class="ld-scroll">
      <section class="ld-scene ld-hero" data-art="${HERO_ART[0]}">
        <div class="ld-beat">
          <div class="ld-kicker">${esc(copy.hero.kicker)}</div>
          <h1 class="ld-title">${esc(copy.hero.title)}</h1>
          <p class="ld-sub ld-herosub">${esc(copy.hero.sub)}</p>
          <div class="ld-scrollcue">${esc(copy.ui.scroll)}</div>
        </div>
      </section>
      ${panelHtml(copy.pitch[0])}
      ${panelHtml(copy.pitch[1])}
      ${chapterHtml(copy)}
      ${demoHtml(copy)}
      ${featuresHtml(copy)}
      ${oddsHtml(copy, locale)}
      ${panelHtml(copy.record, `<div class="ld-chips" id="ldChips"></div><a class="ld-ledger" href="/ledger" target="_blank" rel="noopener">${esc(copy.ui.ledgerLink)}</a>`)}
      <section class="ld-scene" data-art="${copy.finale.art ?? ''}">
        <div class="ld-beat">
          <div class="ld-kicker">${esc(copy.finale.kicker)}</div>
          <h2 class="ld-head">${esc(copy.finale.head ?? '')}</h2>
          ${copy.finale.paras.map((t) => `<p class="ld-sub">${esc(t)}</p>`).join('')}
          <div class="ld-price">${esc(copy.priceChip)}</div>
          <div class="ld-guarantee"><b>${esc(copy.guaranteeLabel)}</b>${esc(copy.guarantee)}</div>
          <div><button class="cta ld-cta" data-enter>${esc(copy.ctaLabel)}</button></div>
          <div class="ld-covenant">${copy.covenant.map((l) => `<div>${esc(l)}</div>`).join('')}</div>
          <div class="ld-foot">${esc(copy.ui.footer)}</div>
        </div>
      </section>
    </div>`
  root.appendChild(el)

  const scroller = el.querySelector<HTMLElement>('.ld-scroll')
  if (scroller && initialScrollTop > 0) scroller.scrollTop = initialScrollTop
  el.querySelectorAll<HTMLButtonElement>('[data-enter]').forEach((b) =>
    b.addEventListener('click', () => {
      applyDocumentLocale('en', EN_LANDING)
      onEnter()
    }),
  )

  // ---- the art wall: two layers crossfade + living cinemagraph loops over hero stills ----
  const layers = [el.querySelector('.ld-bg-img.a') as HTMLElement, el.querySelector('.ld-bg-img.b') as HTMLElement]
  const bgVid = el.querySelector('.ld-bg-vid') as HTMLVideoElement | null
  let front = 0
  let shown = ''
  // Narrow viewports get the phone-weight prints (public/artsm, ~5× lighter);
  // a missing small print falls back to the full frame.
  const SMALL = window.matchMedia('(max-width: 700px)').matches
  const badSmall = new Set<string>()
  const srcOf = (id: string): string => (SMALL && !badSmall.has(id) ? pubUrl(`artsm/${id}.webp`) : artUrl(id))
  const warmed = new Map<string, HTMLImageElement>()
  function syncBgVideo(id: string): void {
    if (!bgVid) return
    const vsrc = !reduced && !SMALL ? cineUrl(id) : null
    if (!vsrc) {
      bgVid.style.opacity = '0'
      bgVid.pause()
      bgVid.removeAttribute('src')
      bgVid.dataset.cur = ''
      return
    }
    if (bgVid.dataset.cur === vsrc) {
      bgVid.style.opacity = '1'
      void bgVid.play().catch(() => {})
      return
    }
    bgVid.dataset.cur = vsrc
    bgVid.style.opacity = '0'
    bgVid.src = vsrc
    bgVid.oncanplay = () => {
      if (bgVid.dataset.cur !== vsrc || !bgVid.isConnected) return
      bgVid.style.opacity = '1'
      void bgVid.play().catch(() => {})
    }
    bgVid.onerror = () => {
      bgVid.style.opacity = '0'
    }
  }
  function warm(id: string): void {
    if (!id || warmed.has(id)) return
    const img = new Image()
    img.onerror = () => {
      if (SMALL && !badSmall.has(id)) {
        badSmall.add(id)
        warmed.delete(id)
        warm(id)
        if (shown === id) {
          shown = ''
          show(id)
        }
      }
    }
    img.src = srcOf(id)
    img.decode?.().catch(() => {})
    warmed.set(id, img)
  }
  function show(id: string): void {
    if (id === shown) return
    shown = id
    if (!id) {
      layers[front].style.opacity = '0'
      syncBgVideo('')
      return
    }
    warm(id)
    const next = 1 - front
    layers[next].style.backgroundImage = `url('${srcOf(id)}')`
    layers[next].style.opacity = '1'
    layers[front].style.opacity = '0'
    if (!reduced) {
      layers[next].style.animation = 'none'
      void layers[next].offsetWidth // restart the drift from frame zero
      layers[next].style.animation = ''
    }
    front = next
    syncBgVideo(id)
  }

  // ---- the living screenshot: reveal the first scene the way the stage does —
  // sentence by sentence, reading-paced, choices landing when the prose settles.
  const demo = el.querySelector<HTMLElement>('#ldDemo')
  let demoStarted = false
  let demoQueue: HTMLElement[] = []
  let demoTimer = 0
  function makeLines(node: HTMLElement): HTMLElement[] {
    const text = node.dataset.text ?? ''
    node.textContent = ''
    const out: HTMLElement[] = []
    const parts = text.match(/.*?(?:[。！？]+["'”’]?|[.!?…]+["'”’)]?(?:\s+|$))|.+$/g) ?? [text]
    for (const line of parts.length ? parts : [text]) {
      const span = document.createElement('span')
      span.className = 'fadeline'
      span.textContent = line
      node.appendChild(span)
      out.push(span)
    }
    return out
  }
  function finishDemo(): void {
    if (!demo) return
    window.clearTimeout(demoTimer)
    for (const p of demoQueue) p.classList.add('on')
    demoQueue = []
    const choices = demo.querySelector<HTMLElement>('.ld-choices')
    if (choices) choices.style.visibility = 'visible'
    demo.classList.add('played')
  }
  function startDemo(): void {
    if (demoStarted || !demo) return
    demoStarted = true
    const leadin = demo.querySelector<HTMLElement>('.ld-leadin')
    const prose = demo.querySelector<HTMLElement>('.ld-prose')
    demoQueue = [...(leadin ? makeLines(leadin) : []), ...(prose ? makeLines(prose) : [])]
    if (reduced) {
      finishDemo()
      return
    }
    demo.addEventListener('click', finishDemo, { once: true })
    const step = (): void => {
      const p = demoQueue.shift()
      if (!p) {
        finishDemo()
        return
      }
      p.classList.add('on')
      // Reading-paced: longer lines hold a beat longer — the stage's own law.
      const wait = Math.min(620, 220 + (p.textContent?.length ?? 0) * 4)
      demoTimer = window.setTimeout(step, wait)
    }
    step()
  }

  // ---- live 1-turn interactive taste on the landing demo ----
  if (demo) {
    const firstScene = getScene(CONTENT, 'hyperchute', copy.cliffhanger.sceneId)
    demo.querySelectorAll<HTMLButtonElement>('[data-demo-choice]').forEach((btn) => {
      btn.addEventListener('click', (ev) => {
        ev.stopPropagation()
        finishDemo()
        const idx = Number(btn.dataset.demoChoice)
        const ch = firstScene.choices[idx]
        if (!ch) return
        let bank = 120_000
        let stress = 15
        let cred = 0
        let stake = 0
        for (const fx of ch.effects) {
          if (fx.e === 'treasury') bank += fx.d
          else if (fx.e === 'stress') stress += fx.d
          else if (fx.e === 'rep') cred += fx.d
          else if (fx.e === 'stake') stake += fx.d
        }
        const own = 100 - stake
        const bankEl = demo.querySelector<HTMLElement>('[data-ld-bank]')
        const stressEl = demo.querySelector<HTMLElement>('[data-ld-stress]')
        const credEl = demo.querySelector<HTMLElement>('[data-ld-cred]')
        const ownPct = demo.querySelector<HTMLElement>('[data-ld-own-pct]')
        const ownBar = demo.querySelector<HTMLElement>('[data-ld-own-bar]')
        const ownTag = demo.querySelector<HTMLElement>('[data-ld-own-tag]')
        if (bankEl) {
          bankEl.querySelector('b')!.textContent = `$${Math.round(bank / 1000)}k`
          bankEl.classList.toggle('good', bank > 120_000)
        }
        if (stressEl) stressEl.querySelector('b')!.textContent = String(stress)
        if (credEl) credEl.querySelector('b')!.textContent = `${cred >= 0 ? '+' : ''}${cred}`
        if (ownPct) ownPct.textContent = `${own}%`
        if (ownBar) ownBar.style.width = `${own}%`
        if (ownTag) ownTag.textContent = stake > 0 ? `Delgado ${stake}%` : '100% founder-owned'
        demo.querySelectorAll<HTMLButtonElement>('[data-demo-choice]').forEach((b) => b.classList.toggle('picked', b === btn))
        const out = demo.querySelector<HTMLElement>('#ldDemoOutcome')
        if (out && ch.result) {
          out.innerHTML = `<div class="ld-out-tag">OUTCOME</div><p>${esc(ch.result)}</p>`
          out.hidden = false
        }
      })
    })
  }

  // ---- top scroll hairline & restrained right-edge section pips (Arc Galactic feel) ----
  const scenes = [...el.querySelectorAll<HTMLElement>('.ld-scene')]
  const progBar = el.querySelector<HTMLElement>('#ldProgBar')
  const rail = el.querySelector<HTMLElement>('#ldRail')
  if (rail) {
    rail.innerHTML = scenes
      .map((_, idx) => `<button type="button" class="ld-rail-pip${idx === 0 ? ' on' : ''}" data-jump="${idx}" aria-label="Section ${idx + 1}"></button>`)
      .join('')
    rail.querySelectorAll<HTMLButtonElement>('[data-jump]').forEach((b) => {
      b.addEventListener('click', () => {
        const target = scenes[Number(b.dataset.jump)]
        target?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' })
      })
    })
  }
  if (scroller && progBar) {
    const syncProg = (): void => {
      const max = Math.max(1, scroller.scrollHeight - scroller.clientHeight)
      progBar.style.width = `${Math.min(100, Math.max(0, (scroller.scrollTop / max) * 100)).toFixed(2)}%`
    }
    scroller.addEventListener('scroll', syncProg, { passive: true })
    syncProg()
  }

  // ---- scene activation: the most-visible scene owns the wall, always ----
  // Dominance is recomputed from live ratios on every crossing, so the wall
  // can never hold a stale print on the way up or skip one on a slow way down,
  // and the hero reel runs only while the hero itself rules the screen.
  const hero = scenes[0]
  let heroLive = true
  const ratios = new Map<Element, number>()
  const io = new IntersectionObserver(
    (entries) => {
      for (const en of entries) {
        ratios.set(en.target, en.isIntersecting ? en.intersectionRatio : 0)
        if (en.isIntersecting && en.intersectionRatio >= 0.12) (en.target as HTMLElement).classList.add('on')
      }
      let best: HTMLElement | null = null
      let bestR = 0
      for (const sc of scenes) {
        const r = ratios.get(sc) ?? 0
        if (r > bestR) {
          bestR = r
          best = sc
        }
      }
      if (!best) return
      const bestIdx = scenes.indexOf(best)
      if (rail && bestIdx >= 0) {
        rail.querySelectorAll<HTMLElement>('.ld-rail-pip').forEach((p, idx) => p.classList.toggle('on', idx === bestIdx))
      }
      if (best === hero) {
        heroLive = true
        show(HERO_ART[heroIdx])
      } else {
        heroLive = false
        show(best.dataset.art ?? '')
        if (best.dataset.demo !== undefined) startDemo()
      }
    },
    { root: el.querySelector('.ld-scroll'), threshold: [0, 0.2, 0.4, 0.6, 0.8, 1] },
  )
  scenes.forEach((s) => io.observe(s))

  // Warm each section's print well before it scrolls into frame — on cellular
  // the download must start ahead of the crossfade, not at it.
  const pre = new IntersectionObserver(
    (entries) => {
      for (const en of entries)
        if (en.isIntersecting) {
          warm((en.target as HTMLElement).dataset.art ?? '')
          pre.unobserve(en.target)
        }
    },
    { root: el.querySelector('.ld-scroll'), rootMargin: '200% 0px', threshold: 0 },
  )
  scenes.forEach((s) => pre.observe(s))

  // Hero montage: cycle the strongest prints while the title holds the screen.
  let heroIdx = 0
  show(HERO_ART[0])
  warm(HERO_ART[1])
  const cycle = window.setInterval(() => {
    if (!el.isConnected) {
      window.clearInterval(cycle)
      return
    }
    if (!heroLive || document.hidden) return
    heroIdx = (heroIdx + 1) % HERO_ART.length
    show(HERO_ART[heroIdx])
    warm(HERO_ART[(heroIdx + 1) % HERO_ART.length])
  }, 5500)

  if (LANDING_LOCALIZATION_ENABLED) {
    el.querySelector<HTMLButtonElement>('[data-locale]')?.addEventListener('click', () => {
      const next: LandingLocale = locale === 'en' ? 'zh-CN' : 'en'
      const scrollTop = scroller?.scrollTop ?? 0
      writeLandingLocale(next)
      window.clearInterval(cycle)
      window.clearTimeout(demoTimer)
      io.disconnect()
      el.remove()
      renderLanding(root, onEnter, scrollTop)
    })
  }

  // ---- live community chips: the signature decisions, real splits ----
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
