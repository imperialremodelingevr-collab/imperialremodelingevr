import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useT } from '../hooks/useT'
import './HeroScroll.css'

/**
 * Portada: video real de una casa remodelada que ocupa todo el fondo.
 * Al hacer scroll, el video AVANZA con el desplazamiento: la portada se queda
 * fija mientras el usuario baja y el video continua frame por frame.
 * Al terminar el recorrido, la pagina sigue normal (servicios, galeria, etc.).
 */
const SCROLL_HEIGHT = '340svh' // alto total de la zona de scroll (ajustable)
const SMOOTH = 0.18 // suavizado del avance (0 = sin suavizado)

const clamp = (v, a, b) => Math.min(b, Math.max(a, v))

export default function Hero() {
  const { t } = useT()
  const navigate = useNavigate()
  const wrapRef = useRef(null)
  const videoRef = useRef(null)
  const fillRef = useRef(null)
  const handleRef = useRef(null)
  const trackRef = useRef(null)
  const [ready, setReady] = useState(false)

  const reduce = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches

  useEffect(() => {
    const v = videoRef.current
    const wrap = wrapRef.current
    if (!v || !wrap) return
    v.muted = true
    v.pause()

    let raf = 0
    let cur = 0 // posicion suavizada del video (segundos)
    let lastP = -1

    // Progreso 0..1 segun cuanto se ha desplazado la zona de la portada
    const scrollProgress = () => {
      const total = wrap.offsetHeight - window.innerHeight
      if (total <= 0) return 0
      return clamp(-wrap.getBoundingClientRect().top / total, 0, 1)
    }

    const tick = () => {
      raf = requestAnimationFrame(tick)
      const dur = v.duration
      if (!dur || Number.isNaN(dur)) return

      if (!reduce) {
        const target = scrollProgress() * dur
        cur = SMOOTH > 0 ? cur + (target - cur) * SMOOTH : target
        if (Math.abs(target - cur) < 0.01) cur = target
        if (!v.seeking && Math.abs(v.currentTime - cur) > 0.03) v.currentTime = cur
      }

      const p = clamp(v.currentTime / dur, 0, 1)
      if (Math.abs(p - lastP) > 0.001) {
        lastP = p
        if (fillRef.current) fillRef.current.style.width = p * 100 + '%'
        if (handleRef.current) handleRef.current.style.left = p * 100 + '%'
        if (trackRef.current) trackRef.current.setAttribute('aria-valuenow', String(Math.round(p * 100)))
      }
    }

    const onMeta = () => {
      setReady(true)
      v.currentTime = 0
    }
    if (v.readyState >= 1) onMeta()
    v.addEventListener('loadedmetadata', onMeta)

    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      v.removeEventListener('loadedmetadata', onMeta)
    }
  }, [reduce])

  return (
    <div
      className="hv-wrap"
      ref={wrapRef}
      style={reduce ? undefined : { height: SCROLL_HEIGHT }}
    >
      <section className="hero hero-v2 real" id="top">
        <div className="hv-cam">
          <video
            ref={videoRef}
            className={'hv-video' + (ready ? ' ready' : '')}
            muted
            playsInline
            preload="auto"
            poster="/videos/hero-evr.jpg"
            aria-hidden="true"
          >
            <source src="/videos/hero-evr.mp4" type="video/mp4" />
          </video>
        </div>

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
