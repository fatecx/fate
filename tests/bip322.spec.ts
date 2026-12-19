import { describe, expect, it } from 'vitest'
import { verifyBtcSignature } from '../api/_bip322'

const CLAIM_MSG = 'FATE filing waiver — Studio Buxor\nFounder: user-123\nChain: btc\nAddress: test\nNonce: 12345.abc'

const VECTORS = {
  p2tr: {
    addr: 'bc1ppv609nr0vr25u07u95waq5lucwfm6tde4nydujnu8npg4q75mr5sxq8lt3',
    sig: 'AUHrRTnKPsEsmxR29sUq4dEejXXx+fnuW5BSKmCjufnreC3LRJNnYxF5toTv/UqblzMhFKLWMRTwUtUdzWz8iXiiAQ==',
  },
  p2wpkh: {
    addr: 'bc1q9vza2e8x573nczrlzms0wvx3gsqjx7vavgkx0l',
    sig: 'AkgwRQIhAPdjXHL5p52W7/DUI1WErlVzllCLalaP0t/mtspSzaWzAiBmNf9G9iIlVOjVLnSXeJJxcX+L1ysy7BCYzN28CAfEUQEhAsfxIAMZZEKUPYWI4BruhAQjzFT8FSFSajuFwrDL1Yhy',
  },
  p2sh: {
    addr: '37qyp7jQAzqb2rCBpMvVtLDuuzKAUCVnJb',
    sig: 'AkgwRQIhAJVajOs0H4xTiMAPhMYqHTZtjRbTqcbK9iacIjdKicWsAiAmW9MxetFziV9VI9PsBfDlkRXbU5GizSsXHYTkrUh3igEhAsfxIAMZZEKUPYWI4BruhAQjzFT8FSFSajuFwrDL1Yhy',
  },
  p2pkh: {
    addr: '14vV3aCHBeStb5bkenkNHbe2YAFinYdXgc',
    sig: 'H9AIMlO6vj2tDAki2960z7IFc0X+DqR0S9nVXZsIG7GdVneXrT3N0MU2MoBQ8P/WAiFlCdIGyKrGZTdfB6B/jhs=',
  },
}

describe('pure-ESM Bitcoin BIP-322 / BIP-137 verifier', () => {
  it('verifies Taproot (P2TR bc1p) BIP-322 signatures', () => {
    expect(verifyBtcSignature(VECTORS.p2tr.addr, CLAIM_MSG, VECTORS.p2tr.sig)).toBe(true)
    expect(verifyBtcSignature(VECTORS.p2tr.addr.toUpperCase(), CLAIM_MSG, VECTORS.p2tr.sig)).toBe(true)
  })

  it('verifies Native SegWit (P2WPKH bc1q) BIP-322 signatures', () => {
    expect(verifyBtcSignature(VECTORS.p2wpkh.addr, CLAIM_MSG, VECTORS.p2wpkh.sig)).toBe(true)
  })

  it('verifies Nested SegWit (P2SH-P2WPKH 3...) BIP-322 signatures', () => {
    expect(verifyBtcSignature(VECTORS.p2sh.addr, CLAIM_MSG, VECTORS.p2sh.sig)).toBe(true)
  })

  it('verifies Legacy (P2PKH 1...) BIP-137 signatures', () => {
    expect(verifyBtcSignature(VECTORS.p2pkh.addr, CLAIM_MSG, VECTORS.p2pkh.sig)).toBe(true)
  })

  it('verifies official BIP-322 specification test vectors', () => {
    const addr = 'bc1q9vza2e8x573nczrlzms0wvx3gsqjx7vavgkx0l'
    expect(verifyBtcSignature(
      addr,
      '',
      'AkgwRQIhAPkJ1Q4oYS0htvyuSFHLxRQpFAY56b70UvE7Dxazen0ZAiAtZfFz1S6T6I23MWI2lK/pcNTWncuyL8UL+oMdydVgzAEhAsfxIAMZZEKUPYWI4BruhAQjzFT8FSFSajuFwrDL1Yhy',
    )).toBe(true)
    expect(verifyBtcSignature(
      addr,
      'Hello World',
      'AkgwRQIhAOzyynlqt93lOKJr+wmmxIens//zPzl9tqIOua93wO6MAiBi5n5EyAcPScOjf1lAqIUIQtr3zKNeavYabHyR8eGhowEhAsfxIAMZZEKUPYWI4BruhAQjzFT8FSFSajuFwrDL1Yhy',
    )).toBe(true)
  })

  it('rejects tampered messages, wrong addresses, bad checksums, and garbage signatures', () => {
    expect(verifyBtcSignature(VECTORS.p2tr.addr, CLAIM_MSG + '!', VECTORS.p2tr.sig)).toBe(false)
    expect(verifyBtcSignature(VECTORS.p2wpkh.addr, CLAIM_MSG + '!', VECTORS.p2wpkh.sig)).toBe(false)
    expect(verifyBtcSignature(VECTORS.p2sh.addr, CLAIM_MSG + '!', VECTORS.p2sh.sig)).toBe(false)
    expect(verifyBtcSignature(VECTORS.p2pkh.addr, CLAIM_MSG + '!', VECTORS.p2pkh.sig)).toBe(false)

    // Cross-address replay
    expect(verifyBtcSignature(VECTORS.p2wpkh.addr, CLAIM_MSG, VECTORS.p2tr.sig)).toBe(false)
    expect(verifyBtcSignature(VECTORS.p2sh.addr, CLAIM_MSG, VECTORS.p2wpkh.sig)).toBe(false)
    expect(verifyBtcSignature(VECTORS.p2tr.addr, CLAIM_MSG, VECTORS.p2pkh.sig)).toBe(false)

    // Bad checksum / malformed
    expect(verifyBtcSignature('bc1ppv609nr0vr25u07u95waq5lucwfm6tde4nydujnu8npg4q75mr5sxq8lt4', CLAIM_MSG, VECTORS.p2tr.sig)).toBe(false)
    expect(verifyBtcSignature(VECTORS.p2tr.addr, CLAIM_MSG, 'not-base64!!!')).toBe(false)
    expect(verifyBtcSignature(VECTORS.p2tr.addr, CLAIM_MSG, '')).toBe(false)
  })
})
