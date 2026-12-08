import { spawn } from 'child_process'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const here = path.dirname(fileURLToPath(import.meta.url))
const cut = process.argv.includes('--30') ? 30 : 60
const pageUrl = 'file://' + path.join(here, 'stage.html') + `?cut=${cut}`
const stills = process.argv.includes('--stills')
const rangesArg = process.argv.find((a) => a.startsWith('--ranges='))
const ranges = rangesArg
  ? rangesArg
      .slice('--ranges='.length)
      .split(',')
      .map((s) => s.split('-').map(Number))
  : null
const PORT = 9333 + (cut === 30 ? 1 : 0)
const FPS = 24
const DUR = cut
const TIMES = cut === 30
  ? [0.5, 2.8, 4.5, 6.2, 10.6, 12.6, 15.2, 21.8, 25.8, 28.8]
  : [0.8, 4.2, 6.8, 9.4, 14.8, 17.8, 21.0, 23.6, 26.8, 33.4, 35.0, 42.6, 46.8, 53.2, 58.2]

const userData = '/tmp/fate-trailer-cdp-' + process.pid
fs.mkdirSync(userData, { recursive: true })

const chromeArgs = [
  '--headless=new',
  `--remote-debugging-port=${PORT}`,
  `--user-data-dir=${userData}`,
  '--disable-gpu',
  '--hide-scrollbars',
  '--no-first-run',
  '--no-default-browser-check',
  '--allow-file-access-from-files',
  '--autoplay-policy=no-user-gesture-required',
  '--force-device-scale-factor=1',
  '--window-size=1920,1080',
  '--disable-extensions',
  '--disable-sync',
  'about:blank',
]
const chrome = process.platform === 'darwin'
  ? spawn('/usr/bin/arch', ['-arm64', CHROME, ...chromeArgs], { stdio: ['ignore', 'ignore', 'pipe'] })
  : spawn(CHROME, chromeArgs, { stdio: ['ignore', 'ignore', 'pipe'] })

chrome.stderr.on('data', (d) => {
  const s = d.toString()
  if (/ERROR|DevTools|listening|FATAL|sandbox/i.test(s)) process.stderr.write(s)
})

function sleep(ms) { return new Promise((r) => setTimeout(r, ms)) }

async function waitCdp() {
  for (let i = 0; i < 60; i++) {
    try {
      const r = await fetch(`http://127.0.0.1:${PORT}/json/version`)
      if (r.ok) return await r.json()
    } catch {}
    await sleep(200)
  }
  throw new Error('Chrome CDP did not come up')
}

function attach(wsUrl) {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(wsUrl)
    let id = 0
    const pending = new Map()
    ws.addEventListener('open', () => {
      const send = (method, params = {}) => new Promise((res, rej) => {
        const i = ++id
        pending.set(i, { res, rej })
        ws.send(JSON.stringify({ id: i, method, params }))
      })
      resolve({ ws, send })
    })
    ws.addEventListener('error', reject)
    ws.addEventListener('message', (ev) => {
      const msg = JSON.parse(ev.data)
      if (msg.id && pending.has(msg.id)) {
        const { res, rej } = pending.get(msg.id)
        pending.delete(msg.id)
        if (msg.error) rej(msg.error)
        else res(msg.result)
      }
    })
  })
}

let exitCode = 0
try {
  await waitCdp()
  const tabs = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json()
  let tab = tabs.find((t) => t.type === 'page')
  if (!tab) {
    await fetch(`http://127.0.0.1:${PORT}/json/new?${encodeURIComponent(pageUrl)}`)
    await sleep(400)
    const tabs2 = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json()
    tab = tabs2.find((t) => t.type === 'page')
  }
  if (!tab) throw new Error('no page target')
  const { ws, send } = await attach(tab.webSocketDebuggerUrl)
  await send('Page.enable')
  await send('Runtime.enable')
  await send('Emulation.setDeviceMetricsOverride', {
    width: 1920, height: 1080, deviceScaleFactor: 1, mobile: false,
  })
  await send('Page.navigate', { url: pageUrl })
  await sleep(600)

  // Wait for fonts, images, and every cinemagraph video's metadata/first frame
  for (let i = 0; i < 40; i++) {
    const r = await send('Runtime.evaluate', {
      expression: `Promise.all([
        document.fonts.ready,
        Promise.all([...document.images].map(img => img.complete ? 1 : new Promise(r => { img.onload = img.onerror = r }))),
        Promise.all([...document.querySelectorAll('video')].map(v => {
          if (v.readyState >= 2) return 1
          v.load()
          return new Promise(r => {
            const done = () => r(1)
            v.addEventListener('loadeddata', done, { once: true })
            v.addEventListener('error', done, { once: true })
            setTimeout(done, 2500)
          })
        }))
      ]).then(() => ({
        videos: [...document.querySelectorAll('video')].map(v => ({ id: v.id, rs: v.readyState, dur: v.duration, w: v.videoWidth }))
      }))`,
      awaitPromise: true,
      returnByValue: true,
    })
    if (r.result?.value) {
      console.log('ready', JSON.stringify(r.result.value.videos))
      break
    }
    await sleep(150)
  }
  await sleep(200)

  async function shot(t, dest) {
    await send('Runtime.evaluate', { expression: `seek(${t})`, awaitPromise: true })
    const { data } = await send('Page.captureScreenshot', {
      format: 'jpeg', quality: 88, fromSurface: true, optimizeForSpeed: true,
    })
    fs.writeFileSync(dest, Buffer.from(data, 'base64'))
  }

  if (stills) {
    const dir = path.join(here, cut === 30 ? 'stills-30' : 'stills-60')
    fs.mkdirSync(dir, { recursive: true })
    for (const t of TIMES) {
      const name = `t${t.toFixed(1).replace('.', 'p')}.jpg`
      await shot(t, path.join(dir, name))
      console.log(`still[${cut}s]`, name)
    }
  } else {
    const dir = path.join(here, cut === 30 ? 'frames-30' : 'frames-60')
    fs.mkdirSync(dir, { recursive: true })
    const n = FPS * DUR
    const slices = (ranges ?? [[0, DUR]]).map(([a, b]) => [
      Math.max(0, Math.floor(a * FPS)),
      Math.min(n, Math.ceil(b * FPS)),
    ])
    const t0 = Date.now()
    let done = 0
    const total = slices.reduce((s, [a, b]) => s + (b - a), 0)
    for (const [start, end] of slices) {
      for (let i = start; i < end; i++) {
        const t = i / FPS
        await shot(t, path.join(dir, `f${String(i).padStart(5, '0')}.jpg`))
        done++
        if (done === 1 || done % 48 === 0 || done === total) {
          const elapsed = (Date.now() - t0) / 1000
          console.log(`[${cut}s] ${done}/${total} t=${t.toFixed(2)} ${(done / Math.max(0.001, elapsed)).toFixed(1)} f/s`)
        }
      }
    }
    console.log(`[${cut}s] frames`, total)
  }
  ws.close()
} catch (err) {
  console.error(err)
  exitCode = 1
} finally {
  chrome.kill('SIGTERM')
  try { fs.rmSync(userData, { recursive: true, force: true }) } catch {}
  setTimeout(() => { try { chrome.kill('SIGKILL') } catch {} process.exit(exitCode) }, 800)
}
