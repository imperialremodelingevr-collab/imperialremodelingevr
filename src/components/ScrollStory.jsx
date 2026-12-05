import { useEffect, useRef, useState } from "react";
import "./ScrollStory.css";

// Recorrido real: fotogramas del video de la casa de referencia (public/images/casa-*.webp).
// Para cambiar un paso, edita img / alt / title / text.
const steps = [
  {
    img: "/images/casa-sala.webp",
    alt: "Sala amplia con piso de madera y molduras blancas",
    title: "Sala",
    text: "Piso de madera, molduras blancas y ventanas al frente.",
  },
  {
    img: "/images/casa-entrada.webp",
    alt: "Entrada con pared de listones de madera color nogal",
    title: "Entrada",
    text: "Pared de listones de madera junto a la puerta de entrada.",
  },
  {
    img: "/images/casa-chimenea.webp",
    alt: "Sala con chimenea de pared gris y puertas de cristal",
    title: "Chimenea",
    text: "Chimenea empotrada en pared gris y puertas de cristal al patio.",
  },
  {
    img: "/images/casa-cocina.webp",
    alt: "Cocina con gabinetes blancos y fregadero de acero",
    title: "Cocina",
    text: "Gabinetes blancos, encimera clara y fregadero de acero.",
  },
  {
    img: "/images/casa-patio.webp",
    alt: "Puertas de cristal con marco blanco que dan al patio",
    title: "Patio",
    text: "Puertas de cristal con marco blanco que dan al patio cubierto.",
  },
];

const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v));

export default function ScrollStory() {
  const wrapRef = useRef(null);
  const N = steps.length;
  const cut = N / (N + 1); // fin del tramo de pasos; el resto es la pantalla final

  const [reduceMotion] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  const [p, setP] = useState(0);

  useEffect(() => {
    if (reduceMotion) return;
    let frame = 0;

    const update = () => {
      frame = 0;
      const el = wrapRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = el.offsetHeight - window.innerHeight;
      setP(clamp(-rect.top / total));
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [reduceMotion]);

  // Versión estática para quien tiene "reducir movimiento" activado
  if (reduceMotion) {
    return (
      <section className="ss-static" aria-label="Recorrido de la casa de referencia">
        {steps.map((s) => (
          <figure key={s.title}>
            <img src={s.img} alt={s.alt} loading="lazy" />
            <figcaption>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </figcaption>
          </figure>
        ))}
        <CTA />
      </section>
    );
  }

  const q = clamp(p / cut);            // 0 → 1 durante los pasos
  const x = q * (N - 1);               // posición fraccionaria entre pasos
  const endP = clamp((p - cut) * (N + 1)); // 0 → 1 en la pantalla final
  const active = clamp(Math.round(x), 0, N - 1);

  return (
    <section
      ref={wrapRef}
      className="ss-wrap"
      style={{ height: `${(N + 1) * 100}vh` }}
      aria-label="Recorrido de la casa de referencia"
    >
      <div className="ss-sticky">
        <div className="ss-bar" style={{ transform: `scaleX(${p})` }} />

        <span className="ss-badge">Recorrido real · Casa terminada</span>

        {steps.map((s, i) => {
          const d = Math.abs(x - i);
          const o = clamp(1 - d);
          const scale = 1.08 - 0.08 * o;
          const y = (i - x) * 6;
          return (
            <figure
              key={s.title}
              className="ss-slide"
              style={{
                opacity: o,
                transform: `translate3d(0, ${y}%, 0) scale(${scale})`,
              }}
            >
              <img src={s.img} alt={s.alt} />
            </figure>
          );
        })}

        <div className="ss-caption" key={active}>
          <span className="ss-count">
            {String(active + 1).padStart(2, "0")} / {String(N).padStart(2, "0")}
          </span>
          <h2>{steps[active].title}</h2>
          <p>{steps[active].text}</p>
        </div>

        <div
          className="ss-end"
          style={{ opacity: endP, pointerEvents: endP > 0.5 ? "auto" : "none" }}
        >
          <CTA />
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <div className="ss-cta">
      <h2>¿Listo para su proyecto?</h2>
      <p>Licenciados y asegurados en Dallas–Fort Worth. Cotización sin compromiso.</p>
      <a href="tel:+12145171951" className="ss-btn">Llamar (214) 517-1951</a>
      <a href="#contacto" className="ss-link">Pedir cotización</a>
    </div>
  );
}
