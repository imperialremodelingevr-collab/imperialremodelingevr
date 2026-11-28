// Utilidades compartidas por las funciones de /api (el guion bajo evita que Vercel las publique como ruta).
import crypto from 'node:crypto'

export const ALLOWED = new Set(
  ['https://www.imperialremodelingevr.com', 'https://imperialremodelingevr.com']
    .concat((process.env.ALLOWED_ORIGINS || '').split(',').map((x) => x.trim()).filter(Boolean)),
)

export function originOk(req) {
  const origin = req.headers.origin
  return !origin || ALLOWED.has(origin) || /^https:\/\/[a-z0-9-]+\.vercel\.app$/.test(origin)
}

export function clientIp(req) {
  const xf = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim()
  return xf || req.socket?.remoteAddress || 'unknown'
}

// Huella irreversible (con sal) para registros y logs: nunca guardamos la IP en claro.
export function fingerprint(value) {
  const salt = process.env.CONSENT_SALT || 'imperial-remodeling-evr'
  return crypto.createHash('sha256').update(salt + '|' + String(value)).digest('hex').slice(0, 32)
}
export const ipTag = (req) => fingerprint(clientIp(req)).slice(0, 12)

export const oneLine = (v, max) => String(v ?? '').replace(/[\u0000-\u001f\u007f]+/g, ' ').trim().slice(0, max)
export const text = (v, max) => String(v ?? '').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, '').trim().slice(0, max)
export const escapeHtml = (value) =>
  String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;')

export function makeLimiter(windowMs, max) {
  const hits = new Map()
  return (ip) => {
    const now = Date.now()
    for (const [k, v] of hits) if (now - v.t > windowMs) hits.delete(k)
    const cur = hits.get(ip)
    if (!cur) {
      hits.set(ip, { t: now, n: 1 })
      return false
    }
    cur.n += 1
    return cur.n > max
  }
}

// Almacen duradero OPCIONAL (Upstash Redis por REST). Sin las variables, el registro queda solo en los logs de Vercel.
// EX = segundos de vida: el registro se BORRA SOLO al vencer (retencion automatica).
export async function storeRecord(key, value, ttlSeconds) {
  const url = process.env.UPSTASH_REDIS_REST_URL
  const token = process.env.UPSTASH_REDIS_REST_TOKEN
  if (!url || !token) return false
  try {
    const r = await fetch(url, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(['SET', key, JSON.stringify(value), 'EX', ttlSeconds]),
    })
    return r.ok
  } catch {
    return false
  }
}

export const THREE_YEARS = 3 * 365 * 24 * 3600
