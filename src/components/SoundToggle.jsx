import { useEffect, useState } from 'react'
import { sound } from '../utils/sound'
import { useT } from '../hooks/useT'

/** Boton de musica. La cancion arranca sola (sound.autoStart); aqui se apaga o se enciende. */
export default function SoundToggle() {
  const { t } = useT()
  const [on, setOn] = useState(false)
  const [, bump] = useState(0)
  const [compact, setCompact] = useState(false) // al bajar se encoge para no tapar el contenido

  useEffect(() => sound.subscribe((v) => { setOn(v); bump((n) => n + 1) }), [])
  useEffect(() => sound.autoStart(), [])
  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > window.innerHeight * 0.6)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="snd-wrap">
      <button type="button" className={`snd-btn${on ? ' on' : ''}${sound.loading ? ' loading' : ''}${compact || on ? ' compact' : ''}`} disabled={sound.loading} aria-label={on ? t('sndMute') : t('sndEnable')} onClick={() => sound.toggle()}>
        <span className="snd-bars" aria-hidden="true"><i /><i /><i /><i /></span>
        <span className="snd-txt">{sound.loading ? t('sndLoading') : on ? t('sndMute') : t('sndEnable')}</span>
      </button>
    </div>
  )
}
