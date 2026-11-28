import fs from 'fs'
import path from 'path'
import { Resend } from 'resend'
import { THREE_YEARS, fingerprint, ipTag, storeRecord } from './_shared.js'

const resend = new Resend(process.env.RESEND_API_KEY)

// ---- Seguridad del formulario -------------------------------------------------
const MAX = { name: 80, email: 120, phone: 30, service: 40, message: 2000, lang: 2 }
const SERVICES = ['Kitchen', 'Bathroom', 'Epoxy', 'Electrical', 'Plumbing', 'Painting', 'Other']
const EMAIL_RE = /^[^\s@<>"',;:]+@[^\s@<>"',;:]+\.[^\s@<>"',;:]{2,}$/
const PHONE_RE = /^[0-9+()\-.\s]{7,30}$/
// Orígenes permitidos (producción + vista previa de Vercel). Se pueden añadir más con ALLOWED_ORIGINS="https://a.com,https://b.com"
const ALLOWED = new Set(
  ['https://www.imperialremodelingevr.com', 'https://imperialremodelingevr.com']
    .concat((process.env.ALLOWED_ORIGINS || '').split(',').map((x) => x.trim()).filter(Boolean)),
)
// Límite de peticiones por IP (por instancia; para un límite global usa también Vercel Firewall > Rate limiting)
const WINDOW_MS = 10 * 60 * 1000
const MAX_PER_WINDOW = 5
const hits = new Map()

function clientIp(req) {
  const xf = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim()
  return xf || req.socket?.remoteAddress || 'unknown'
}

function rateLimited(ip) {
  const now = Date.now()
  for (const [k, v] of hits) if (now - v.t > WINDOW_MS) hits.delete(k)
  const cur = hits.get(ip)
  if (!cur) {
    hits.set(ip, { t: now, n: 1 })
    return false
  }
  cur.n += 1
  return cur.n > MAX_PER_WINDOW
}

// Quita saltos de línea y caracteres de control (evita inyección en asuntos de correo y logs)
const oneLine = (v, max) => String(v ?? '').replace(/[\u0000-\u001f\u007f]+/g, ' ').trim().slice(0, max)
const text = (v, max) => String(v ?? '').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, '').trim().slice(0, max)

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function buildEmailLogoHtml(logoBase64) {
  return logoBase64
    ? `<img src="${logoBase64}" height="70" style="display:block; margin: 0 auto;" />`
    : `<span style="font-family: Arial; font-size: 24px; font-weight: 700; color: #FFFFFF; letter-spacing: 4px;">IMPERIAL REMODELING EVR</span>`
}

function buildConfirmationEmail({ nombre, servicio, mensaje, lang, logoHtml }) {
  if (lang === 'es') {
    return {
      subject: 'Recibimos tu mensaje — Imperial Remodeling EVR',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; color: #0D1B3D;">
          <div style="background: #B22234; padding: 20px; text-align: center;">
            ${logoHtml}
          </div>
          <div style="padding: 32px;">
            <h2 style="color: #0D1B3D;">Hola ${nombre},</h2>
            <p style="font-size: 16px; line-height: 1.6;">
              Gracias por contactar a <strong>Imperial Remodeling EVR</strong>.
              Hemos recibido tu mensaje y nuestro equipo se pondrá en contacto
              contigo dentro de las próximas <strong>24 horas</strong>.
            </p>
            <div style="background: #f5f5f0; border-left: 4px solid #B22234; padding: 16px; margin: 24px 0;">
              <p style="margin: 0;"><strong>Servicio solicitado:</strong> ${servicio}</p>
              <p style="margin: 8px 0 0;"><strong>Tu mensaje:</strong> ${mensaje}</p>
            </div>
            <p style="font-size: 16px; line-height: 1.6;">
              Si tienes alguna pregunta urgente, no dudes en llamarnos directamente:
            </p>
            <div style="text-align: center; margin: 24px 0;">
              <a href="tel:2145171951" style="background: #B22234; color: white;
                 padding: 14px 32px; text-decoration: none; font-size: 18px;
                 font-weight: bold; border-radius: 4px;">
                📞 214-517-1951
              </a>
            </div>
            <p style="color: #666; font-size: 14px;">
              Compromiso · Honestidad · Transparencia · Rapidez
            </p>
          </div>
          <div style="background: #0D1B3D; padding: 16px; text-align: center; color: #C8A951; font-size: 12px;">
            Imperial Remodeling, LLC · Dallas / Fort Worth, TX · imperialremodelingevr.com
          </div>
        </div>
      `,
    }
  }

  return {
    subject: 'We received your message — Imperial Remodeling EVR',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; color: #0D1B3D;">
        <div style="background: #B22234; padding: 20px; text-align: center;">
          ${logoHtml}
        </div>
        <div style="padding: 32px;">
          <h2 style="color: #0D1B3D;">Hi ${nombre},</h2>
          <p style="font-size: 16px; line-height: 1.6;">
            Thank you for contacting <strong>Imperial Remodeling EVR</strong>.
            We have received your message and our team will get in touch
            with you within the next <strong>24 hours</strong>.
          </p>
          <div style="background: #f5f5f0; border-left: 4px solid #B22234; padding: 16px; margin: 24px 0;">
            <p style="margin: 0;"><strong>Service requested:</strong> ${servicio}</p>
            <p style="margin: 8px 0 0;"><strong>Your message:</strong> ${mensaje}</p>
          </div>
          <p style="font-size: 16px; line-height: 1.6;">
            If you have any urgent questions, feel free to call us directly:
          </p>
          <div style="text-align: center; margin: 24px 0;">
            <a href="tel:2145171951" style="background: #B22234; color: white;
               padding: 14px 32px; text-decoration: none; font-size: 18px;
               font-weight: bold; border-radius: 4px;">
              📞 214-517-1951
            </a>
          </div>
          <p style="color: #666; font-size: 14px;">
            Commitment · Honesty · Transparency · Speed
          </p>
        </div>
        <div style="background: #0D1B3D; padding: 16px; text-align: center; color: #C8A951; font-size: 12px;">
          Imperial Remodeling, LLC · Dallas / Fort Worth, TX · imperialremodelingevr.com
        </div>
      </div>
    `,
  }
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store')
  res.setHeader('X-Content-Type-Options', 'nosniff')

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ error: 'Method not allowed' })
  }

  // Solo aceptamos peticiones que vengan de nuestro propio sitio (frena el uso desde otras páginas/scripts)
  const origin = req.headers.origin
  if (origin && !ALLOWED.has(origin) && !/^https:\/\/[a-z0-9-]+\.vercel\.app$/.test(origin)) {
    return res.status(403).json({ error: 'Forbidden' })
  }
  if (!String(req.headers['content-type'] || '').startsWith('application/json')) {
    return res.status(415).json({ error: 'Unsupported media type' })
  }

  if (rateLimited(clientIp(req))) {
    res.setHeader('Retry-After', String(Math.ceil(WINDOW_MS / 1000)))
    console.warn('[security] rate limit', { ip: ipTag(req) })
    return res.status(429).json({ error: 'Too many requests' })
  }

  if (!process.env.RESEND_API_KEY) {
    return res.status(503).json({ error: 'Email service not configured' })
  }

  if (!process.env.CONTACT_FROM_EMAIL || !process.env.CONTACT_TO_EMAIL) {
    return res.status(503).json({ error: 'Contact email addresses not configured' })
  }

  const body = req.body && typeof req.body === 'object' ? req.body : {}

  // Trampa para robots: el campo "website" está oculto para personas; si viene lleno, fingimos éxito y no enviamos nada
  if (body.website) {
    console.warn('[security] honeypot', { ip: ipTag(req) })
    return res.status(200).json({ success: true })
  }

  const name = oneLine(body.name, MAX.name)
  const email = oneLine(body.email, MAX.email).toLowerCase()
  const phone = oneLine(body.phone, MAX.phone)
  const service = oneLine(body.service, MAX.service)
  const message = text(body.message, MAX.message)
  const lang = body.lang === 'es' ? 'es' : 'en'
  const attribution = body.attribution && typeof body.attribution === 'object' ? body.attribution : {}
  const page = oneLine(body.page, 160)
  const ageOk = body.ageOk === true
  const marketingOk = body.marketingOk === true
  const policy = oneLine(body.policy, 10)

  if (!name || !email || !phone || !service || !message) {
    return res.status(400).json({ error: 'Missing required fields' })
  }
  // Menores: solo un adulto (o un padre/tutor) puede enviar el formulario
  if (!ageOk) {
    return res.status(400).json({ error: 'Adult confirmation required' })
  }
  if (!EMAIL_RE.test(email) || !PHONE_RE.test(phone) || !SERVICES.includes(service)) {
    console.warn('[security] validación fallida', { ip: ipTag(req) })
    return res.status(400).json({ error: 'Invalid fields' })
  }

  const consentAt = new Date().toISOString()
  if (marketingOk) {
    const rec = { type: 'marketing-optin', at: consentAt, policy, lang, emailHash: fingerprint(email), ipHash: fingerprint(clientIp(req)) }
    console.log('[consent]', JSON.stringify(rec))
    await storeRecord(`marketing:${rec.emailHash}:${consentAt}`, rec, THREE_YEARS)
  }

  const logoPath = path.join(process.cwd(), 'public', 'logo.png')
  let logoBase64 = ''
  try {
    const logoBuffer = fs.readFileSync(logoPath)
    logoBase64 = `data:image/png;base64,${logoBuffer.toString('base64')}`
  } catch (e) {
    logoBase64 = ''
  }
  const logoHtml = buildEmailLogoHtml(logoBase64)

  const nombre = escapeHtml(name)
  const correo = escapeHtml(email)
  const telefono = escapeHtml(phone)
  const servicio = escapeHtml(service)
  const mensaje = escapeHtml(message).replace(/\n/g, '<br>')
  // Fuente del contacto (para saber que plataforma trae clientes)
  const clip = (v) => escapeHtml(oneLine(typeof v === 'string' ? v : '', 160))
  let referrerHost = ''
  try {
    referrerHost = typeof attribution.referrer === 'string' && attribution.referrer ? new URL(attribution.referrer).hostname.replace(/^www\./, '') : ''
  } catch (e) {
    referrerHost = ''
  }
  const fuente = clip(attribution.utm_source || referrerHost || 'directo / desconocido')
  const medio = clip(attribution.utm_medium || '')
  const campana = clip(attribution.utm_campaign || '')
  const entrada = clip(attribution.landing || page || '')
  const confirmation = buildConfirmationEmail({ nombre, servicio, mensaje, lang, logoHtml })

  try {
    await Promise.all([
      resend.emails.send({
        from: process.env.CONTACT_FROM_EMAIL,
        to: process.env.CONTACT_TO_EMAIL,
        replyTo: email,
        subject: `Nuevo contacto: ${name} - ${service} (${fuente})`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; color: #0D1B3D;">
            <h2 style="color: #B22234; margin-bottom: 24px;">Nuevo contacto desde el sitio web</h2>
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 10px 0; font-weight: bold; width: 140px;">Nombre:</td>
                <td style="padding: 10px 0;">${nombre}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; font-weight: bold;">Email:</td>
                <td style="padding: 10px 0;"><a href="mailto:${correo}">${correo}</a></td>
              </tr>
              <tr>
                <td style="padding: 10px 0; font-weight: bold;">Teléfono:</td>
                <td style="padding: 10px 0;"><a href="tel:${telefono}">${telefono}</a></td>
              </tr>
              <tr>
                <td style="padding: 10px 0; font-weight: bold;">Servicio:</td>
                <td style="padding: 10px 0;">${servicio}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; font-weight: bold;">Fuente:</td>
                <td style="padding: 10px 0;">${fuente}${medio ? ' / ' + medio : ''}${campana ? ' / ' + campana : ''}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; font-weight: bold;">Entró por:</td>
                <td style="padding: 10px 0;">${entrada}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; font-weight: bold;">Mayor de 18:</td>
                <td style="padding: 10px 0;">Confirmado por quien envía (${consentAt})</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; font-weight: bold;">Marketing:</td>
                <td style="padding: 10px 0;">${marketingOk ? 'SÍ aceptó recibir ofertas (' + consentAt + ', aviso ' + escapeHtml(policy || 'n/d') + ')' : 'NO — solo contactar por esta solicitud'}</td>
              </tr>
            </table>
            <h3 style="margin-top: 28px; margin-bottom: 12px;">Mensaje:</h3>
            <p style="line-height: 1.6; background: #f5f5f0; padding: 16px; border-radius: 4px;">${mensaje}</p>
          </div>
        `,
      }),
      resend.emails.send({
        from: process.env.CONTACT_FROM_EMAIL,
        to: email,
        replyTo: process.env.CONTACT_TO_EMAIL,
        subject: confirmation.subject,
        html: confirmation.html,
      }),
    ])

    return res.status(200).json({ success: true })
  } catch (error) {
    console.error('Resend error:', error?.name || 'error', error?.statusCode || '')
    return res.status(500).json({ error: 'Failed to send email' })
  }
}
