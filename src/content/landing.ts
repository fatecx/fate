import { PASSKEY_FIRST } from '../shared/mode'
import { HYPERCHUTE } from './hyperchute'

/**
 * The front door — marketing copy and art for fate.cx's landing scroll.
 * English-only; published by Studio Buxor.
 */

export interface LandingPanel {
  kicker: string
  art: string | null
  glyph?: string
  head?: string
  paras: string[]
  pills?: { t: string; k: 'good' | 'bad' | 'dim' | 'accent' }[]
  cast?: boolean
  sig?: { label: string; value: string }
}

export interface ChapterCard {
  kicker: string
  name: string
  art: string | null
  line: string
}

export interface LandingDemoCopy {
  speakerName: string
  speakerRole: string
  leadIn: string
  prose: string
  choices: readonly string[]
}

export interface LandingUiCopy {
  effects: { equity: string; stress: string; reputation: string }
  odds: {
    kicker: string
    headBefore: string
    headAfter: string
    labels: readonly string[]
    body: string
  }
  ledgerLink: string
  signatureJoin: string
  footer: string
  meta: {
    title: string
    description: string
    ogDescription: string
    twitterDescription: string
  }
}

export interface LandingCopy {
  hero: { kicker: string; title: string; sub: string }
  pitch: readonly LandingPanel[]
  chapters: readonly ChapterCard[]
  cliffhanger: { kicker: string; sceneId: string; demo: LandingDemoCopy }
  features: readonly LandingPanel[]
  record: LandingPanel
  finale: LandingPanel
  priceChip: string
  guaranteeLabel: string
  guarantee: string
  ctaLabel: string
  covenant: readonly string[]
  ui: LandingUiCopy
}

export const HERO_ART: readonly string[] = [
  'cut_first_light',
  'cut_chute_launch',
  'world_bell',
  'cut_ring_alive',
  'end_t_stars',
  'end_s_ascent',
  'cut_s_year_two_night',
]

export const HERO = {
  kicker: 'THE IMMUTABLE FOUNDER SAGA',
  title: 'FATE, INC.',
  sub: 'A narrative adventure crossed with a startup founder sim, set in the near future. Every decision shapes whether your startups fail or go public, as you build a railway in the sky, telepresence robots on the Moon, and Earth’s first space elevator.',
}

export const OPEN_GAME = {
  url: 'https://opengame.io/g/6tqpztpiu7',
  status: 'Full game coming soon',
  cta: 'Play Year One on OpenGame ↗',
  note: 'Free on desktop · Six endings',
  description: 'Start HYPERCHUTE in a garage above a laundromat. Negotiate your first deal and decide how much of your company to give up.',
  saves: 'Year One saves your progress in your browser. You’ll start a new life in the full game.',
}

export const PITCH: readonly LandingPanel[] = [
  {
    kicker: 'THE WORLD',
    art: 'prologue_garage',
    head: '2031',
    paras: [
      'The future runs on machines that belong to giants. You are a first-time founder in a rented garage above a laundromat, with a shuttle prototype hanging from the ceiling and one hundred percent of nothing.',
    ],
  },
  {
    kicker: 'THE GAME',
    art: 'world_roadshow',
    paras: [
      'Build three companies in one lifetime. Choose your partners, fight for board seats, and decide how much control to give up to make payroll. Twenty-five years after you begin, look back at who stayed and what survived.',
    ],
  },
]

export const CHAPTERS: readonly ChapterCard[] = [
  {
    kicker: 'CHAPTER ONE',
    name: 'HYPERCHUTE',
    art: 'world_first_drop',
    line: 'A railway in the sky. Autonomous shuttles hold station above each home and drop deliveries through a tube to the doorstep.',
  },
  {
    kicker: 'CHAPTER TWO',
    name: 'TELEPORT',
    art: 'cut_first_walk',
    line: 'Walk on the Moon from a room on Earth. Relay satellites cut the delay to 2.6 seconds, and what you say about those seconds decides who stays on your board.',
  },
  {
    kicker: 'CHAPTER THREE',
    name: 'SKYLINE',
    art: 'cut_s_year_two_night',
    line: 'A space elevator that combines everything you built in logistics and space systems. Nations, unions, and your own investors fight over who gets access first.',
  },
]

const openingScene = HYPERCHUTE.scenes.find((s) => s.id === HYPERCHUTE.entry)!
export const CLIFFHANGER = {
  kicker: 'THE FIRST SCENE',
  sceneId: openingScene.id,
  demo: {
    speakerName: 'Mrs. Delgado',
    speakerRole: 'Landlady — Sudz & Spin',
    leadIn: openingScene.leadIn ?? '',
    prose: openingScene.prose,
    choices: openingScene.choices.map((c) => c.label),
  },
}

export const FEATURES: readonly LandingPanel[] = [
  {
    kicker: 'THE BIOGRAPHY',
    glyph: '◆',
    head: 'THE WORLD REMEMBERS',
    art: null,
    paras: [
      'Companies die and the story keeps going. The investor you burned in chapter one blocks a door in chapter three.',
    ],
    cast: true,
  },
  {
    kicker: 'THE ENGINE',
    glyph: '■',
    head: 'EVERY CHOICE COSTS',
    art: null,
    paras: [
      'Money, stress, and reputation move with every decision. A cheap lie saves the week and loses the boardroom a year later.',
    ],
    pills: [
      { t: '+ $10,000', k: 'good' },
      { t: '+ STRESS', k: 'bad' },
      { t: 'RUNWAY 31 WKS', k: 'dim' },
      { t: 'CRED +1', k: 'good' },
    ],
  },
  {
    kicker: 'THE COVENANT',
    glyph: '▲',
    head: 'NOTHING CAN BE UNDONE',
    art: null,
    paras: [
      'In the full game, you live one founder’s life across three companies. Every decision stays on your record.',
    ],
    sig: { label: 'FOUNDER OF RECORD', value: '2031 — 2056' },
  },
]

export const RECORD: LandingPanel = {
  kicker: 'THE COMMUNITY',
  art: 'world_legend_clip',
  head: 'THE LEDGER',
  paras: [
    'Compare endings on the public ledger. The decision percentages combine human players with one million simulated founder lives.',
  ],
}

export const FINALE: LandingPanel = {
  kicker: 'THE PAPERS ARE WAITING',
  art: 'world_signing',
  head: 'OUT NOW',
  paras: [
    'Play Year One free in your browser. No wallet, sign-up or download needed.',
    PASSKEY_FIRST ? 'Continue with a passkey and a one-time $20 payment through Whop. Your choices carry over.' :
    'To keep playing after Year One, connect a wallet and pay $20 USDC once on Base. Your choices carry over.',
  ],
}

export const PRICE_CHIP = PASSKEY_FIRST ? 'YEAR ONE FREE · $20 USD' : 'YEAR ONE FREE · $20 USDC'
export const GUARANTEE_LABEL = PASSKEY_FIRST ? 'NO SIGN-UP UP FRONT' : 'NO WALLET UP FRONT'
export const GUARANTEE =
  'Unlock the rest of the game before Year Two or your next company, whichever comes first. Wallets on the $FATE or Bureaucrats snapshot can claim one free filing. All on-chain payments are final.'

export const CTA_LABEL = 'Play Year One free →'

export const COVENANT = [
  'Fate gives you one life.',
  'Your decisions are immutable.',
  'Nothing can be undone.',
]

export const EN_LANDING: LandingCopy = {
  hero: HERO,
  pitch: PITCH,
  chapters: CHAPTERS,
  cliffhanger: CLIFFHANGER,
  features: FEATURES,
  record: RECORD,
  finale: FINALE,
  priceChip: PRICE_CHIP,
  guaranteeLabel: GUARANTEE_LABEL,
  guarantee: GUARANTEE,
  ctaLabel: CTA_LABEL,
  covenant: COVENANT,
  ui: {
    effects: { equity: 'equity', stress: 'stress', reputation: 'cred' },
    odds: {
      kicker: 'THE MACHINE RECORD',
      headBefore: '',
      headAfter: ' simulated founder lives.',
      labels: [
        'went bankrupt at Hyperchute',
        'were removed by their own boards',
        'took Hyperchute public',
        'took all three companies to the top',
      ],
      body: 'Simulated across eight automated founder policies on the current rules. The ledger marks human founders with ✍ and simulated founders with ◉.',
    },
    ledgerLink: 'OPEN THE FOUNDERS’ LEDGER ↗',
    signatureJoin: ' of founders ',
    footer: 'STUDIO BUXOR',
    meta: {
      title: 'FATE, INC. — The Immutable Founder Saga',
      description:
        'A narrative adventure crossed with a startup founder sim. Three companies. One life. Look back 25 years after your first decision.',
      ogDescription:
        'One life. Three companies. Every scar carries forward. A sci-fi founder epic where your decisions are immutable.',
      twitterDescription: 'One life. Three companies. Every scar carries forward.',
    },
  },
}

export const LANDING_BACKDROPS = {
  hero: 'world_four_minutes',
  garage: 'prologue_garage',
  demo: openingScene.speaker ?? 'marisol',
  odds: 'cut_s_empty_chair',
  ledger: 'cut_s_unmask',
  finale: 'cut_s_flag',
}

export const LANDING_ART: readonly string[] = [
  ...Object.values(LANDING_BACKDROPS),
  ...HERO_ART,
  ...[...PITCH, ...FEATURES, RECORD, FINALE].map((p) => p.art),
  ...CHAPTERS.map((c) => c.art),
].filter((a): a is string => !!a)
