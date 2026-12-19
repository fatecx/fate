// Optional offline Chromium checks. See docs/ui-audit.md for setup.
import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { readFileSync } from 'node:fs'
import { build } from 'esbuild'

const { chromium } = createRequire(import.meta.url)('playwright-core')
const game = await build({
  // Only the offline check bundle can reopen a fixture in the current tab.
  // Keep real navigation and reloads for the complete life and negotiation tests.
  plugins: [{
    name: 'local-resume',
    setup(builder) {
      builder.onLoad({ filter: /src\/app\/main\.ts$/ }, ({ path }) => ({
        contents: readFileSync(path, 'utf8') + '\nwindow.reopen = enterPlay',
        loader: 'ts',
      }))
    },
  }],
  external: ['@base-org/account'],
  minify: true,
  stdin: {
    resolveDir: process.cwd(),
    contents: `
      import './src/app/main'
      import { CONTENT } from './src/content/world'
      import { resolveScene } from './src/engine/live'
      import { newGame, reduce, getScene, visiblePrompts, negotiationStep } from './src/engine/reduce'
      import { playAudit } from './scripts/sim/playAudit'
      import audit from './sim/audit.json'
      window.room = st => resolveScene(getScene(CONTENT, st.company.id, st.company.queue[0]), st)
      window.pathFixtures = () => {
        const cases = new Map()
        const seeds = new Set(Object.values(audit.witnesses).flatMap(Object.values))
        for (const seed of seeds) playAudit(seed, () => {}, false, (st, index) => {
          const chapter = st.company.id
          let scene = getScene(CONTENT, chapter, st.company.queue[0])
          const reply = !!visiblePrompts(CONTENT, st).length
          const step = negotiationStep(st, scene)
          const key = (reply ? [scene.id,step,index] : [scene.id,index]).join('/')
          if (cases.has(key)) return
          const action = reply ? {t:'confront',step,prompt:index} : {t:'choose',index}
          let next = reduce(CONTENT, st, action)
          // Consecutive film panels share one screen sequence and one save.
          while (scene.kind === 'cutscene' && next.phase === 'playing' &&
                 next.company.queue[0] === scene.choices[0].goto) {
            scene = getScene(CONTENT, chapter, next.company.queue[0])
            if (scene.kind !== 'cutscene') break
            next = reduce(CONTENT, next, {t:'choose', index:0})
          }
          const order = reply ? scene.confrontation[step].displayOrder.filter(i => visiblePrompts(CONTENT, st).includes(i)) : null
          cases.set(key, {key,st,index,reply,next,order})
          if (next.phase === 'epilogue') {
            const ending = CONTENT.chapters[chapter].endings.find(e => e.id === next.company.endingId)
            const id = chapter + '/' + ending.id
            cases.set(id, {key:id,st:next,ending:ending.title})
          }
        })
        const count = ['choices','prompts','endings'].reduce((n,k) => n + audit.summary[k].total,0)
        if (cases.size !== count) throw new Error('Missing saved browser cases')
        return JSON.stringify([...cases.values()])
      }
      window.fixtures = () => {
        let state = newGame(CONTENT, 492)
        const cases = []
        for (const ch of Object.values(CONTENT.chapters)) {
          for (const scene of ch.scenes.filter(s => s.confrontation?.length)) {
            cases.push({ ...state, company: { ...state.company, queue: [scene.id] } })
          }
          if (ch.id === 'skyline') {
            for (const win of [false, true]) {
              const vote = structuredClone(state)
              vote.company.queue = ['s_vote_count']
              vote.company.flags = { marcus_alliance: win, chen_respected: win }
              vote.world.rels.okonkwo = { met: true, affinity: 0, respect: 2, standing: 'neutral' }
              cases.push(vote)
            }
          }
          state = reduce(CONTENT, state, { t: 'surrender' })
          for (const queue of [[], [ch.scenes.find(s => s.kind === 'cutscene').id]]) {
            cases.push({ ...state, company: { ...state.company, queue } })
          }
          state = reduce(CONTENT, state, { t: 'foundNext' })
        }
        return cases
      }`,
  },
  define: { 'import.meta.env': JSON.stringify({ BASE_URL: '/', DEV: false, VITE_ITCH: '1', VITE_DEV_TOOLS: '1' }) },
  bundle: true, write: false, outfile: 'game.js',
})
const save = (page) => page.evaluate(() => JSON.parse(localStorage.getItem('fate-save-u-itch')))
async function resume(page, blob) {
  if (blob) await page.evaluate((s) => localStorage.setItem('fate-save-u-itch', JSON.stringify(s)), blob)
  await page.reload()
  await page.locator('#wlContinue').click()
}

// Click through the actual readers, including seal confirmation for keyboard-free activation.
async function step(page) {
  const action = await page.evaluate(() => {
    const face = document.querySelector('#csBeatWrap .cs-speaker-face')
    if (face && !face.closest('.cs-kind-dialogue')?.querySelector('.cs-quote')) throw new Error('Portrait on narration')
    for (const action of document.querySelectorAll('#csNext, #csContinue, #csConfrontNext, #csEnterConfront')) {
      if (!action.matches('#csControls .cs-bar .cs-next-btn')) throw new Error('Misplaced ' + action.id)
    }
    const button = document.querySelector('#scrSkip, #record, #next') ??
      document.querySelector('#csNext, #csContinue, #csEnterConfront, #csConfrontNext, .cs-confront-btn') ??
      document.querySelector('.cs-choices:not([hidden]) .choice:not(.locked), .choices:not(.past) .choice:not(.locked):not(.picked)')
    if (document.querySelector('a[href="/ledger"]')) throw new Error('Online ledger in local game')
    if (document.querySelector('.crashcard') || !button?.getClientRects().length) {
      throw new Error(document.body.innerText.slice(-650))
    }
    button.click()
    document.querySelector('.ritual-veil [data-yes]')?.click()
    return button.matches('.cs-confront-btn')
  })
  if (action) {
    const before = await save(page)
    assert.ok(before.st.company.negotiation.prompts.length)
    const reply = await page.locator('#csBeatWrap').innerText()
    await resume(page)
    assert.equal(await page.locator('#csBeatWrap').innerText(), reply)
    assert.deepEqual(await save(page), before)
  }
}

async function check(browser, mode, viewport) {
  const page = await browser.newPage({ viewport, reducedMotion: 'reduce' })
  page.setDefaultTimeout(15000)
  page.on('pageerror', (error) => { throw error })
  await page.route('**/*', (route) => {
    const { pathname } = new URL(route.request().url())
    if (pathname === '/') return route.fulfill({
      contentType: 'text/html',
      body: '<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="/game.css"><div id="app"></div><script src="/game.js"></script>',
    })
    const file = game.outputFiles.find((f) => f.path.endsWith(pathname))
    if (file) return route.fulfill({ body: file.text, contentType: pathname.endsWith('css') ? 'text/css' : 'text/javascript' })
    return route.abort() // Block all media. Missing audio must never stall input.
  })
  await page.goto('https://fate.test/', { timeout: 30000 })
  await page.locator('#wlBegin').click()
  for (let i = 0; i < 2000 && !(await page.locator('body').innerText()).includes('THE BIOGRAPHY IS COMPLETE'); i++) {
    await step(page)
  }
  const end = await save(page)
  assert.equal(end.st.phase, 'complete', end.st.company.queue[0] || 'Did not finish')
  assert.equal(end.st.ledger.completed.length, 3)
  const record = await page.locator('body').innerText()
  await resume(page)
  assert.equal(await page.locator('body').innerText(), record)

  const fixtures = await page.evaluate(() => window.fixtures())
  for (const st of fixtures) {
    await resume(page, { st, transcript: [] })
    if (st.phase === 'epilogue') {
      assert.equal(await page.locator('#record').count(), 1)
      continue
    }
    if (st.company.queue[0] === 's_vote_count') {
      for (let i = 0; i < 30 && await page.locator('#csNext').count(); i++) await step(page)
      const tally = page.locator('.choice:not(.past)')
      assert.equal(await tally.count(), 1)
      assert.equal(await tally.getAttribute('data-i'), st.company.flags.marcus_alliance ? '0' : '1')
      await page.keyboard.press('Space')
      const voted = await save(page)
      assert.equal(voted.st.company.queue[0], st.company.flags.marcus_alliance ? 's_first_ride' : 's_seizure_terms')
      continue
    }
    await page.locator('#coToggle').click()
    assert.equal(await page.locator('#actDevSkip, #actDevRestart, #actStageMode').count(), 0)
    await page.keyboard.press('Escape')
    const opening = await page.evaluate(st => window.room(st).leadIn, st)
    const seen = { intro: [], close: [] }
    let answered = 0
    for (let i = 0; i < 50; i++) {
      const card = await page.evaluate(() => ({
        text: document.querySelector('#csBeatWrap .cs-text')?.textContent,
        first: document.querySelector('.cs-confront-btn[data-key="1"]')?.dataset.ci,
        reply: !!document.getElementById('csConfrontNext'),
        decision: !!document.querySelector('#csChoices .choice'),
      }))
      if (card.first !== undefined) {
        await page.keyboard.press('1')
        const committed = await save(page)
        assert.equal(committed.st.company.negotiation.prompts[answered++], Number(card.first))
        const line = await page.locator('#csDeck').innerText()
        await resume(page)
        assert.equal(await page.locator('#csDeck').innerText(), line)
        assert.deepEqual(await save(page), committed)
        continue
      }
      if (!card.reply) seen[answered ? 'close' : 'intro'].push(card.text)
      if (card.decision) break
      await step(page)
    }
    const before = await save(page)
    const closing = await page.evaluate(st => window.room(st).prose, before.st)
    assert.equal(seen.intro.join(' '), opening)
    assert.equal(seen.close.join(' '), closing)
    assert.equal(before.transcript[0].prose, opening)
    assert(!before.transcript.some(b => b.prose === closing))
    assert.equal(before.st.company.negotiation.prompts.length, 2)
    await page.locator('#coToggle').click()
    await page.keyboard.press('1')
    assert.deepEqual(await save(page), before)
    await page.keyboard.press('Escape')
    await step(page)
    const after = await save(page)
    assert.equal(after.transcript.filter(b => b.prose === closing).length, 1)
    assert.equal(after.st.company.negotiation, undefined)
    assert.equal(after.st.history.at(-1).scene, st.company.queue[0])
    if (st.company.queue[0] === 'h_june_term') {
      await resume(page, before)
      await page.locator('#coToggle').click()
      await page.locator('#actSurrender').click()
      await page.locator('.ritual-veil [data-yes]').click()
      await page.locator('#record').waitFor()
      const shut = await save(page)
      assert.deepEqual(shut.st.ledger.completed[0].interrupted, { scene: 'h_june_term', ...before.st.company.negotiation })
      await resume(page)
      await page.locator('#record').waitFor()
      assert.deepEqual(await save(page), shut)
    }
    delete before.st.company.negotiation
    await resume(page, before)
    for (let i = 0; i < 30 && await page.locator('#csNext').count(); i++) await step(page)
    assert.ok(await page.locator('#csChoices .choice').count(), 'Legacy bar must open at the offer')
  }
  const damaged = { ...end, transcript: [null] }
  await page.evaluate((s) => localStorage.setItem('fate-save-u-itch', JSON.stringify(s)), damaged)
  await page.reload()
  await page.locator('#retryRecord').waitFor()
  assert.deepEqual(await save(page), damaged)
  console.log(mode, 'completed a biography, resumed each negotiation and checked', fixtures.length, 'saved positions')
  if (process.argv.includes('--all')) await checkPaths(page, mode)
  await page.close()
}

// Use real pre-decision states from the recorded complete replays. Check that clicking
// each displayed answer commits exactly the same state as the headless reducer.
async function checkPaths(page, mode) {
  const cases = JSON.parse(await page.evaluate(() => window.pathFixtures()))
  for (const test of cases) {
    await page.evaluate(async st => {
      localStorage.setItem('fate-save-u-itch', JSON.stringify({ st, transcript: [] }))
      await window.reopen()
      document.getElementById('wlContinue').click()
    }, test.st)
    const actual = await page.evaluate(async ({ index, reply, ending, revision, order }) => {
      const load = () => JSON.parse(localStorage.getItem('fate-save-u-itch')).st
      for (let i = 0; i < 75; i++) {
        if (document.querySelector('.crashcard')) break
        if (ending && document.getElementById('record')) return document.querySelector('.tk-title').textContent
        if (!ending && load().revision > revision) return load()
        const selector = reply ? '.cs-confront-btn[data-ci="' + index + '"]' : ':is(.choice, #csContinue)[data-i="' + index + '"]'
        const next = document.querySelector('#scrSkip, #csNext, #csEnterConfront, #csConfrontNext')
        const button = next ?? document.querySelector(selector)
        if (!button?.getClientRects().length) {
          await new Promise(resolve => setTimeout(resolve, 10))
          continue
        }
        if (button.classList.contains('locked')) throw new Error('Legal action was locked')
        if (reply && !next) {
          const buttons = [...document.querySelectorAll('.cs-confront-btn')]
          if (buttons.length !== order.length || buttons.some((b, slot) =>
            Number(b.dataset.key) !== slot + 1 || Number(b.dataset.ci) !== order[slot] ||
            b.matches('.cs-lev-btn') || b.querySelector('.cs-lev-tag'))) throw new Error('Reply order or visible bonus')
        }
        button.click()
        document.querySelector('.ritual-veil [data-yes]')?.click()
        if (button.dataset.hold) await new Promise(resolve => setTimeout(resolve, 0))
      }
      throw new Error(document.body.innerText.slice(-350))
    }, { index: test.index, reply: test.reply, ending: test.ending, revision: test.st.revision, order: test.order })
    assert.deepEqual(actual, test.ending ?? test.next, mode + ' ' + test.key)
  }
  console.log(mode, 'matched all', cases.length, 'choices, replies and endings')
}

const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH, headless: true })
try {
  await Promise.all([
    check(browser, 'mobile', { width: 375, height: 667 }),
    check(browser, 'desktop', { width: 1440, height: 900 }),
  ])
} finally {
  await browser.close()
}
