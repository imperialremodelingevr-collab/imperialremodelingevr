import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import { UI } from '../i18n/privacy'
import { getConsent, saveConsent } from '../utils/consent'

// Aviso de consentimiento: aceptar y rechazar tienen el mismo peso visual, nada viene marcado de antemano,
// analitica y marketing van por separado y todo queda apagado hasta que el visitante elige.
export default function ConsentBanner() {
  const { lang } = useLanguage()
  const u = UI[lang] || UI.en
  const [open, setOpen] = useState(() => getConsent() === null)
  const [detail, setDetail] = useState(false)
  const [analytics, setAnalytics] = useState(false)
  const [marketing, setMarketing] = useState(false)
  const first = useRef(null)

  useEffect(() => {
    const show = () => {
      const c = getConsent()
      setAnalytics(c?.analytics === true)
      setMarketing(c?.marketing === true)
      setDetail(true)
      setOpen(true)
    }
    window.addEventListener('imp-consent-open', show)
    return () => window.removeEventListener('imp-consent-open', show)
  }, [])

  useEffect(() => {
    if (open && first.current) first.current.focus({ preventScroll: true })
  }, [open, detail])

  if (!open) return null

  const decide = (a, m) => {
    saveConsent({ analytics: a, marketing: m }, lang)
    setOpen(false)
    setDetail(false)
  }

  return (
    <div className="consent" role="dialog" aria-modal="false" aria-labelledby="consent-title" lang={lang}>
      <div className="consent-body">
        <h2 id="consent-title">{u.cTitle}</h2>
        <p>
          {u.cText} <Link to="/privacy">{u.cLink}</Link>
        </p>
        {detail && (
          <div className="consent-opts">
            <label className="consent-opt">
              <input type="checkbox" checked disabled />
              <span>
                <b>{u.cNecessary}</b>
                <small>{u.cNecessaryD}</small>
              </span>
            </label>
            <label className="consent-opt">
              <input type="checkbox" checked={analytics} onChange={(e) => setAnalytics(e.target.checked)} />
              <span>
                <b>{u.cAnalytics}</b>
                <small>{u.cAnalyticsD}</small>
              </span>
            </label>
            <label className="consent-opt">
              <input type="checkbox" checked={marketing} onChange={(e) => setMarketing(e.target.checked)} />
              <span>
                <b>{u.cMarketing}</b>
                <small>{u.cMarketingD}</small>
              </span>
            </label>
          </div>
        )}
        <div className="consent-btns">
          <button type="button" className="consent-btn" ref={first} onClick={() => decide(false, false)}>
            {u.cReject}
          </button>
          <button type="button" className="consent-btn" onClick={() => decide(true, true)}>
            {u.cAccept}
          </button>
          {detail ? (
            <button type="button" className="consent-btn" onClick={() => decide(analytics, marketing)}>
              {u.cSave}
            </button>
          ) : (
            <button type="button" className="consent-btn" onClick={() => setDetail(true)}>
              {u.cCustomize}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
