import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { VIDEO_CUE } from '../video/cues'
import './SiteVideo.css'

/**
 * Video de fondo: cada pagina muestra solo su tramo del recorrido (src/video/cues.js).
 * - Avanza con el scroll. En Inicio termina junto con la barra "Recorrido" de la portada.
 * - Empieza difuminado (tapa el cambio de tramo); al bajar se enfoca.
 * - Al llegar al contenido el velo sube para que el texto se lea.
 */
const clamp = (v, a, b) => Math.min(b, Math.max(a, v))

export default function SiteVideo() {
  const { pathname } = useLocation()
  const clip = VIDEO_CUE[pathname] || VIDEO_CUE['/']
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
    let lastVeil = -1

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

      // Progreso de la portada (Inicio) o de la pagina (las demas) -> posicion del video
      const hero = document.querySelector('.hv-wrap')
      const heroRun = hero ? Math.max(0, hero.offsetHeight - vh) : 0
      const p = clamp(y / (heroRun || max), 0, 1)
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
      }
      // Lectura: 0 = portada, 1 = ya estamos en el contenido
      const read = clamp((y - (heroRun || vh * 0.5)) / (vh * 0.7), 0, 1)
      const a = 0.8 - 0.5 * r + 0.34 * read
      if (veil && Math.abs(a - lastVeil) > 0.002) {
        lastVeil = a
        veil.style.background = `rgba(236,238,241,${a.toFixed(3)})`
      }
    }
    raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      v.removeEventListener('loadedmetadata', onMeta)
    }
  }, [clip])

  return (
    <div className="site-video" aria-hidden="true">
      <video
        ref={videoRef}
        className="site-video-el"
        muted
        playsInline
        preload="auto"
        poster={`/videos/${clip}.jpg`}
        src={`/videos/${clip}.mp4`}
      />
      <div className="site-video-veil" ref={veilRef} />
    </div>
  )
}
