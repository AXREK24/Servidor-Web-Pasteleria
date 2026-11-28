import { useState } from "react";
import { Link } from "react-router-dom";
import { Check, MessageCircle, Send } from "lucide-react";
import { api } from "../lib/api";
import { useMeta } from "../lib/hooks";
import { dateFromToday } from "../lib/format";
import { BUSINESS } from "../data/site";
import Field from "../components/Field";

const EVENTS = [
  ["cumpleaños", "Cumpleaños"], ["boda", "Boda"], ["comunion", "Comunión"],
  ["bautizo", "Bautizo"], ["empresa", "Evento de empresa"], ["otro", "Otra celebración"],
];
const EMPTY = { name: "", email: "", phone: "", eventType: "cumpleaños", eventDate: "", guests: "", message: "", consent: false, website: "" };

export default function Contact() {
  useMeta({
    title: "Contacto y presupuestos",
    description: "Pide presupuesto para tu tarta, mesa dulce o encargo de empresa en Madrid. Respuesta en menos de 24 horas.",
  });
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [message, setMessage] = useState("");

  const set = key => e => setForm(f => ({ ...f, [key]: e.target.type === "checkbox" ? e.target.checked : e.target.value }));

  const localCheck = () => {
    const e = {};
    if (form.name.trim().length < 2) e.name = "Escribe tu nombre";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) e.email = "Revisa el email: no parece válido";
    if (form.message.trim().length < 10) e.message = "Cuéntanos un poco más (10 caracteres o más)";
    if (!form.consent) e.consent = "Necesitamos tu permiso para responderte";
    return e;
  };

  const onSubmit = async e => {
    e.preventDefault();
    const local = localCheck();
    setErrors(local);
    if (Object.keys(local).length) {
      document.getElementById(`c-${Object.keys(local)[0]}`)?.focus();
      return;
    }
    setStatus("sending");
    try {
      await api("/contact", { method: "POST", body: { ...form, guests: form.guests || undefined, eventDate: form.eventDate || undefined } });
      setStatus("sent");
      setForm(EMPTY);
    } catch (err) {
      setErrors(err.fields || {});
      setMessage(err.message);
      setStatus("error");
    }
  };

  return (
    <main id="contenido" className="page-top">
      <section className="wrap section" style={{ paddingTop: 0 }} aria-labelledby="contact-title">
        <div className="section-head">
          <p className="eyebrow">Contacto</p>
          <h1 id="contact-title">Pide presupuesto para tu celebración</h1>
          <p className="lead">Cuéntanos qué celebras y Dinamar te responde en menos de 24 horas. Para tartas de la carta puedes <Link to="/carta" className="link">encargar directamente</Link>.</p>
        </div>

        <div className="contact-layout">
          {status === "sent" ? (
            <div className="success" role="status">
              <span className="success__icon"><Check size={28} aria-hidden="true" /></span>
              <h2>Consulta enviada</h2>
              <p className="lead">Te hemos mandado un correo de confirmación. Si no lo ves, mira en la carpeta de spam.</p>
              <button type="button" className="btn btn--ghost" onClick={() => setStatus("idle")}>Enviar otra consulta</button>
            </div>
          ) : (
            <form className="form-card" onSubmit={onSubmit} noValidate>
              {status === "error" && message && <p className="alert" role="alert">{message}</p>}
              <div className="form-grid form-grid--2">
                <Field label="Nombre" error={errors.name}><input id="c-name" className="input" autoComplete="name" value={form.name} onChange={set("name")} required /></Field>
                <Field label="Email" error={errors.email}><input id="c-email" className="input" type="email" autoComplete="email" value={form.email} onChange={set("email")} required /></Field>
                <Field label="Teléfono o WhatsApp" error={errors.phone} optional><input className="input" type="tel" autoComplete="tel" value={form.phone} onChange={set("phone")} /></Field>
                <Field label="Qué celebras" error={errors.eventType}>
                  <select className="input" value={form.eventType} onChange={set("eventType")}>
                    {EVENTS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                  </select>
                </Field>
                <Field label="Fecha" error={errors.eventDate} optional><input className="input" type="date" min={dateFromToday(1)} value={form.eventDate} onChange={set("eventDate")} /></Field>
                <Field label="Personas" error={errors.guests} optional><input className="input" type="number" inputMode="numeric" min="1" max="500" value={form.guests} onChange={set("guests")} /></Field>
                <Field label="Tu idea" hint="Diseño, colores, sabores, alergias… Si tienes una foto de referencia, te pediremos que la envíes por correo." error={errors.message} className="span-2">
                  <textarea id="c-message" className="input" rows={5} maxLength={2000} value={form.message} onChange={set("message")} required />
                </Field>
              </div>

              {/* Campo trampa anti-spam: invisible para personas */}
              <div className="honeypot" aria-hidden="true">
                <label>No rellenar <input tabIndex={-1} autoComplete="off" value={form.website} onChange={set("website")} /></label>
              </div>

              <div className="field">
                <label className="check" htmlFor="c-consent">
                  <input id="c-consent" type="checkbox" checked={form.consent} onChange={set("consent")} aria-invalid={errors.consent ? "true" : undefined} />
                  <span>Acepto que Dulce Tentación use estos datos para responder a mi consulta, según la <Link to="/privacidad" className="link">política de privacidad</Link>.</span>
                </label>
                {errors.consent && <span className="error" role="alert">{errors.consent}</span>}
              </div>

              <button type="submit" className="btn" disabled={status === "sending"}>
                <Send size={16} aria-hidden="true" /> {status === "sending" ? "Enviando…" : "Enviar consulta"}
              </button>
            </form>
          )}

          <aside className="contact-facts-wrap">
            <h2 style={{ fontSize: "var(--fs-xl)", marginBottom: 16 }}>¿Prefieres hablar?</h2>
            <p className="muted" style={{ marginBottom: 24 }}>Escribe a Dinamar por WhatsApp o por mensaje directo en Instagram. Lunes a sábado, de 9:00 a 20:00.</p>
            <div className="btn-row" style={{ flexDirection: "column", alignItems: "stretch" }}>
              <a href={BUSINESS.whatsappOrder} className="btn" target="_blank" rel="noopener noreferrer"><MessageCircle size={18} aria-hidden="true" /> WhatsApp {BUSINESS.phoneDisplay}</a>
              <a href={BUSINESS.instagramUrl} className="btn btn--ghost" target="_blank" rel="noopener noreferrer">Instagram {BUSINESS.instagram}</a>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
