import "./CasaVideo.css";

// Video real del recorrido por la casa de referencia (public/videos/casa-referencia.mp4)
const detalles = [
  "Sala con piso de madera y molduras blancas",
  "Entrada con pared de listones de madera",
  "Chimenea empotrada en pared gris",
  "Cocina con gabinetes blancos",
  "Puertas de cristal que dan al patio",
];

export default function CasaVideo() {
  return (
    <section className="cv-sec" aria-labelledby="cv-title">
      <div className="cv-in">
        <div className="cv-head">
          <span className="cv-kicker">Recorrido real · Casa terminada</span>
          <h2 id="cv-title">Así quedó la casa de referencia</h2>
          <p>Video sin cortes de la obra terminada. Cada detalle es de un trabajo real de Imperial Remodeling EVR.</p>
        </div>
        <div className="cv-frame">
          <video
            className="cv-video"
            src="/videos/casa-referencia.mp4"
            poster="/images/casa-sala.webp"
            controls
            playsInline
            preload="metadata"
            aria-label="Video del recorrido por la casa de referencia terminada"
          />
        </div>
        <ul className="cv-tags">
          {detalles.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
