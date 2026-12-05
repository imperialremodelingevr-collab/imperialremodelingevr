import { useT } from '../hooks/useT'
import Blobs from './Blobs'
import Mask from './Mask'

/**
 * Banner de cada pagina. El fondo de todo el sitio es el video global (SiteVideo),
 * asi que el banner ya no lleva foto ni clip propio: solo el texto sobre el video.
 */
export default function PageHero({ eyebrowKey, titleKey, subKey }) {
  const { t } = useT()
  return (
    <header className="page-hero">
      <div className="ph-shade" />
      <Blobs />
      <div className="ph-inner">
        <div className="eyebrow ph-eyebrow"><span className="tick" /> <span>{t(eyebrowKey)}</span></div>
        <h1 className="ph-title"><Mask text={t(titleKey)} /></h1>
        <p className="ph-sub">{t(subKey)}</p>
      </div>
    </header>
  )
}
