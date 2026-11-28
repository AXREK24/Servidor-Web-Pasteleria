import { Link } from "react-router-dom";
import { Plus } from "lucide-react";
import { FAQS } from "../data/site";
import { useMeta, useReveal } from "../lib/hooks";

export default function Faq() {
  useMeta({
    title: "Preguntas frecuentes",
    description: "Antelación, entregas en Madrid, sabores y rellenos, opciones sin gluten y formas de pago de las tartas por encargo de Dulce Tentación.",
  });
  const ref = useReveal();

  return (
    <main id="contenido" className="page-top">
      <section className="wrap section" style={{ paddingTop: 0, maxWidth: 900 }} aria-labelledby="faq-title">
        <div ref={ref} className="section-head">
          <p className="eyebrow">Preguntas</p>
          <h1 id="faq-title">Antes de encargar</h1>
          <p className="lead">Lo que más nos preguntan. Si tu duda no está, <Link to="/contacto" className="link">escríbenos</Link>.</p>
        </div>
        <div className="faq">
          {FAQS.map(f => (
            <details key={f.q}>
              <summary><span>{f.q}</span><Plus size={20} aria-hidden="true" /></summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
        {/* Datos estructurados para buscadores */}
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQS.map(f => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        })}</script>
      </section>
    </main>
  );
}
