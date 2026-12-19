/**
 * Lightweight chapter & ending metadata for the Founders' Ledger so
 * /leaderboard does not bundle the full CONTENT tree (~600 KB).
 * Keep in exact sync with src/content/* (verified by tests/graph.spec.ts).
 */
import type { EndingKind } from '../content/schema'

export const LEDGER_CHAPTERS: Record<string, { title: string; endings: Record<string, { title: string; kind: EndingKind }> }> = {
  hyperchute: {
    title: 'HYPERCHUTE',
    endings: {
      triumph_ipo: { title: 'THE PEOPLE’S NETWORK', kind: 'triumph' },
      acquired: { title: 'SOLD TO MERIDIAN', kind: 'sale' },
      bankrupt: { title: 'BANKRUPT BUT BELOVED', kind: 'noble' },
      become_them: { title: 'YOU BECAME WHAT YOU FOUGHT', kind: 'disgrace' },
      walkaway_opensource: { title: 'THE DESIGNS BELONG TO EVERYONE', kind: 'transformation' },
    },
  },
  teleport: {
    title: 'TELEPORT',
    endings: {
      listing: { title: 'THE HONEST DELAY', kind: 'triumph' },
      swallowed: { title: 'SOLD TO HALCYON', kind: 'sale' },
      bankrupt: { title: 'THE LAST LIGHT IN THE HANGAR', kind: 'noble' },
      puppet: { title: 'THE FAKE SIGNAL', kind: 'disgrace' },
      ousted: { title: 'OUT OF THE CHAIR', kind: 'ousted' },
      commons: { title: 'THE OPEN STANDARD', kind: 'transformation' },
    },
  },
  skyline: {
    title: 'SKYLINE',
    endings: {
      ascent: { title: 'THE ROAD OPEN TO ALL', kind: 'triumph' },
      eminent_domain: { title: 'IN PUBLIC HANDS', kind: 'sale' },
      bankrupt: { title: 'THE STUMP', kind: 'noble' },
      garrison: { title: 'THE GARRISON', kind: 'disgrace' },
      venture_state: { title: 'MINISTER OF THE CENTURY', kind: 'disgrace' },
      port_authority: { title: 'THE PORT AUTHORITY OF THE SKY', kind: 'transformation' },
      long_road: { title: 'THE BUILDER STAYS', kind: 'transformation' },
      cable_fall: { title: 'THE NIGHT THE SKY FELL', kind: 'ruin' },
    },
  },
}
