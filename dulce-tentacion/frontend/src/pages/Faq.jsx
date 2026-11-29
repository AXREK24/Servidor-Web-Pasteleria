import { Link } from "react-router-dom";
import { Plus } from "lucide-react";
import { FAQS } from "../data/site";
import { useMeta, useReveal } from "../lib/hooks";
import PageHead from "../components/PageHead";

export default function Faq() {
  useMeta({
    title: "Preguntas frecuentes",
    description: "Antelación, entregas en Madrid, sabores y rellenos, opciones sin gluten y formas de pago de las tartas por encargo de Dulce Tentación.",
  });
  const ref = useReveal();

  return (
    <main id="contenido">
      <PageHead
        id="faq-title"
        eyebrow="Preguntas"
        title={<>Antes de <em>encargar</em></>}
        lead={<>Lo que más nos preguntan. Si tu duda no está, <Link to="/contacto" className="link">escríbenos</Link>.</>}
      />
      <section className="wrap page-body" style={{ maxWidth: 900 }} aria-labelledby="faq-title">
        <div ref={ref} className="faq">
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
