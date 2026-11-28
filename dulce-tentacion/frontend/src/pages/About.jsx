import { Link } from "react-router-dom";
import { useMeta, useReveal } from "../lib/hooks";
import { BUSINESS } from "../data/site";
import Photo from "../components/Photo";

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
    <main id="contenido" className="page-top">
      <section className="wrap section" style={{ paddingTop: 0 }} aria-labelledby="about-title">
        <div className="split">
          <div ref={r1}>
            <p className="eyebrow">Nosotros</p>
            <h1 id="about-title">Detrás de cada encargo está Dinamar</h1>
            <div className="prose" style={{ marginTop: 24 }}>
              <p className="lead">Dulce Tentación es el obrador de Dinamar, pastelera en Madrid especializada en tartas personalizadas.</p>
              <p>Hace tartas para cumpleaños, bodas, comuniones, bautizos y eventos de empresa, y cajas de dulces para regalar. Cada encargo se hornea para su fecha y se decora a mano.</p>
              <p>No hay dos tartas iguales porque no hay dos celebraciones iguales. Antes de encender el horno, Dinamar pregunta por el diseño, los sabores, el número de invitados y el estilo de la fiesta, y a partir de ahí propone.</p>
            </div>
            <div className="btn-row" style={{ marginTop: 32 }}>
              <Link to="/personaliza" className="btn">Diseñar mi tarta</Link>
              <a href={BUSINESS.whatsappOrder} className="btn btn--ghost" target="_blank" rel="noopener noreferrer">Hablar con Dinamar</a>
            </div>
          </div>
          <Photo name="obrador-masa" ratio="4x5" priority sizes="(min-width: 900px) 50vw, 100vw" />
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
