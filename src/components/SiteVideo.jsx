import { useEffect, useRef } from 'react'
import './SiteVideo.css'

/**
 * Video unico de fondo para TODO el sitio. Vive en App (no se desmonta al cambiar
 * de pagina), asi el video continua entre servicios, galeria, proyectos, about y contacto.
 * - Avanza lento con el scroll de toda la web.
 * - Empieza difuminado y casi invisible; al bajar se va enfocando y se ve.
 */
const clamp = (v, a, b) => Math.min(b, Math.max(a, v))

export default function SiteVideo() {
  const videoRef = useRef(null)
  const veilRef = useRef(null)

  useEffect(() => {
    const v = videoRef.current
    const veil = veilRef.current
    if (!v) return
    v.muted = true
    v.pause()

    const reduce = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0
    let cur = 0
    let ready = false
    let lastR = -1

    const onMeta = () => {
      ready = true
      v.currentTime = 0
    }
    if (v.readyState >= 1) onMeta()
    v.addEventListener('loadedmetadata', onMeta)

    const tick = () => {
      raf = requestAnimationFrame(tick)
      const y = window.scrollY
      const vh = window.innerHeight || 1
      const max = Math.max(1, document.documentElement.scrollHeight - vh)

      // Progreso de TODO el sitio (0..1) -> posicion del video
      const p = clamp(y / max, 0, 1)
      // Revelado: 0 = difuminado y casi oculto, 1 = visible y nitido
      const r = clamp(y / (vh * 0.8), 0, 1)

      const dur = v.duration
      if (ready && dur && !Number.isNaN(dur) && !reduce) {
        const target = p * dur
        cur += (target - cur) * 0.12
        if (!v.seeking && Math.abs(v.currentTime - cur) > 0.03) v.currentTime = cur
      }

      if (Math.abs(r - lastR) > 0.002) {
        lastR = r
        v.style.filter = `blur(${((1 - r) * 22).toFixed(2)}px)`
        v.style.opacity = (0.15 + 0.85 * r).toFixed(3)
        if (veil) veil.style.background = `rgba(236,238,241,${(0.8 - 0.5 * r).toFixed(3)})`
      }
    }
    raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      v.removeEventListener('loadedmetadata', onMeta)
    }
  }, [])

  return (
    <div className="site-video" aria-hidden="true">
      <video
        ref={videoRef}
        className="site-video-el"
        muted
        playsInline
        preload="auto"
        poster="/videos/hero-evr.jpg"
      >
        <source src="/videos/hero-evr.mp4" type="video/mp4" />
      </video>
      <div className="site-video-veil" ref={veilRef} />
    </div>
  )
}
