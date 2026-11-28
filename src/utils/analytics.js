// Medicion: de donde llegan los clientes y que hacen. TODO esto esta BLOQUEADO hasta que el visitante acepte la analitica
// (ver utils/consent.js). Sin aceptacion no se guarda nada ni se carga ningun script de terceros.
// - Atribucion propia (UTM / referencia): se guarda con consentimiento y viaja con el formulario.
// - Google Analytics 4 es OPCIONAL: solo se activa si el build trae VITE_GA_ID (ej. G-XXXXXXXXXX) y el visitante acepto.
import { hasAnalytics, hasMarketing, eraseGoogleCookies } from './consent'
const GA_ID = import.meta.env.VITE_GA_ID
const KEY = 'imp_attr'
const MAX_AGE = 30 * 24 * 3600 * 1000
const PARAMS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'gclid', 'fbclid']

export function captureAttribution() {
  if (!hasAnalytics()) return
  try {
    const old = JSON.parse(localStorage.getItem(KEY) || 'null')
    const p = new URLSearchParams(location.search)
    const hasNew = PARAMS.some((k) => p.get(k))
    if (old && Date.now() - old.t < MAX_AGE && !hasNew) return
    const d = { t: Date.now(), landing: location.pathname, referrer: document.referrer || '' }
    PARAMS.forEach((k) => p.get(k) && (d[k] = p.get(k).slice(0, 120)))
    localStorage.setItem(KEY, JSON.stringify(d))
  } catch {
    /* sin almacenamiento: no pasa nada */
  }
}

export function getAttribution() {
  if (!hasAnalytics()) return {}
  try {
    const d = JSON.parse(localStorage.getItem(KEY) || 'null')
    if (!d) return {}
    const { t, ...rest } = d
    return rest
  } catch {
    return {}
  }
}

export function initAnalytics() {
  if (!GA_ID || !hasAnalytics()) return
  window['ga-disable-' + GA_ID] = false
  if (window.gtag) {
    window.gtag('consent', 'update', { analytics_storage: 'granted', ad_storage: hasMarketing() ? 'granted' : 'denied', ad_user_data: hasMarketing() ? 'granted' : 'denied', ad_personalization: hasMarketing() ? 'granted' : 'denied' })
    return
  }
  window.dataLayer = window.dataLayer || []
  window.gtag = function () {
    window.dataLayer.push(arguments)
  }
  // Modo de consentimiento: todo denegado por defecto; solo se concede lo que el visitante acepto
  window.gtag('consent', 'default', { analytics_storage: 'granted', ad_storage: hasMarketing() ? 'granted' : 'denied', ad_user_data: hasMarketing() ? 'granted' : 'denied', ad_personalization: hasMarketing() ? 'granted' : 'denied' })
  // El script de Google se pide DESPUÉS de que la página cargó y el navegador está libre (no compite con el contenido)
  const load = () => {
    const s = document.createElement('script')
    s.async = true
    s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`
    document.head.appendChild(s)
  }
  const later = () => ('requestIdleCallback' in window ? window.requestIdleCallback(load, { timeout: 4000 }) : setTimeout(load, 2000))
  if (document.readyState === 'complete') later()
  else window.addEventListener('load', later, { once: true })
  window.gtag('js', new Date())
  window.gtag('config', GA_ID, { anonymize_ip: true, send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false })
}

/** Si el visitante retira el consentimiento: se apaga Google, se borran sus cookies y la atribucion guardada. */
export function stopAnalytics() {
  if (GA_ID) window['ga-disable-' + GA_ID] = true
  if (window.gtag) window.gtag('consent', 'update', { analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' })
  eraseGoogleCookies()
  try {
    localStorage.removeItem(KEY)
  } catch {
    /* ignorar */
  }
}

export function track(name, params = {}) {
  try {
    if (window.gtag && hasAnalytics()) window.gtag('event', name, params)
  } catch {
    /* ignorar */
  }
}

/** Clics importantes (llamar, WhatsApp, correo, botones de cita) sin tocar cada boton. */
export function installClickTracking() {
  const onClick = (e) => {
    const el = e.target.closest && e.target.closest('a,button')
    if (!el) return
    const h = el.getAttribute('href') || ''
    if (h.startsWith('tel:')) track('click_call', { page: location.pathname })
    else if (h.includes('wa.me')) track('click_whatsapp', { page: location.pathname })
    else if (h.startsWith('mailto:')) track('click_email', { page: location.pathname })
    else if (el.classList.contains('btn-primary')) track('cta_click', { label: (el.textContent || '').trim().slice(0, 40), page: location.pathname })
  }
  document.addEventListener('click', onClick)
  return () => document.removeEventListener('click', onClick)
}
