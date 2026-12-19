// Offline web checkout. The wallet, database and all network responses are fixtures.
import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { build } from 'esbuild'

const { chromium } = createRequire(import.meta.url)('playwright-core')
const game = await build({
  stdin: {
    resolveDir: process.cwd(),
    contents: `
      import './src/app/main'
      import { playAudit } from './scripts/sim/playAudit'
      import { GATE_SCENE } from './src/shared/config'
      window.trial = () => {
        let trial
        playAudit(3, () => {}, false, st => {
          if (st.company.queue[0] === GATE_SCENE) trial = { st, transcript: [] }
        })
        return trial
      }
    `,
  },
  plugins: [{
    name: 'fixture-account',
    setup(builder) {
      builder.onResolve({ filter: /^@supabase\/supabase-js$/ }, () => ({ path: 'account', namespace: 'mock' }))
      builder.onLoad({ filter: /.*/, namespace: 'mock' }, () => ({ contents: `
        export function createClient() {
          return {
            auth: { getSession: async () => ({ data: { session: window.sessionFixture } }) },
            from(table) {
              return {
                select() { return this }, eq() { return this }, insert() { return this },
                async single() { return { data: { updated_at: new Date().toISOString() } } },
                async maybeSingle() {
                  return { data: table === 'payments' ? window.filingFixture : null }
                },
              }
            },
          }
        }
      ` }))
    },
  }],
  define: { 'import.meta.env': JSON.stringify({
    BASE_URL: '/', DEV: false, VITE_SUPABASE_URL: 'https://fate.test', VITE_SUPABASE_ANON_KEY: 'test',
  }) },
  external: ['@base-org/account'], minify: true, bundle: true, write: false, outfile: 'game.js',
})

const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH, headless: true })
try {
  const page = await browser.newPage({ reducedMotion: 'reduce', viewport: { width: 390, height: 844 } })
  page.on('pageerror', error => { throw error })
  await page.route('**/*', route => {
    const { pathname } = new URL(route.request().url())
    if (pathname === '/' || pathname === '/play') return route.fulfill({
      contentType: 'text/html',
      body: '<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="/game.css"><div id="app"></div><script src="/game.js"></script>',
    })
    const file = game.outputFiles.find(f => f.path.endsWith(pathname))
    if (file) return route.fulfill({ body: file.text, contentType: pathname.endsWith('css') ? 'text/css' : 'text/javascript' })
    return route.abort()
  })
  await page.addInitScript(() => {
    const address = '0x' + 'a'.repeat(40)
    if (localStorage.signed) window.sessionFixture = { user: { id: 'alice', app_metadata: { address } }, access_token: 'test' }
    window.ethereum = {
      async request({ method }) {
        if (method === 'eth_requestAccounts') return [address]
        if (method === 'eth_chainId') return '0x2105'
        if (method === 'eth_sendTransaction') {
          window.sent = (window.sent ?? 0) + 1
          return '0x' + 'b'.repeat(64)
        }
        throw new Error(method)
      },
    }
    window.fetch = async (url, opts) => {
      if (!String(url).endsWith('/api/pay')) return Response.json({})
      if (!window.transfer) {
        window.transfer = JSON.parse(opts.body).tx
        return Response.json({ error: 'offline' }, { status: 502 })
      }
      if (window.transfer !== JSON.parse(opts.body).tx) throw new Error('Transfer changed')
      window.filingFixture = { amount: 2000 }
      return Response.json({ ok: true })
    }
  })
  const trialKey = 'fate-save-u-trial'
  const readTrial = () => page.evaluate(k => localStorage.getItem(k), trialKey)
  await page.goto('https://fate.test/')
  await page.evaluate(k => localStorage.setItem(k, '{broken'), trialKey)
  await page.reload()
  assert.equal(await readTrial(), '{broken')
  await page.goto('https://fate.test/play')
  await page.locator('#retryRecord').waitFor()
  assert.equal(await readTrial(), '{broken')
  const trial = await page.evaluate(k => {
    const save = window.trial()
    localStorage.setItem(k, JSON.stringify(save))
    return save
  }, trialKey)
  await page.reload()
  await page.locator('#gateSign').waitFor()
  assert.deepEqual(JSON.parse(await readTrial()), trial)
  await page.evaluate(() => { localStorage.signed = 'yes' })
  await page.reload()
  await page.locator('#payBtn').click()
  await page.getByText('Retry confirmation', { exact: true }).waitFor()
  assert.deepEqual(JSON.parse(await readTrial()), trial)
  await page.locator('#payBtn').click()
  await page.locator('#scrSkip').waitFor()
  assert.equal(await page.evaluate(() => window.sent), 1)
  assert.equal(await readTrial(), null)
  const paid = () => page.evaluate(() => JSON.parse(localStorage.getItem('fate-save-u-alice')))
  assert.deepEqual(await paid(), trial)
  await page.locator('#scrSkip').click()
  assert.ok((await paid()).st.revision > trial.st.revision)
  console.log('Passed damaged save, Year One gate, payment retry and Year Two continuation')
} finally {
  await browser.close()
}
