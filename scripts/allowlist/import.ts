/**
 * One-time snapshot importer into Supabase `public.allowlist`.
 *
 * Accepts a JSON array of addresses (`["0x...", ...]`) or objects
 * (`[{ address, balance }, ...]`), or a plain newline/CSV file (first column
 * = address, optional second column = numeric balance).
 *
 * Usage:
 *   source ~/.tokens
 *   npx esbuild scripts/allowlist/import.ts --bundle --platform=node --format=esm --outfile=/tmp/import-allow.mjs
 *   node /tmp/import-allow.mjs --chain=base --collection=fate --file=fate-holders.csv --min=1000
 *   node /tmp/import-allow.mjs --chain=btc --collection=bureaucrats --file=crats-holders.json
 */
import { readFileSync } from 'node:fs'
import { createClient } from '@supabase/supabase-js'
import { normalizeAddress } from '../../api/claim'

function arg(name: string): string | undefined {
  return process.argv.find((a) => a.startsWith(`--${name}=`))?.slice(name.length + 3)
}

const chain = arg('chain')
const collection = arg('collection')
const file = arg('file')
const min = Number(arg('min') ?? '0')
const dryRun = process.argv.includes('--dry-run')

if ((chain !== 'base' && chain !== 'btc') || (collection !== 'fate' && collection !== 'bureaucrats') || !file) {
  console.error('Usage: --chain=base|btc --collection=fate|bureaucrats --file=<path> [--min=0] [--dry-run]')
  process.exit(1)
}

const raw = readFileSync(file, 'utf8').trim()
const rows: { address: string; balance?: number }[] = []

if (raw.startsWith('[')) {
  const parsed = JSON.parse(raw) as unknown[]
  for (const item of parsed) {
    if (typeof item === 'string') rows.push({ address: item })
    else if (item && typeof item === 'object') {
      const o = item as Record<string, unknown>
      const addr = o.address ?? o.owner ?? o.holder ?? o.HolderAddress
      const bal = o.balance ?? o.Balance ?? o.amount
      if (typeof addr === 'string') rows.push({ address: addr, balance: bal !== undefined ? Number(bal) : undefined })
    }
  }
} else {
  for (const line of raw.split(/\r?\n/)) {
    const clean = line.trim()
    if (!clean) continue
    const [addr, bal] = clean.split(',').map((s) => s.trim().replace(/^"|"$/g, ''))
    if (!addr || /address|owner|holder/i.test(addr)) continue
    rows.push({ address: addr, balance: bal !== undefined && bal !== '' ? Number(bal) : undefined })
  }
}

const unique = new Map<string, { address: string; chain: 'base' | 'btc'; collection: 'fate' | 'bureaucrats' }>()
let skippedInvalid = 0
let skippedMin = 0
for (const r of rows) {
  if (r.balance !== undefined && Number.isFinite(r.balance) && r.balance < min) {
    skippedMin++
    continue
  }
  const norm = normalizeAddress(chain, r.address)
  if (!norm) {
    skippedInvalid++
    continue
  }
  unique.set(norm.address, { address: norm.address, chain: norm.chain, collection })
}

const list = [...unique.values()]
console.log(`Parsed ${rows.length} rows → ${list.length} valid unique ${chain}/${collection} addresses (skipped ${skippedMin} below min=${min}, ${skippedInvalid} invalid)`)

if (dryRun || !list.length) process.exit(0)

const url = process.env.SUPABASE_URL || 'https://erwkzijhscmyqztifseb.supabase.co'
const key = process.env.SUPABASE_SERVICE_ROLE || process.env.SUPABASE_SERVICE_ROLE_BUXOR
if (!key) {
  console.error('Set SUPABASE_SERVICE_ROLE or SUPABASE_SERVICE_ROLE_BUXOR')
  process.exit(1)
}
const admin = createClient(url, key, { auth: { persistSession: false } })
for (let i = 0; i < list.length; i += 500) {
  const batch = list.slice(i, i + 500)
  const { error } = await admin.from('allowlist').upsert(batch, { onConflict: 'address', ignoreDuplicates: true })
  if (error) throw error
  console.log(`Imported ${Math.min(i + 500, list.length)} / ${list.length}`)
}
console.log('Done.')
