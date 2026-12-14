/**
 * Map gate — encrypts map.html (the full storyline map + script) with a
 * password-derived key and writes a self-decrypting page to dist/map/index.html
 * (served at fate.cx/map).
 *
 * The password lives ONLY in the environment (FATE_MAP_PASS, kept in
 * ~/.tokens). Nothing secret ships: the page holds salt + iv + ciphertext,
 * and the key is derived in-browser via PBKDF2 (600k iterations). Without the
 * password the payload is AES-256-GCM noise. No password in code, ever.
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs'
import { webcrypto as crypto } from 'node:crypto'

const pass = process.env.FATE_MAP_PASS
if (!pass) {
  console.log('map gate: FATE_MAP_PASS not set — skipping /map (source ~/.tokens to include it)')
  process.exit(0)
}
if (!existsSync('map.html')) {
  console.log('map gate: map.html missing — run npm run map first')
  process.exit(1)
}

const ITER = 600_000
const salt = crypto.getRandomValues(new Uint8Array(16))
const iv = crypto.getRandomValues(new Uint8Array(12))
const keyMat = await crypto.subtle.importKey('raw', new TextEncoder().encode(pass), 'PBKDF2', false, ['deriveKey'])
const key = await crypto.subtle.deriveKey(
  { name: 'PBKDF2', salt, iterations: ITER, hash: 'SHA-256' },
  keyMat,
  { name: 'AES-GCM', length: 256 },
  false,
  ['encrypt'],
)
const plain = new TextEncoder().encode(readFileSync('map.html', 'utf8'))
const cipher = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, plain))
const b64 = (u) => Buffer.from(u).toString('base64')

const page = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow"><title>Fate Studio</title>
<style>
body{background:#f8f7f3;color:#192229;font:15px/1.5 "Helvetica Neue",Arial,sans-serif;display:grid;place-items:center;min-height:100dvh;margin:0}
form{display:flex;flex-direction:column;width:min(330px,84vw);padding:30px 0}
i{height:27px;width:27px;border-radius:50%;background:#192229;position:relative}
i::after{content:'';position:absolute;inset:-9px 10px;clip-path:polygon(50% 0,100% 50%,50% 100%,0 50%);background:#da5223}
h1{font:400 50px/1.1 Georgia,serif;letter-spacing:-.05em;margin:26px 0 8px}
p{color:#666b6a;margin:0 0 28px}
label{font-size:14px}
input,button{border-radius:6px;font:inherit;padding:12px 14px}
input{margin:7px 0 16px;border:1px solid #c7c8c1;background:#fffefa;font-size:16px;color:inherit;min-width:0}
:focus-visible{outline:2px solid #da5223;outline-offset:2px}
button{background:#192229;color:white;font-weight:500;border:0;cursor:pointer}
button:hover{background:#34444d}
button:disabled{opacity:.65;cursor:progress}
#err{color:#a03410;font-size:14px;margin-top:12px;min-height:22px}
</style></head><body>
<form id="f"><i aria-hidden="true"></i><h1>Fate Studio</h1>
<p>Private workspace for the game team.</p>
<label for="p">Passphrase</label>
<input id="p" type="password" required autofocus autocomplete="current-password" aria-describedby="err">
<button>Unlock Studio</button><span id="err" role="alert"></span></form>
<script>
const SALT='${b64(salt)}',IV='${b64(iv)}',DATA='${b64(cipher)}',ITER=${ITER};
const un=b=>Uint8Array.from(atob(b),c=>c.charCodeAt(0));
async function unlock(pass){
  const km=await crypto.subtle.importKey('raw',new TextEncoder().encode(pass),'PBKDF2',false,['deriveKey']);
  const key=await crypto.subtle.deriveKey({name:'PBKDF2',salt:un(SALT),iterations:ITER,hash:'SHA-256'},km,{name:'AES-GCM',length:256},false,['decrypt']);
  const plain=await crypto.subtle.decrypt({name:'AES-GCM',iv:un(IV)},key,un(DATA));
  const html=new TextDecoder().decode(plain);
  try { sessionStorage.setItem('fate-map-pass',pass); } catch {}
  // Render in a full-viewport srcdoc iframe: the URL stays fate.cx/map, the
  // map's scripts run, and (same origin) storage + /api/save keep working.
  document.body.innerHTML='';
  document.body.style.cssText='margin:0;overflow:hidden';
  const fr=document.createElement('iframe');
  fr.title='Fate Studio';
  fr.style.cssText='position:fixed;inset:0;width:100%;height:100%;border:0;background:#f8f7f3';
  fr.srcdoc=html;
  document.body.appendChild(fr);
}
const entry=document.getElementById('p'),submit=document.querySelector('button'),err=document.getElementById('err');
async function enter(pass,remembered=false){
  if(submit.disabled)return;
  submit.disabled=true;submit.textContent='Unlocking…';err.textContent='';
  try { await unlock(pass); }
  catch {
    try { sessionStorage.removeItem('fate-map-pass'); } catch {}
    submit.disabled=false;submit.textContent='Unlock Studio';
    if(!remembered)err.textContent='Couldn’t unlock Studio. Check your passphrase.';
    entry.focus();entry.select();
  }
}
document.getElementById('f').addEventListener('submit',e=>{e.preventDefault();enter(entry.value);});
try { const saved=sessionStorage.getItem('fate-map-pass');if(saved)enter(saved,true); } catch {}
</script></body></html>`

mkdirSync('dist/map', { recursive: true })
writeFileSync('dist/map/index.html', page)
console.log(`map gate: wrote dist/map/index.html (${(page.length / 1024).toFixed(0)} KB encrypted)`)
