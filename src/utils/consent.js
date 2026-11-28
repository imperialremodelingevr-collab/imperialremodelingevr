// Consentimiento de privacidad (GDPR / ePrivacy / leyes de privacidad de EE. UU.).
// - Por defecto NADA opcional esta activo: ni analitica, ni marketing.
// - La decision se guarda en este navegador (quien, cuando, que, version de la politica) y se envia un comprobante a /api/consent.
// - Caduca a los 12 meses o cuando cambia la version de la politica: se vuelve a preguntar.
export const POLICY_VERSION = '2026-11-28'
const KEY = 'imp_consent'
const MAX_AGE = 365 * 24 * 3600 * 1000

function newId() {
  try {
    if (crypto?.randomUUID) return crypto.randomUUID()
  } catch {
    /* sigue */
  }
  return 'c' + Math.random().toString(36).slice(2) + Date.now().toString(36)
}

export function getConsent() {
  try {
    const c = JSON.parse(localStorage.getItem(KEY) || 'null')
    if (!c || c.policy !== POLICY_VERSION || !c.ts || Date.now() - Date.parse(c.ts) > MAX_AGE) return null
    return c
  } catch {
    return null
  }
}

export const hasAnalytics = () => getConsent()?.analytics === true
export const hasMarketing = () => getConsent()?.marketing === true

/** choices = { analytics: boolean, marketing: boolean } */
export function saveConsent(choices, lang = 'en') {
  const rec = {
    v: 1,
    id: getConsent()?.id || newId(),
    ts: new Date().toISOString(),
    policy: POLICY_VERSION,
    necessary: true,
    analytics: choices.analytics === true,
    marketing: choices.marketing === true,
  }
  try {
    localStorage.setItem(KEY, JSON.stringify(rec))
  } catch {
    /* sin almacenamiento: la decision vale solo en esta visita */
  }
  window.dispatchEvent(new CustomEvent('imp-consent', { detail: rec }))
  // Comprobante (quien acepto y cuando). No lleva nombre ni correo; el servidor guarda la IP solo como huella con sal.
  try {
    fetch('/api/consent', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: rec.id, ts: rec.ts, policy: rec.policy, analytics: rec.analytics, marketing: rec.marketing, lang }),
      keepalive: true,
    }).catch(() => {})
  } catch {
    /* ignorar */
  }
  return rec
}

export const openConsentSettings = () => window.dispatchEvent(new CustomEvent('imp-consent-open'))

/** Descarga de los datos que este sitio guarda en el navegador del usuario. */
export function exportLocalData() {
  const out = { exportedAt: new Date().toISOString(), site: 'imperialremodelingevr.com', data: {} }
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i)
      if (k && k.startsWith('imp_')) out.data[k] = JSON.parse(localStorage.getItem(k))
    }
  } catch {
    /* ignorar */
  }
  return out
}

/** Borra todo lo que el sitio guardo en el navegador (preferencias, atribucion, cookies de Google si las hubo). */
export function eraseLocalData() {
  try {
    Object.keys(localStorage)
      .filter((k) => k.startsWith('imp_'))
      .forEach((k) => localStorage.removeItem(k))
    sessionStorage.clear()
  } catch {
    /* ignorar */
  }
  eraseGoogleCookies()
  window.dispatchEvent(new CustomEvent('imp-consent', { detail: null }))
}

export function eraseGoogleCookies() {
  try {
    const host = location.hostname
    const parts = host.split('.')
    const domains = ['', host, '.' + host, parts.length > 2 ? '.' + parts.slice(-2).join('.') : '']
    document.cookie.split(';').forEach((c) => {
      const name = c.split('=')[0].trim()
      if (name === '_ga' || name.startsWith('_ga_') || name === '_gid' || name.startsWith('_gat') || name === '_gcl_au') {
        domains.forEach((d) => {
          document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${d ? '; domain=' + d : ''}`
        })
      }
    })
  } catch {
    /* ignorar */
  }
}
