import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { useT } from '../hooks/useT'
import './HeroScroll.css'

/**
 * Portada: el video es el fondo global del sitio (SiteVideo). Aqui solo van
 * el texto, los botones y la barra que muestra el avance del recorrido.
 */
const SCROLL_HEIGHT = '340svh' // alto total de la zona de scroll (ajustable)

const clamp = (v, a, b) => Math.min(b, Math.max(a, v))

export default function Hero() {
  const { t } = useT()
  const navigate = useNavigate()
  const wrapRef = useRef(null)
  const fillRef = useRef(null)
  const handleRef = useRef(null)
  const trackRef = useRef(null)

  const reduce = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches

  useEffect(() => {
    const wrap = wrapRef.current
    if (!wrap) return
    let raf = 0
    let lastP = -1

    const tick = () => {
      raf = requestAnimationFrame(tick)
      const total = wrap.offsetHeight - window.innerHeight
      const p = total <= 0 ? 0 : clamp(-wrap.getBoundingClientRect().top / total, 0, 1)
      if (Math.abs(p - lastP) > 0.001) {
        lastP = p
        if (fillRef.current) fillRef.current.style.width = p * 100 + '%'
        if (handleRef.current) handleRef.current.style.left = p * 100 + '%'
        if (trackRef.current) trackRef.current.setAttribute('aria-valuenow', String(Math.round(p * 100)))
      }
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [reduce])

  return (
    <div
      className="hv-wrap"
      ref={wrapRef}
      style={reduce ? undefined : { height: SCROLL_HEIGHT }}
    >
      <section className="hero hero-v2 real" id="top">
        <div className="hv-veil on" />
        <div className="hv-grain" aria-hidden="true" />

        <div className="hv-content on">
          <h1 className="hv-logo-wrap">
            <img className="hv-logo" src="/images/logo-imperial-dark.png" alt="Imperial Remodeling EVR" />
          </h1>
          <div className="hv-cta">
            <button type="button" className="btn-primary" onClick={() => navigate('/contact')}>
              <span>{t('freeEstimate')}</span>
            </button>
            <button type="button" className="btn-secondary" onClick={() => navigate('/gallery')}>
              <span>{t('ctaWork')}</span>
            </button>
          </div>
        </div>

        <div className="hv-timeline">
          <span className="hv-lbl">{t('hvWalk')}</span>
          <div
            ref={trackRef}
            className="hv-track"
            role="progressbar"
            aria-label={t('hvTimeline')}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={0}
          >
            <span className="hv-fill" ref={fillRef} />
            <span className="hv-handle" ref={handleRef} />
          </div>
          <span className="hv-lbl hv-scroll-hint">↓</span>
        </div>
      </section>
    </div>
  )
}
