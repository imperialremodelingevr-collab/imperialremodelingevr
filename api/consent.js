import { THREE_YEARS, clientIp, fingerprint, makeLimiter, oneLine, originOk, storeRecord } from './_shared.js'

// Comprobante de consentimiento: quien (ID aleatorio + huella de IP), cuando, que eligio y con que version del aviso.
// No recibe nombre, correo ni teléfono.
const limited = makeLimiter(10 * 60 * 1000, 30)
const ID_RE = /^[A-Za-z0-9-]{8,64}$/
const POLICY_RE = /^\d{4}-\d{2}-\d{2}$/

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store')
  res.setHeader('X-Content-Type-Options', 'nosniff')
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ error: 'Method not allowed' })
  }
  if (!originOk(req)) return res.status(403).json({ error: 'Forbidden' })
  if (!String(req.headers['content-type'] || '').startsWith('application/json')) return res.status(415).json({ error: 'Unsupported media type' })
  if (limited(clientIp(req))) return res.status(429).json({ error: 'Too many requests' })

  const b = req.body && typeof req.body === 'object' ? req.body : {}
  const id = oneLine(b.id, 64)
  const policy = oneLine(b.policy, 10)
  const ts = Date.parse(b.ts)
  if (!ID_RE.test(id) || !POLICY_RE.test(policy) || !Number.isFinite(ts) || typeof b.analytics !== 'boolean' || typeof b.marketing !== 'boolean') {
    return res.status(400).json({ error: 'Invalid fields' })
  }
  const rec = {
    type: 'consent',
    id,
    receivedAt: new Date().toISOString(),
    choiceAt: new Date(ts).toISOString(),
    policy,
    analytics: b.analytics,
    marketing: b.marketing,
    lang: b.lang === 'es' ? 'es' : 'en',
    ipHash: fingerprint(clientIp(req)),
  }
  console.log('[consent]', JSON.stringify(rec))
  const stored = await storeRecord(`consent:${id}:${rec.receivedAt}`, rec, THREE_YEARS)
  return res.status(200).json({ ok: true, stored })
}
