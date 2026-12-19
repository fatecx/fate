/** Shared CORS + method guard for Vercel API routes. */
import { ALLOWED_ORIGINS, DEV_ORIGINS } from '../src/shared/config'

export function allowedOrigins(): string[] {
  return process.env.VERCEL_ENV === 'production'
    ? [...ALLOWED_ORIGINS]
    : [...ALLOWED_ORIGINS, ...DEV_ORIGINS]
}

export function allowedRpIds(): string[] {
  return process.env.VERCEL_ENV === 'production' ? ['fate.cx'] : ['fate.cx', 'localhost']
}

/** Returns true if the response has already been ended (OPTIONS or wrong method). */
export function applyCors(req: any, res: any): boolean {
  res.setHeader('Cache-Control', 'no-store')
  res.setHeader('Vary', 'Origin')
  const origin = typeof req.headers?.origin === 'string' ? req.headers.origin : ''
  if (origin && allowedOrigins().includes(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin)
  }
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
  if (req.method === 'OPTIONS') {
    res.status(204).end()
    return true
  }
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'POST only' })
    return true
  }
  return false
}
