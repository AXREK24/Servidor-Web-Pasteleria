import { Link } from "react-router-dom";
import { useMeta, useReveal } from "../lib/hooks";
import { BUSINESS } from "../data/site";
import Photo from "../components/Photo";
import PageHead from "../components/PageHead";

const VALUES = [
  ["Ingredientes que se notan", "Mantequilla de verdad, nata fresca, chocolate de buena cobertura y fruta de temporada. Si en invierno no hay fresas buenas, te propondremos otra fruta."],
  ["Diseño a medida", "Cada tarta empieza con una conversación: qué celebras, cuántos sois y qué os gusta. No trabajamos con plantillas."],
  ["Entrega cuidada", "Cajas rígidas y transporte refrigerado en los trayectos largos. En bodas y mesas dulces, el montaje corre de nuestra cuenta."],
];

export default function About() {
  useMeta({
    title: "Nosotros",
    description: "Dinamar es la pastelera detrás de Dulce Tentación: tartas por encargo hechas a mano en Madrid para cumpleaños, bodas, comuniones y eventos.",
  });
  const r1 = useReveal();
  const r2 = useReveal();

  return (
    <main id="contenido">
      <PageHead
        id="about-title"
        eyebrow="Nosotros"
        title={<>Detrás de cada encargo <em>está Dinamar</em></>}
        lead="Dulce Tentación es el obrador de Dinamar, pastelera en Madrid especializada en tartas personalizadas."
      >
        <Photo name="obrador-masa" ratio="4x5" className="photo--arch" priority sizes="(min-width: 900px) 40vw, 100vw" />
      </PageHead>

      <section className="wrap page-body" aria-label="Nuestra historia">
        <div ref={r1} className="prose" style={{ maxWidth: 720 }}>
          <p className="lead">Hace tartas para cumpleaños, bodas, comuniones, bautizos y eventos de empresa, y cajas de dulces para regalar. Cada encargo se hornea para su fecha y se decora a mano.</p>
          <p>No hay dos tartas iguales porque no hay dos celebraciones iguales. Antes de encender el horno, Dinamar pregunta por el diseño, los sabores, el número de invitados y el estilo de la fiesta, y a partir de ahí propone.</p>
          <div className="btn-row" style={{ marginTop: 16 }}>
            <Link to="/personaliza" className="btn">Diseñar mi tarta</Link>
            <a href={BUSINESS.whatsappOrder} className="btn btn--ghost" target="_blank" rel="noopener noreferrer">Hablar con Dinamar</a>
          </div>
        </div>
      </section>

      <section className="section section--sand" aria-labelledby="values-title">
        <div className="wrap">
          <div ref={r2} className="section-head">
            <p className="eyebrow">Cómo trabajamos</p>
            <h2 id="values-title">Tres cosas que no cambian en ningún encargo</h2>
          </div>
          <ul className="grid grid--3 values">
            {VALUES.map(([t, d], i) => (
              <li key={t}>
                <span className="values__n" aria-hidden="true">0{i + 1}</span>
                <h3>{t}</h3>
                <p className="muted">{d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
