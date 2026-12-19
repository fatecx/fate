// Play the production export on an isolated origin. No server, payment or network access.
import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
const { chromium } = createRequire(import.meta.url)('playwright-core')
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH, headless: true })
const origin = 'https://year-one.test'
async function play(width, height) {
  const page = await browser.newPage({ viewport: { width, height }, reducedMotion: 'reduce' })
  page.setDefaultTimeout(8000)
  const issues = new Set()
  page.on('pageerror', e => issues.add(String(e)))
  await page.route('**/*', route => {
    const url = new URL(route.request().url())
    const path = resolve('dist-year-one', url.pathname.slice(1) || 'index.html')
    if (url.origin !== origin || !path.startsWith(resolve('dist-year-one') + '/') || !existsSync(path)) {
      issues.add(url.toString())
      return route.abort()
    }
    return route.fulfill({ path })
  })
  const snap = async name => {
    if (process.env.SHOTS) await page.screenshot({ path: process.env.SHOTS + '/' + name + width + '.png' })
  }
  const state = () => page.evaluate(() => JSON.parse(localStorage.getItem('fate-save-u-year-one')).st)
  await page.goto(origin)
  await page.locator('#wlBegin').waitFor()
  await page.evaluate(() => document.fonts.ready)
  await snap('title')
  await page.locator('#wlBegin').click()
  await page.locator('#scrSkip').click()
  let resumed = false
  for (let i = 0; i < 450; i++) {
    if (await page.locator('#record').count()) break
    const hit = await page.evaluate(() => {
      if (document.querySelector('.crashcard, a[href], #actConnect')) throw new Error(document.body.innerText.slice(-500))
      const btn = document.querySelector('#scrSkip, #csNext, #csContinue, #csEnterConfront, #csConfrontNext, .cs-confront-btn') ??
        document.querySelector('.cs-choices:not([hidden]) .choice:not(.locked)')
      if (!btn?.getClientRects().length) return 'wait'
      const last = JSON.parse(localStorage.getItem('fate-save-u-year-one')).st.company.queue[0] === 'h_last_day'
      if (last && btn.matches('.choice')) return 'last'
      btn.click()
      document.querySelector('.ritual-veil [data-yes]')?.click()
      return btn.matches('.cs-confront-btn') ? 'negotiation' : 'next'
    })
    if (hit === 'last') {
      const choices = page.locator('.cs-choices:not([hidden]) .choice')
      assert.equal(await choices.count(), 2)
      await snap('choice')
      if (width > 1000) {
        for (const [w, h] of [[1920,1080], [2560,1440], [3440,1440], [1024,640], [width,height]]) {
          await page.setViewportSize({ width: w, height: h })
          await page.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))))
          const rect = await choices.last().boundingBox()
          assert.ok(rect && rect.x >= 0 && rect.x + rect.width <= w + 1 && rect.y + rect.height <= h + 1, JSON.stringify({w,h,rect}))
        }
      }
      await choices.last().click()
    } else if (hit === 'negotiation' && !resumed) {
      const saved = await state()
      await page.reload()
      await page.locator('#wlBegin').click()
      assert.deepEqual(await state(), saved)
      resumed = true
    } else if (hit === 'wait') await page.waitForTimeout(30)
  }
  const end = await state()
  assert.equal(end.phase, 'epilogue', end.company.queue[0])
  assert.equal(end.epoch, 51)
  assert.ok(resumed)
  await page.locator('#record').click()
  await snap('report')
  await page.locator('#next').click()
  assert.equal((await state()).phase, 'playing')
  assert.equal((await state()).history.length, 0)
  assert.deepEqual([...issues], [])
  console.log({ width, height, outcome: end.company.endingId, resumed, replay: true })
  await page.close()
}
try {
  await Promise.all([play(1366, 768), play(390, 844)])
} finally {
  await browser.close()
}
