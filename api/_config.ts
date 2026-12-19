/**
 * Shared API runtime constants (kept inside api/ with .js imports so Vercel's
 * Node ESM serverless packager always resolves them under /var/task/api/).
 */
export const BASE_CHAIN_ID = 8453
export const DEFAULT_BASE_RPC = 'https://mainnet.base.org'
export const BASE_USDC = '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913' as const
export const DEFAULT_TREASURY = '0x95FdE27DE0B617b019595D16ee1459ea76895568' as const
export const FILING_FEE_USDC = 20_000_000n
export const FILING_FEE_CENTS = 2000
export const ALLOWED_ORIGINS = ['https://fate.cx', 'https://www.fate.cx'] as const
export const DEV_ORIGINS = ['http://localhost:5173', 'http://localhost:4173', 'http://localhost:5183'] as const
