/**
 * Pure-ESM Bitcoin signature verifier for BIP-322 Simple (P2TR, P2WPKH,
 * P2SH-P2WPKH) and legacy BIP-137 (P2PKH, P2SH-P2WPKH, P2WPKH).
 *
 * Uses only ESM @noble/* primitives — zero CommonJS require() chains, so
 * Vercel's serverless bytecode loader never trips on ERR_REQUIRE_ESM.
 */
import { schnorr, secp256k1 } from '@noble/curves/secp256k1.js'
import { sha256 } from '@noble/hashes/sha2.js'
import { ripemd160 } from '@noble/hashes/legacy.js'

const TE = new TextEncoder()
const BECH32_CHARSET = 'qpzry9x8gf2tvdw0s3jn54khce6mua7l'
const BECH32_GEN = [0x3b6a57b2, 0x26508e6d, 0x1ea119fa, 0x3d4233dd, 0x2a1462b3]
const BASE58_ALPHABET = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz'

type DecodedAddress =
  | { kind: 'p2tr'; program: Uint8Array; scriptPubKey: Uint8Array }
  | { kind: 'p2wpkh'; hash20: Uint8Array; scriptPubKey: Uint8Array }
  | { kind: 'p2sh'; hash20: Uint8Array; scriptPubKey: Uint8Array }
  | { kind: 'p2pkh'; hash20: Uint8Array }

function concat(...parts: Uint8Array[]): Uint8Array {
  let len = 0
  for (const p of parts) len += p.length
  const out = new Uint8Array(len)
  let off = 0
  for (const p of parts) {
    out.set(p, off)
    off += p.length
  }
  return out
}

function eqBytes(a: Uint8Array, b: Uint8Array): boolean {
  if (a.length !== b.length) return false
  let diff = 0
  for (let i = 0; i < a.length; i++) diff |= a[i] ^ b[i]
  return diff === 0
}

function u32le(n: number): Uint8Array {
  const b = new Uint8Array(4)
  b[0] = n & 0xff
  b[1] = (n >>> 8) & 0xff
  b[2] = (n >>> 16) & 0xff
  b[3] = (n >>> 24) & 0xff
  return b
}

function encodeVarInt(n: number): Uint8Array {
  if (n < 0xfd) return Uint8Array.of(n)
  if (n <= 0xffff) return Uint8Array.of(0xfd, n & 0xff, (n >>> 8) & 0xff)
  return Uint8Array.of(0xfe, n & 0xff, (n >>> 8) & 0xff, (n >>> 16) & 0xff, (n >>> 24) & 0xff)
}

function readVarInt(buf: Uint8Array, offset: number): { value: number; next: number } | null {
  if (offset >= buf.length) return null
  const first = buf[offset]
  if (first < 0xfd) return { value: first, next: offset + 1 }
  if (first === 0xfd) {
    if (offset + 3 > buf.length) return null
    return { value: buf[offset + 1] | (buf[offset + 2] << 8), next: offset + 3 }
  }
  if (first === 0xfe) {
    if (offset + 5 > buf.length) return null
    const val = (buf[offset + 1] | (buf[offset + 2] << 8) | (buf[offset + 3] << 16) | (buf[offset + 4] << 24)) >>> 0
    return { value: val, next: offset + 5 }
  }
  return null
}

function dsha256(data: Uint8Array): Uint8Array {
  return sha256(sha256(data))
}

function hash160(data: Uint8Array): Uint8Array {
  return ripemd160(sha256(data))
}

function taggedHash(tag: string, data: Uint8Array): Uint8Array {
  const th = sha256(TE.encode(tag))
  return sha256(concat(th, th, data))
}

function bech32Polymod(values: number[]): number {
  let chk = 1
  for (const v of values) {
    const top = chk >>> 25
    chk = ((chk & 0x1ffffff) << 5) ^ v
    for (let i = 0; i < 5; i++) {
      if ((top >>> i) & 1) chk ^= BECH32_GEN[i]
    }
  }
  return chk
}

function bech32HrpExpand(hrp: string): number[] {
  const ret: number[] = []
  for (let i = 0; i < hrp.length; i++) ret.push(hrp.charCodeAt(i) >>> 5)
  ret.push(0)
  for (let i = 0; i < hrp.length; i++) ret.push(hrp.charCodeAt(i) & 31)
  return ret
}

function decodeSegwitAddress(addr: string): DecodedAddress | null {
  const lower = addr.toLowerCase()
  const upper = addr.toUpperCase()
  if (addr !== lower && addr !== upper) return null
  const s = lower
  const sep = s.lastIndexOf('1')
  if (sep < 1 || sep + 7 > s.length || s.length > 90) return null
  const hrp = s.slice(0, sep)
  if (hrp !== 'bc') return null

  const data: number[] = []
  for (let i = sep + 1; i < s.length; i++) {
    const idx = BECH32_CHARSET.indexOf(s[i])
    if (idx === -1) return null
    data.push(idx)
  }
  const spec = bech32Polymod([...bech32HrpExpand(hrp), ...data])
  const version = data[0]
  const expectedConst = version === 0 ? 1 : 0x2bc830a3
  if (spec !== expectedConst) return null

  // Convert 5-bit groups (excluding version and 6-char checksum) to 8-bit bytes.
  let acc = 0
  let bits = 0
  const out: number[] = []
  for (let i = 1; i < data.length - 6; i++) {
    acc = (acc << 5) | data[i]
    bits += 5
    while (bits >= 8) {
      bits -= 8
      out.push((acc >>> bits) & 0xff)
    }
  }
  if (bits >= 5 || ((acc << (8 - bits)) & 0xff) !== 0) return null
  const program = Uint8Array.from(out)

  if (version === 0 && program.length === 20) {
    return { kind: 'p2wpkh', hash20: program, scriptPubKey: concat(Uint8Array.of(0x00, 0x14), program) }
  }
  if (version === 1 && program.length === 32) {
    return { kind: 'p2tr', program, scriptPubKey: concat(Uint8Array.of(0x51, 0x20), program) }
  }
  return null
}

function decodeBase58Check(addr: string): DecodedAddress | null {
  let num = 0n
  for (const ch of addr) {
    const idx = BASE58_ALPHABET.indexOf(ch)
    if (idx === -1) return null
    num = num * 58n + BigInt(idx)
  }
  const bytes: number[] = []
  while (num > 0n) {
    bytes.push(Number(num & 0xffn))
    num >>= 8n
  }
  for (const ch of addr) {
    if (ch !== '1') break
    bytes.push(0)
  }
  bytes.reverse()
  if (bytes.length !== 25) return null
  const raw = Uint8Array.from(bytes)
  const payload = raw.subarray(0, 21)
  const checksum = raw.subarray(21, 25)
  if (!eqBytes(dsha256(payload).subarray(0, 4), checksum)) return null

  const version = payload[0]
  const hash20 = payload.subarray(1, 21)
  if (version === 0x00) return { kind: 'p2pkh', hash20 }
  if (version === 0x05) {
    return { kind: 'p2sh', hash20, scriptPubKey: concat(Uint8Array.of(0xa9, 0x14), hash20, Uint8Array.of(0x87)) }
  }
  return null
}

function decodeAddress(addr: string): DecodedAddress | null {
  if (/^bc1/i.test(addr)) return decodeSegwitAddress(addr)
  return decodeBase58Check(addr)
}

function decodeBase64Strict(sig: string): Uint8Array | null {
  const clean = sig.trim()
  if (!clean || clean.length % 4 !== 0 || !/^[A-Za-z0-9+/]+={0,2}$/.test(clean)) return null
  const buf = Buffer.from(clean, 'base64')
  return new Uint8Array(buf.buffer, buf.byteOffset, buf.byteLength)
}

function decodeWitnessStack(raw: Uint8Array): Uint8Array[] | null {
  const count = readVarInt(raw, 0)
  if (!count || count.value === 0 || count.value > 8) return null
  const items: Uint8Array[] = []
  let off = count.next
  for (let i = 0; i < count.value; i++) {
    const len = readVarInt(raw, off)
    if (!len || len.next + len.value > raw.length) return null
    items.push(raw.subarray(len.next, len.next + len.value))
    off = len.next + len.value
  }
  return off === raw.length ? items : null
}

function buildToSpendTxid(message: string, scriptPubKey: Uint8Array): Uint8Array {
  const msgHash = taggedHash('BIP0322-signed-message', TE.encode(message))
  const scriptSig = concat(Uint8Array.of(0x00, 0x20), msgHash)
  const tx = concat(
    u32le(0), // nVersion
    Uint8Array.of(1), // vin count
    new Uint8Array(32), // prevout txid = 0x00..00
    u32le(0xffffffff), // prevout vout = 0xffffffff
    encodeVarInt(scriptSig.length),
    scriptSig,
    u32le(0), // sequence
    Uint8Array.of(1), // vout count
    new Uint8Array(8), // value = 0
    encodeVarInt(scriptPubKey.length),
    scriptPubKey,
    u32le(0), // locktime
  )
  return dsha256(tx)
}

function verifyBip137(addr: DecodedAddress, message: string, raw: Uint8Array): boolean {
  if (addr.kind === 'p2tr' || raw.length !== 65) return false
  const header = raw[0]
  if (header < 27 || header > 42) return false
  const recId = (header - 27) & 3
  const sig64 = raw.subarray(1, 65)

  const prefix = TE.encode('Bitcoin Signed Message:\n')
  const msgBytes = TE.encode(message)
  const digest = dsha256(concat(encodeVarInt(prefix.length), prefix, encodeVarInt(msgBytes.length), msgBytes))

  const recovered = new Uint8Array(65)
  recovered[0] = recId
  recovered.set(sig64, 1)

  const pubCompressed = secp256k1.recoverPublicKey(recovered, digest, { prehash: false })
  if (!secp256k1.verify(sig64, digest, pubCompressed, { prehash: false, format: 'compact', lowS: false })) {
    return false
  }
  const hCompressed = hash160(pubCompressed)
  if (addr.kind === 'p2wpkh') return eqBytes(hCompressed, addr.hash20)
  if (addr.kind === 'p2sh') {
    const redeemScript = concat(Uint8Array.of(0x00, 0x14), hCompressed)
    return eqBytes(hash160(redeemScript), addr.hash20)
  }
  const pubUncompressed = secp256k1.Point.fromBytes(pubCompressed).toBytes(false)
  return eqBytes(hCompressed, addr.hash20) || eqBytes(hash160(pubUncompressed), addr.hash20)
}

function verifyBip322Taproot(
  program32: Uint8Array,
  scriptPubKey: Uint8Array,
  toSpendTxid: Uint8Array,
  witness: Uint8Array[],
): boolean {
  if (witness.length !== 1) return false
  const sig = witness[0]
  if (sig.length !== 64 && sig.length !== 65) return false
  const hashType = sig.length === 64 ? 0x00 : sig[64]
  if (sig.length === 65 && hashType === 0x00) return false
  const baseType = hashType & 0x03
  if ((hashType & 0x7c) !== 0 || (hashType !== 0 && baseType === 0)) return false
  const anyoneCanPay = (hashType & 0x80) !== 0

  const outpoint = concat(toSpendTxid, u32le(0))
  const zero8 = new Uint8Array(8)
  const zero4 = u32le(0)
  const spkPrefixed = concat(encodeVarInt(scriptPubKey.length), scriptPubKey)
  const output = concat(zero8, Uint8Array.of(0x01, 0x6a)) // 0 sat, OP_RETURN

  const parts: Uint8Array[] = [Uint8Array.of(0x00, hashType), zero4, zero4]
  if (!anyoneCanPay) {
    parts.push(sha256(outpoint), sha256(zero8), sha256(spkPrefixed), sha256(zero4))
  }
  if (baseType !== 2 && baseType !== 3) {
    parts.push(sha256(output))
  }
  parts.push(Uint8Array.of(0x00)) // spend_type = key-path, no annex
  if (anyoneCanPay) {
    parts.push(outpoint, zero8, spkPrefixed, zero4)
  } else {
    parts.push(zero4) // input_index = 0
  }
  if (baseType === 3) {
    parts.push(sha256(output))
  }
  const sighash = taggedHash('TapSighash', concat(...parts))
  return schnorr.verify(sig.subarray(0, 64), sighash, program32)
}

function verifyBip322SegwitV0(
  addr: Extract<DecodedAddress, { kind: 'p2wpkh' | 'p2sh' }>,
  toSpendTxid: Uint8Array,
  witness: Uint8Array[],
): boolean {
  if (witness.length !== 2) return false
  const [encodedSig, pubkey] = witness
  if (encodedSig.length < 9 || pubkey.length !== 33 || (pubkey[0] !== 0x02 && pubkey[0] !== 0x03)) {
    return false
  }
  const pubHash = hash160(pubkey)
  if (addr.kind === 'p2wpkh') {
    if (!eqBytes(pubHash, addr.hash20)) return false
  } else {
    const redeem = concat(Uint8Array.of(0x00, 0x14), pubHash)
    if (!eqBytes(hash160(redeem), addr.hash20)) return false
  }

  const hashType = encodedSig[encodedSig.length - 1]
  const derSig = encodedSig.subarray(0, encodedSig.length - 1)
  const anyoneCanPay = (hashType & 0x80) !== 0
  const baseType = hashType & 0x1f

  const outpoint = concat(toSpendTxid, u32le(0))
  const zero4 = u32le(0)
  const zero8 = new Uint8Array(8)
  const zero32 = new Uint8Array(32)
  const output = concat(zero8, Uint8Array.of(0x01, 0x6a))

  const hashPrevouts = anyoneCanPay ? zero32 : dsha256(outpoint)
  const hashSequence = anyoneCanPay || baseType === 2 || baseType === 3 ? zero32 : dsha256(zero4)
  const hashOutputs = baseType === 2 ? zero32 : dsha256(output)
  const scriptCode = concat(Uint8Array.of(0x19, 0x76, 0xa9, 0x14), pubHash, Uint8Array.of(0x88, 0xac))

  const preimage = concat(
    zero4, // nVersion
    hashPrevouts,
    hashSequence,
    outpoint,
    scriptCode,
    zero8, // amount = 0
    zero4, // nSequence
    hashOutputs,
    zero4, // nLockTime
    u32le(hashType),
  )
  const sighash = dsha256(preimage)
  return secp256k1.verify(derSig, sighash, pubkey, { prehash: false, format: 'der', lowS: false })
}

/** Verify a Bitcoin mainnet BIP-322 simple or legacy BIP-137 message signature. */
export function verifyBtcSignature(address: string, message: string, signatureBase64: string): boolean {
  try {
    const decoded = decodeAddress(address.trim())
    if (!decoded) return false
    const raw = decodeBase64Strict(signatureBase64)
    if (!raw) return false

    // Legacy BIP-137 compact 65-byte signatures (P2PKH always; P2SH/P2WPKH fallback).
    if (decoded.kind === 'p2pkh') return verifyBip137(decoded, message, raw)
    if (decoded.kind !== 'p2tr' && raw.length === 65 && raw[0] >= 27 && raw[0] <= 42) {
      if (verifyBip137(decoded, message, raw)) return true
    }

    const witness = decodeWitnessStack(raw)
    if (!witness) return false
    const toSpendTxid = buildToSpendTxid(message, decoded.scriptPubKey)

    if (decoded.kind === 'p2tr') {
      return verifyBip322Taproot(decoded.program, decoded.scriptPubKey, toSpendTxid, witness)
    }
    return verifyBip322SegwitV0(decoded, toSpendTxid, witness)
  } catch {
    return false
  }
}
