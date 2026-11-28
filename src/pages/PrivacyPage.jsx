import { useState } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { POLICY, PRIVACY_DATE, UI } from '../i18n/privacy'
import { eraseLocalData, exportLocalData, getConsent, openConsentSettings } from '../utils/consent'

const TYPES = ['access', 'delete', 'correct', 'optout', 'other']

export default function PrivacyPage() {
  const { lang } = useLanguage()
  const p = POLICY[lang] || POLICY.en
  const u = UI[lang] || UI.en
  const [status, setStatus] = useState('idle')
  const [erased, setErased] = useState(false)
  const [form, setForm] = useState({ type: 'access', email: '', details: '', website: '' })
  const c = getConsent()

  const submit = async (e) => {
    e.preventDefault()
    if (status === 'sending') return
    setStatus('sending')
    try {
      const res = await fetch('/api/privacy-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, lang }),
      })
      if (!res.ok) throw new Error('fail')
      setStatus('ok')
      setForm({ type: 'access', email: '', details: '', website: '' })
    } catch {
      setStatus('error')
    }
  }

  const download = () => {
    const blob = new Blob([JSON.stringify(exportLocalData(), null, 2)], { type: 'application/json' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = 'imperial-remodeling-my-data.json'
    a.click()
    setTimeout(() => URL.revokeObjectURL(a.href), 2000)
  }

  return (
    <main className="privacy-page">
      <article>
        <h1>{p.title}</h1>
        <p className="privacy-date">
          {p.updated}: {PRIVACY_DATE[lang] || PRIVACY_DATE.en}
        </p>
        {p.sections.map(([h, paras]) => (
          <section key={h}>
            <h2>{h}</h2>
            {paras.length > 1 ? (
              <ul>
                {paras.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            ) : (
              <p>{paras[0]}</p>
            )}
          </section>
        ))}

        <section className="privacy-box">
          <h2>{p.deviceTitle}</h2>
          <p>
            {p.deviceCurrent}:{' '}
            {c ? `${p.on}: ${c.analytics ? p.yes : p.no} · ${p.mk}: ${c.marketing ? p.yes : p.no} (${new Date(c.ts).toLocaleDateString(lang === 'es' ? 'es-US' : 'en-US')})` : p.none}
          </p>
          <div className="privacy-btns">
            <button type="button" className="consent-btn" onClick={openConsentSettings}>
              {u.fPrefs}
            </button>
            <button type="button" className="consent-btn" onClick={download}>
              {p.deviceDownload}
            </button>
            <button
              type="button"
              className="consent-btn"
              onClick={() => {
                eraseLocalData()
                setErased(true)
              }}
            >
              {p.deviceErase}
            </button>
          </div>
          {erased && <p role="status">{p.deviceErased}</p>}
        </section>

        <section className="privacy-box" id="request">
          <h2>{p.reqTitle}</h2>
          <form onSubmit={submit}>
            <label>
              {p.reqType}
              <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
                {TYPES.map((k) => (
                  <option key={k} value={k}>
                    {p.reqTypes[k]}
                  </option>
                ))}
              </select>
            </label>
            <label>
              {p.reqEmail}
              <input type="email" required maxLength={120} autoComplete="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            </label>
            <label>
              {p.reqDetails}
              <textarea rows={3} maxLength={1000} value={form.details} onChange={(e) => setForm({ ...form, details: e.target.value })} />
            </label>
            <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: 1, height: 1 }} value={form.website} onChange={(e) => setForm({ ...form, website: e.target.value })} />
            <small>{p.reqHint}</small>
            <button type="submit" className="consent-btn" disabled={status === 'sending'}>
              {status === 'sending' ? p.reqSending : p.reqSend}
            </button>
            {status === 'ok' && <p role="status">{p.reqOk}</p>}
            {status === 'error' && <p role="alert">{p.reqErr}</p>}
          </form>
        </section>
      </article>
    </main>
  )
}
