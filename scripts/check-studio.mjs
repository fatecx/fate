// Offline browser regression check. Run npm run map first. See docs/STUDIO.md.
import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'

const { chromium } = createRequire(import.meta.url)('playwright-core')
const browser = await chromium.launch()
try {
  const page = await browser.newPage({ reducedMotion: 'reduce' })
  const errors = []
  page.setDefaultTimeout(6000)
  page.on('pageerror', e => errors.push(e.message))
  await page.route(/^https?:/, route => {
    errors.push('Unexpected connection ' + route.request().url())
    return route.abort()
  })
  await page.goto(pathToFileURL(resolve('map.html')).href)
  await page.locator('.chapter').first().waitFor()
  const { counts, locations } = await page.evaluate(async () => {
    const $ = selector => document.querySelector(selector)
    const nodes = DATA.chapters.flatMap(ch => ch.nodes)
    const counts = { scenes: 0, choices: 0, prompts: 0, endings: 0 }
    const snapshot = () => $('#preview').textContent
    let locations = 0
    for (const n of nodes) {
      await new Promise(done => {
        window.addEventListener('hashchange', done, { once: true })
        location.hash = 'scene/' + n.id
      })
      if ($('.file-label')?.textContent !== n.id) throw new Error('Wrong scene ' + n.id)
      const ending = n.kind === 'ending'
      locations += document.querySelectorAll('#workbench [data-go^="runs/"]:not([data-go^="runs/archive"])').length
      const launch = $('.crumbs [data-try]')
      launch.click()
      if (!$('#preview[open]')) throw new Error('No preview ' + n.id)
      if (n.negotiation && (!snapshot().includes(n.negotiation.opening) || snapshot().includes(n.prose))) {
        throw new Error('Preview revealed the decision early ' + n.id)
      }
      counts[ending ? 'endings' : 'scenes']++
      if (ending) {
        const before = snapshot()
        $('#preview [data-choice="-1"]').click()
        if (before === snapshot()) throw new Error('No transition ' + n.id)
        $('#preview [data-reset]').click()
        if (before !== snapshot()) throw new Error('Wrong reset ' + n.id)
      }
      $('#preview').close()
      for (const trial of document.querySelectorAll('.decisions [data-try]')) {
        const key = trial.dataset.try
        const answer = key.split('~')[1].split('/').map(Number)
        const reply = answer.length === 2
        const option = reply ? n.negotiation.rounds[answer[0]].prompts[answer[1]] : n.choices[answer[0]]
        trial.click()
        if (reply) {
          const round = n.negotiation.rounds[answer[0]]
          const order = [...document.querySelectorAll('#preview .alternatives button')].map(b=>Number(b.dataset.choice))
          if (String(order) !== String(round.displayOrder) || !snapshot().includes(round.prose)) {
            throw new Error('Wrong preview order ' + key)
          }
        }
        const target = $('#preview[open] .highlight')
        if (!target || target.disabled || target.dataset.choice !== String(answer.at(-1)) ||
            !target.textContent.includes(option.label)) throw new Error('Wrong option ' + key)
        const before = snapshot()
        target.click()
        if (before === snapshot()) throw new Error('No outcome ' + key)
        $('#preview [data-continue]')?.click()
        $('#preview [data-undo]').click()
        if (before !== snapshot()) throw new Error('Undo mismatch ' + key)
        $('#preview').close()
        counts[reply ? 'prompts' : 'choices']++
      }
    }
    return { counts, locations }
  })
  const expected = await page.evaluate(() => Object.fromEntries(
    ['choices','prompts','scenes','endings'].map(group => [group, DATA.audit.summary[group].total]),
  ))
  assert.deepEqual(counts, expected)
  console.log('Verified previews', counts)

  const go = async path => {
    await page.evaluate(path => new Promise(done => {
      if (location.hash === '#' + path) return done()
      addEventListener('hashchange', done, { once: true })
      location.hash = path
    }), path)
  }
  await go('map')
  const replays = await page.evaluate(() => {
    let total = 0
    for (const node of document.querySelectorAll('.node')) {
      node.click()
      for (const details of document.querySelectorAll('#dbody details.replay')) {
        details.open = true
        showRoute(details)
        if (details.querySelectorAll('li.current').length !== 1 ||
            details.querySelectorAll('li.ending').length !== 3) throw new Error(details.dataset.step)
        total++
      }
    }
    return total
  })
  const linked = await page.evaluate(() => Object.entries(DATA.audit.summary)
    .reduce((n,[group,stat]) => n + (group === 'achievements' ? 0 : stat.total), 0))
  assert.equal(replays, linked)
  assert.equal(locations, linked)
  console.log('Verified map links', replays)
  await page.keyboard.press('Escape')
  await page.keyboard.press('/')
  await page.fill('#find input', 'h_june_term')
  await page.press('#find input', 'Enter')
  await page.waitForURL('**#scene/hyperchute:h_june_term')
  await page.click('.crumbs [data-pin]')
  await page.reload()
  await page.click('[data-go="saved"]')
  await page.click('.entry [data-go="scene/hyperchute:h_june_term"]')
  await page.click('.crumbs [data-try]')
  assert(await page.locator('.alternatives button:disabled').count() > 0)
  assert.match(await page.innerText('.alternatives button:disabled small'), /Tomás/)
  await page.keyboard.press('Escape')
  await page.locator('.decisions .fold summary').first().click()
  await page.locator('.crumbs [data-go^="map/"]').click()
  await page.click('#drawer .inStudio')
  assert(await page.locator('.decisions .fold').first().evaluate(el => el.open))
  await go('runs/3/0')
  await page.click('.journal summary')
  await page.click('[data-moment="8"]')
  assert.equal(await page.inputValue('#scrub'), '8')
  await page.press('#scrub','End')
  assert.equal(await page.locator('.trail [aria-current]').getAttribute('data-moment'), await page.inputValue('#scrub'))
  await page.click('#position [data-try]')
  await page.click('#preview [data-choice="-1"]')
  assert((await page.textContent('#preview')).includes('Biography complete'))
  await page.keyboard.press('Escape')
  await go('rules')
  assert.equal(await page.locator('.badge-rule [data-go^="runs/"]').count(),
    await page.evaluate(() => DATA.audit.summary.achievements.total))
  await go('script/hyperchute:h_seedling')
  await page.click('#edtoggle')
  const line = page.locator('#scriptpane [contenteditable]').first()
  const original = await line.innerText()
  await line.fill('Draft edit for the offline test')
  await go('art')
  await go('music')
  await go('script')
  assert.equal(await line.innerText(), 'Draft edit for the offline test')
  await line.fill(original)
  assert.equal(await page.locator('.dirty').count(), 0)
  for (const width of [320,390,768,1024,1440]) {
    await page.setViewportSize({width, height:840})
    for (const path of ['story','cast','rules','runs','runs/archive','brief','scene/skyline:end:ascent']) {
      await go(path)
      const over = await page.evaluate(() => ['studioBar','workbench'].some(id => {
        const el = document.getElementById(id)
        return el.scrollWidth > el.clientWidth
      }))
      assert(!over, `Overflow at ${path} ${width}px`)
    }
  }
  assert.deepEqual(await page.evaluate(() => Object.keys(localStorage).sort()),
    ['fate-studio-marks','fate-studio-recent'])

  // A narrow desktop window doesn't exercise a phone's visual viewport.
  const phone = await browser.newPage({ viewport:{width:390,height:840}, isMobile:true, hasTouch:true })
  phone.setDefaultTimeout(6000)
  phone.on('pageerror', e => errors.push(e.message))
  await phone.route(/^https?:/, route => route.abort())
  await phone.goto(pathToFileURL(resolve('map.html')).href)
  await phone.tap('.chapter:nth-child(3)')
  await phone.tap('[data-go="story/skyline/negotiations"]')
  await phone.locator('.entry .row').first().tap()
  await phone.tap('.crumbs [data-try]')
  assert.equal(await phone.evaluate(() => innerWidth), 390)
  await phone.locator('.alternatives button:enabled').first().tap()
  await phone.tap('#preview [data-continue]')
  await phone.tap('#preview [data-undo]')
  assert.equal(await phone.locator('#preview [data-undo]').isDisabled(), true)
  console.log('Verified mobile negotiation with touch and motion')
  assert.deepEqual(errors, [])
  console.log('Verified search, bookmarks, locked replies, last step, drafts, storage and responsive layout')
} finally {
  await browser.close()
}
