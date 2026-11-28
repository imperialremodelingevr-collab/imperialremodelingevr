import { Resend } from 'resend'
import { clientIp, escapeHtml, ipTag, makeLimiter, oneLine, originOk, text } from './_shared.js'

// Solicitudes de privacidad: acceso/copia, borrado, correccion, baja de marketing.
// Se avisa al duenio y se acusa recibo al solicitante. La identidad se confirma por correo antes de entregar o borrar nada.
const limited = makeLimiter(60 * 60 * 1000, 4)
const EMAIL_RE = /^[^\s@<>"',;:]+@[^\s@<>"',;:]+\.[^\s@<>"',;:]{2,}$/
const TYPES = { access: 'Copia / acceso a mis datos', delete: 'Borrar todos mis datos', correct: 'Corregir mis datos', optout: 'Baja de marketing', other: 'Otra solicitud' }

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store')
  res.setHeader('X-Content-Type-Options', 'nosniff')
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ error: 'Method not allowed' })
  }
  if (!originOk(req)) return res.status(403).json({ error: 'Forbidden' })
  if (!String(req.headers['content-type'] || '').startsWith('application/json')) return res.status(415).json({ error: 'Unsupported media type' })
  if (limited(clientIp(req))) {
    res.setHeader('Retry-After', '3600')
    return res.status(429).json({ error: 'Too many requests' })
  }
  if (!process.env.RESEND_API_KEY || !process.env.CONTACT_FROM_EMAIL || !process.env.CONTACT_TO_EMAIL) {
    return res.status(503).json({ error: 'Email service not configured' })
  }
  const b = req.body && typeof req.body === 'object' ? req.body : {}
  if (b.website) return res.status(200).json({ success: true })
  const email = oneLine(b.email, 120).toLowerCase()
  const type = Object.keys(TYPES).includes(b.type) ? b.type : ''
  const details = text(b.details, 1000)
  const lang = b.lang === 'es' ? 'es' : 'en'
  if (!EMAIL_RE.test(email) || !type) return res.status(400).json({ error: 'Invalid fields' })

  const resend = new Resend(process.env.RESEND_API_KEY)
  const when = new Date().toISOString()
  console.log('[privacy-request]', JSON.stringify({ type, at: when, ip: ipTag(req) }))
  try {
    await Promise.all([
      resend.emails.send({
        from: process.env.CONTACT_FROM_EMAIL,
        to: process.env.CONTACT_TO_EMAIL,
        replyTo: email,
        subject: `Solicitud de privacidad: ${TYPES[type]}`,
        html: `<div style="font-family: Arial, sans-serif; max-width: 600px;"><h2>Solicitud de privacidad</h2><p><b>Tipo:</b> ${escapeHtml(TYPES[type])}</p><p><b>Correo:</b> ${escapeHtml(email)}</p><p><b>Recibida:</b> ${when}</p><p><b>Detalles:</b><br>${escapeHtml(details).replace(/\n/g, '<br>') || '—'}</p><p style="color:#555">Plazo de respuesta: 30 días. Confirma la identidad respondiendo a este correo antes de entregar o borrar datos.</p></div>`,
      }),
      resend.emails.send({
        from: process.env.CONTACT_FROM_EMAIL,
        to: email,
        replyTo: process.env.CONTACT_TO_EMAIL,
        subject: lang === 'es' ? 'Recibimos tu solicitud de privacidad' : 'We received your privacy request',
        html:
          lang === 'es'
            ? '<div style="font-family: Arial, sans-serif; max-width: 600px;"><p>Recibimos tu solicitud. Te responderemos en un máximo de 30 días y primero te pediremos que confirmes que eres tú. Si no hiciste esta solicitud, ignora este correo.</p><p>Imperial Remodeling EVR</p></div>'
            : '<div style="font-family: Arial, sans-serif; max-width: 600px;"><p>We received your request. We will reply within 30 days and will first ask you to confirm it is you. If you did not make this request, please ignore this email.</p><p>Imperial Remodeling EVR</p></div>',
      }),
    ])
    return res.status(200).json({ success: true })
  } catch (error) {
    console.error('Resend error:', error?.name || 'error', error?.statusCode || '')
    return res.status(500).json({ error: 'Failed to send' })
  }
}
