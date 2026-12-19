// Isolated Chromium with a virtual authenticator. No real account, checkout or secret.
import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { build } from 'esbuild'

const require = createRequire(import.meta.url)
const { chromium } = require('playwright-core')
const origin = 'https://www.fate.cx'
const challenges = new Set()
let credential
const db = {
  auth: {
    admin: {
      createUser: async () => ({ data: { user: { id: 'alice' } } }),
      updateUserById: async () => ({}),
    },
    signInWithPassword: async () => ({ data: { user: { id: 'alice' }, session: { access_token: 'ok', refresh_token: 'test' } } }),
  },
  from(table) {
    return {
      select() { return this }, delete() { return this }, gt() { return this }, lt() { return this },
      eq(k, v) { this[k] = v; return this },
      insert(row) { if (table === 'passkey_challenges') challenges.add(row.id); else credential = row; return {} },
      update(row) { this.newCounter = row.counter; return this },
      maybeSingle() {
        if (table === 'passkey_challenges') return { data: challenges.delete(this.id) ? { id: this.id } : null }
        if (this.newCounter) credential.counter = this.newCounter
        return { data: credential?.cred_id === this.cred_id ? credential : null }
      },
    }
  },
}
const server = await build({
  entryPoints: ['api/passkey.ts'], platform: 'node', packages: 'external', format: 'cjs', bundle: true, write: false,
})
const mod = {}
new Function('module', 'require', 'process', server.outputFiles[0].text)(mod,
  name => name === '@supabase/supabase-js' ? { createClient: () => db } : require(name),
  { env: { SUPABASE_URL: 'mock', SUPABASE_SERVICE_ROLE: 'mock', FATE_AUTH_PEPPER: 'mock', WHOP_WEBHOOK_SECRET: 'mock',
    VITE_FATE_MODE: 'passkey', VERCEL_ENV: 'production' } })
async function request(body) {
  const res = { setHeader() {}, status(status) { this.statusCode = status; return this }, json(json) { this.value = json } }
  await mod.exports.default({ method: 'POST', headers: { origin }, body }, res)
  return { status: res.statusCode, json: res.value }
}
const game = await build({
  stdin: { resolveDir: process.cwd(), contents: `
    import './src/app/main'
    import { playAudit } from './scripts/sim/playAudit'
    import { GATE_SCENE } from './src/shared/config'
    window.seedTrial = () => playAudit(3, () => {}, false, st => {
      if (st.company.queue[0] === GATE_SCENE) localStorage.setItem('fate-save-u-trial', JSON.stringify({st, transcript:[]}))
    })
  ` },
  plugins: [{
    name: 'passkey-fixture', setup(b) {
      b.onResolve({ filter: /^@supabase\/supabase-js$/ }, () => ({ path: 'db', namespace: 'mock' }))
      b.onLoad({ filter: /.*/, namespace: 'mock' }, () => ({ contents: `
        export const createClient = () => ({
          auth: {
            setSession: async tokens => { localStorage.signed = tokens.access_token; return {} },
            getSession: async () => ({data:{session:localStorage.signed === 'ok' ?
              {user:{id:'alice',app_metadata:{}},access_token:'fixture'} : null}}),
          },
          from(table) { return {
            select() {return this}, eq() {return this}, insert() {return this},
            single: async () => ({data:{updated_at:new Date().toISOString()}}),
            maybeSingle: async () => ({data:table === 'payments' && localStorage.settled ? {amount:2000} : null})
          } }
        })
      ` }))
    },
  }],
  define: { 'import.meta.env': JSON.stringify({ BASE_URL:'/', DEV:false, VITE_FATE_MODE:'passkey',
    VITE_SUPABASE_URL:'mock', VITE_SUPABASE_ANON_KEY:'mock' }) },
  bundle:true, minify:true, write:false, external:['@base-org/account'], outfile:'game.js',
})
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH, headless: true })
try {
  const page = await browser.newPage({ reducedMotion:'reduce', viewport: { width:390, height:844 } })
  page.setDefaultTimeout(15000)
  page.on('pageerror', error => { throw error })
  const dev = await page.context().newCDPSession(page)
  await dev.send('WebAuthn.enable')
  await dev.send('WebAuthn.addVirtualAuthenticator', { options: {
    protocol:'ctap2', transport:'internal', hasResidentKey:true, hasUserVerification:true,
    isUserVerified:true, automaticPresenceSimulation:true,
  } })
  let checkouts = 0
  let login
  await page.route('**/*', async route => {
    const url = new URL(route.request().url())
    if (url.origin === 'https://whop.com') return route.fulfill({ contentType: 'text/html', body: 'Fixture' })
    const path = url.pathname
    if (path === '/api/passkey') {
      const body = route.request().postDataJSON()
      if (body.action === 'login') login = body
      return route.fulfill(await request(body))
    }
    if (path === '/api/whop') {
      checkouts++
      return route.fulfill({ json:{ url:'https://whop.com/checkout/ch_fixture' } })
    }
    if (path === '/play') return route.fulfill({ contentType:'text/html',
      body:'<!doctype html><link rel="stylesheet" href="/game.css"><div id="app"></div><script src="/game.js"></script>' })
    const file = game.outputFiles.find(f => f.path.endsWith(path))
    if (file) return route.fulfill({ body:file.text, contentType:path.endsWith('css')?'text/css':'text/javascript' })
    return route.abort()
  })
  await page.goto(origin + '/play?connect=1')
  await page.evaluate(() => window.seedTrial())
  await page.locator('#makeKey').click()
  await page.locator('#payBtn').waitFor()
  assert.ok(credential)
  await page.evaluate(() => localStorage.removeItem('signed'))
  await page.goto(origin + '/play')
  await page.locator('#gateSign').click()
  await page.locator('#useKey').click()
  await page.locator('#payBtn').waitFor()
  assert.equal((await request(login)).status, 401)
  await page.locator('#payBtn').click()
  await page.waitForURL('https://whop.com/checkout/ch_fixture')
  await page.goto(origin + '/play?filing=return')
  await page.locator('#checkFiling').click()
  assert.equal(await page.locator('#payBtn').count(), 0)
  await page.evaluate(() => { localStorage.settled = 'true' })
  await page.locator('#checkFiling').click()
  await page.locator('#scrSkip').waitFor()
  assert.equal(checkouts, 1)
  assert.ok(await page.evaluate(() => !!localStorage.getItem('fate-save-u-alice') && !localStorage.getItem('fate-save-u-trial')))
  console.log('Passed virtual passkey creation, sign-in, replay rejection, checkout return, pending payment and Year Two.')
} finally {
  await browser.close()
}
