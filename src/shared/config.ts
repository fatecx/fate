/** Shared runtime constants across browser, API functions, and scripts. */

export const BASE_CHAIN_ID = 8453
export const BASE_CHAIN_HEX = '0x2105'
export const DEFAULT_BASE_RPC = 'https://mainnet.base.org'

/** Native USDC on Base mainnet (6 decimals). */
export const BASE_USDC = '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913' as const

/**
 * Default Studio Buxor treasury Safe on Base.
 * Override anytime via VITE_TREASURY_ADDRESS (client) + FATE_TREASURY_ADDRESS (server).
 */
export const DEFAULT_TREASURY = '0x95FdE27DE0B617b019595D16ee1459ea76895568' as const

export const FILING_FEE_USDC = 20_000_000n
export const FILING_FEE_CENTS = 2000
export const FILING_FEE_LABEL = '$20'

export const ALLOWED_ORIGINS = ['https://fate.cx', 'https://www.fate.cx'] as const

export const DEV_ORIGINS = ['http://localhost:5173', 'http://localhost:4173', 'http://localhost:5183'] as const

/** The filing gate: players play free through the opening up to this scene. */
export const GATE_SCENE = 'h_tomas_terms'

export const STUDIO_NAME = 'Studio Buxor'
