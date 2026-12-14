// Optional offline Chromium checks. See docs/ui-audit.md for setup.
import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { buildSync } from 'esbuild'

const { chromium } = createRequire(import.meta.url)('playwright-core')
const game = buildSync({
  stdin: {
    resolveDir: process.cwd(),
    contents: `
      import './src/app/main'
      import { CONTENT } from './src/content/world'
      import { newGame, reduce } from './src/engine/reduce'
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
    const button = document.querySelector('#scrSkip, #record, #next') ??
      document.querySelector('#csNext, #csEnterConfront, #csConfrontNext, .cs-confront-btn') ??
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
  page.setDefaultTimeout(5000)
  page.on('pageerror', (error) => { throw error })
  await page.route('**/*', (route) => {
    const { pathname } = new URL(route.request().url())
    if (pathname === '/') return route.fulfill({
      contentType: 'text/html',
      body: '<!doctype html><link rel="stylesheet" href="/game.css"><div id="app"></div><script src="/game.js"></script>',
    })
    const file = game.outputFiles.find((f) => f.path.endsWith(pathname))
    if (file) return route.fulfill({ body: file.text, contentType: pathname.endsWith('css') ? 'text/css' : 'text/javascript' })
    return route.abort() // Block all media. Missing audio must never stall input.
  })
  await page.goto('https://fate.test/?mode=' + mode)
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
    for (let i = 0; i < 50 && !await page.locator('#csChoices .choice').count(); i++) await step(page)
    const before = await save(page)
    assert.equal(before.st.company.negotiation.prompts.length, 2)
    await page.locator('#coToggle').click()
    await page.keyboard.press('1')
    assert.deepEqual(await save(page), before)
    await page.keyboard.press('Escape')
    await step(page)
    const after = await save(page)
    assert.equal(after.st.company.negotiation, undefined)
    assert.equal(after.st.history.at(-1).scene, st.company.queue[0])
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
  await page.close()
}

const browser = await chromium.launch()
try {
  await check(browser, 'drama', { width: 375, height: 667 })
  await check(browser, 'classic', { width: 1440, height: 900 })
} finally {
  await browser.close()
}
