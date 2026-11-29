/** Páginas sencillas: créditos de fotografías, privacidad y 404. */

import { Link } from "react-router-dom";
import { useMeta } from "../lib/hooks";
import { photoCredits } from "../components/Photo";
import { BUSINESS } from "../data/site";

export function Credits() {
  useMeta({ title: "Créditos de las fotografías", path: "/creditos" });
  const credits = photoCredits();
  return (
    <main id="contenido" className="page-top">
      <section className="wrap section" style={{ paddingTop: 0, maxWidth: 900 }}>
        <h1 style={{ fontSize: "var(--fs-2xl)" }}>Créditos de las fotografías</h1>
        <p className="lead" style={{ margin: "16px 0 32px" }}>Las fotografías proceden de Wikimedia Commons y se usan según su licencia.</p>
        <ul className="credits">
          {credits.map(c => (
            <li key={c.slug}>
              {c.alt}. Foto: {c.by} · <a href={c.licenceUrl} className="link" target="_blank" rel="noopener noreferrer">{c.licence}</a> · <a href={c.page} className="link" target="_blank" rel="noopener noreferrer">ver original</a>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}

export function Privacy() {
  useMeta({ title: "Política de privacidad", path: "/privacidad" });
  return (
    <main id="contenido" className="page-top">
      <section className="wrap section prose" style={{ paddingTop: 0, maxWidth: 820 }}>
        <h1 style={{ fontSize: "var(--fs-2xl)" }}>Política de privacidad</h1>
        <p className="lead">Qué datos guardamos cuando nos escribes o haces un encargo, y para qué.</p>
        <h2>Responsable</h2>
        <p>Dulce Tentación ({BUSINESS.owner}), pastelería por encargo en Madrid. Contacto: WhatsApp {BUSINESS.phoneDisplay}.</p>
        <h2>Qué datos y para qué</h2>
        <ul>
          <li>Nombre, email y teléfono: para responder tu consulta y gestionar tu encargo.</li>
          <li>Dirección y código postal: solo si eliges entrega a domicilio.</li>
          <li>Fecha y detalles de la celebración: para preparar el encargo.</li>
        </ul>
        <h2>Base legal y conservación</h2>
        <p>Tratamos los datos con tu consentimiento y para cumplir el encargo. Los conservamos mientras dure la relación y los plazos que exige la normativa fiscal.</p>
        <h2>Con quién se comparten</h2>
        <p>Con nadie para fines comerciales. Solo con los proveedores técnicos imprescindibles (alojamiento de la web y envío de correos) y, si pagas con tarjeta, con la pasarela de pago.</p>
        <h2>Tus derechos</h2>
        <p>Puedes pedir acceso, rectificación o borrado de tus datos escribiendo por WhatsApp o respondiendo a cualquier correo nuestro. También puedes reclamar ante la Agencia Española de Protección de Datos.</p>
        <p className="small muted">Texto de partida: revísalo con una asesoría antes de publicar la web.</p>
      </section>
    </main>
  );
}

export function NotFound() {
  useMeta({ title: "Página no encontrada", noindex: true });
  return (
    <main id="contenido" className="page-top">
      <section className="wrap section" style={{ paddingTop: 0 }}>
        <p className="eyebrow">Error 404</p>
        <h1>Esta página no existe</h1>
        <p className="lead" style={{ margin: "16px 0 32px" }}>Quizá cambió de dirección. Lo que buscas seguramente está en la carta.</p>
        <div className="btn-row">
          <Link to="/carta" className="btn">Ver la carta</Link>
          <Link to="/" className="btn btn--ghost">Ir al inicio</Link>
        </div>
      </section>
    </main>
  );
}
