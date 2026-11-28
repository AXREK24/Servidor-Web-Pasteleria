/**
 * Confirmar encargo — POST /api/orders
 * Un solo formulario en tres bloques (datos, entrega, pago) con el
 * resumen fijo al lado. Errores del servidor bajo cada campo.
 */

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { api } from "../lib/api";
import { useMeta } from "../lib/hooks";
import { dateFromToday, euro } from "../lib/format";
import Field from "../components/Field";
import Photo from "../components/Photo";
import "./Checkout.css";

const SHIPPING = { freeFrom: 60, cost: 6 };
const PAYMENTS = [
  ["BIZUM", "Bizum", "Te enviamos el número al confirmar el encargo."],
  ["TRANSFER", "Transferencia", "Te enviamos la cuenta al confirmar el encargo."],
  ["CASH", "Efectivo", "Al recoger o en la entrega."],
  ...(import.meta.env.VITE_ENABLE_CARD === "true" ? [["STRIPE", "Tarjeta", "Pago seguro con Stripe."]] : []),
];

export default function Checkout() {
  useMeta({ title: "Confirmar encargo", noindex: true });
  const { lines, subtotal, hasCustom, clear } = useCart();
  const navigate = useNavigate();
  const minDays = hasCustom ? 5 : 3;

  const [f, setF] = useState({
    name: "", email: "", phone: "",
    eventDate: "", method: "PICKUP", address: "", zip: "", notes: "",
    paymentMethod: "BIZUM", consent: false,
  });
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);
  const [formError, setFormError] = useState("");

  const set = key => e => setF(s => ({ ...s, [key]: e.target.type === "checkbox" ? e.target.checked : e.target.value }));
  const shipping = f.method === "DELIVERY" && subtotal < SHIPPING.freeFrom ? SHIPPING.cost : 0;

  if (!lines.length) {
    return (
      <main id="contenido" className="page-top wrap section" style={{ paddingTop: 0 }}>
        <h1>Tu encargo está vacío</h1>
        <p className="lead" style={{ margin: "16px 0 32px" }}>Añade algo de la carta o diseña tu tarta para continuar.</p>
        <div className="btn-row">
          <Link to="/carta" className="btn">Ver la carta</Link>
          <Link to="/personaliza" className="btn btn--ghost">Diseñar mi tarta</Link>
        </div>
      </main>
    );
  }

  const validateLocal = () => {
    const e = {};
    if (f.name.trim().length < 2) e.name = "Escribe tu nombre";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) e.email = "Revisa el email: no parece válido";
    if (f.phone.replace(/\D/g, "").length < 9) e.phone = "Escribe un teléfono de al menos 9 cifras";
    if (!f.eventDate) e.eventDate = "Elige la fecha";
    else if (f.eventDate < dateFromToday(minDays)) e.eventDate = `Necesitamos al menos ${minDays} días de antelación`;
    if (f.method === "DELIVERY") {
      if (!f.address.trim()) e.address = "Indica la dirección";
      if (!/^28\d{3}$/.test(f.zip.trim())) e.zip = "Código postal de la Comunidad de Madrid (28xxx)";
    }
    if (!f.consent) e.consent = "Necesitamos tu permiso para gestionar el encargo";
    return e;
  };

  // Traduce los campos del servidor ("customer.email") a los del formulario
  const mapServerFields = fields => Object.fromEntries(Object.entries(fields || {}).map(([k, v]) => [k.split(".").pop(), v]));

  const onSubmit = async e => {
    e.preventDefault();
    setFormError("");
    const local = validateLocal();
    setErrors(local);
    if (Object.keys(local).length) {
      document.getElementById(`co-${Object.keys(local)[0]}`)?.focus();
      return;
    }
    setSending(true);
    try {
      const res = await api("/orders", {
        method: "POST",
        body: {
          items: lines.map(l => (l.type === "custom"
            ? { type: "custom", config: l.config, quantity: l.quantity }
            : { productSlug: l.productSlug, sizeLabel: l.sizeLabel, quantity: l.quantity, note: l.note })),
          customer: { name: f.name, email: f.email, phone: f.phone },
          delivery: { method: f.method, address: f.address, zip: f.zip, notes: f.notes },
          eventDate: f.eventDate,
          paymentMethod: f.paymentMethod,
          consent: f.consent,
        },
      });
      if (res.checkoutUrl) {
        window.location.assign(res.checkoutUrl);
        return;
      }
      clear();
      navigate(`/encargo/confirmado?pedido=${encodeURIComponent(res.orderNumber)}`, { replace: true });
    } catch (err) {
      setErrors(mapServerFields(err.fields));
      setFormError(err.message);
      setSending(false);
    }
  };

  return (
    <main id="contenido" className="page-top">
      <div className="wrap section" style={{ paddingTop: 0 }}>
        <h1 className="checkout-title">Confirma tu encargo</h1>

        <form className="checkout" onSubmit={onSubmit} noValidate>
          <div className="checkout__form">
            {formError && <p className="alert" role="alert">{formError}</p>}

            <fieldset className="checkout__block">
              <legend>1 · Tus datos</legend>
              <div className="form-grid form-grid--2">
                <Field label="Nombre y apellidos" error={errors.name} className="span-2"><input id="co-name" className="input" autoComplete="name" value={f.name} onChange={set("name")} /></Field>
                <Field label="Email" error={errors.email}><input id="co-email" className="input" type="email" autoComplete="email" value={f.email} onChange={set("email")} /></Field>
                <Field label="Teléfono o WhatsApp" error={errors.phone}><input id="co-phone" className="input" type="tel" autoComplete="tel" value={f.phone} onChange={set("phone")} /></Field>
              </div>
            </fieldset>

            <fieldset className="checkout__block">
              <legend>2 · Fecha y entrega</legend>
              <div className="form-grid form-grid--2">
                <Field label="¿Para qué día?" hint={`Desde el ${new Date(`${dateFromToday(minDays)}T12:00`).toLocaleDateString("es-ES", { day: "numeric", month: "long" })}${hasCustom ? " (tarta a medida: 5 días)" : ""}`} error={errors.eventDate} className="span-2">
                  <input id="co-eventDate" className="input" type="date" min={dateFromToday(minDays)} value={f.eventDate} onChange={set("eventDate")} />
                </Field>
                <div className="choices choices--2 span-2" role="radiogroup" aria-label="Entrega">
                  <label className="choice">
                    <input type="radio" name="method" value="PICKUP" checked={f.method === "PICKUP"} onChange={set("method")} />
                    <span>Recojo en el obrador<br /><span className="small muted">Te damos dirección y hora al confirmar</span></span>
                    <span className="choice__price">Gratis</span>
                  </label>
                  <label className="choice">
                    <input type="radio" name="method" value="DELIVERY" checked={f.method === "DELIVERY"} onChange={set("method")} />
                    <span>Entrega a domicilio<br /><span className="small muted">Comunidad de Madrid</span></span>
                    <span className="choice__price">{subtotal >= SHIPPING.freeFrom ? "Gratis" : euro(SHIPPING.cost)}</span>
                  </label>
                </div>
                {f.method === "DELIVERY" && (
                  <>
                    <Field label="Dirección" error={errors.address}><input id="co-address" className="input" autoComplete="street-address" value={f.address} onChange={set("address")} /></Field>
                    <Field label="Código postal" error={errors.zip}><input id="co-zip" className="input" inputMode="numeric" autoComplete="postal-code" maxLength={5} value={f.zip} onChange={set("zip")} /></Field>
                  </>
                )}
                <Field label="Notas" hint="Alergias, hora preferida, dedicatoria de los productos de la carta…" error={errors.notes} optional className="span-2">
                  <textarea className="input" rows={3} maxLength={600} value={f.notes} onChange={set("notes")} />
                </Field>
              </div>
            </fieldset>

            <fieldset className="checkout__block">
              <legend>3 · Pago</legend>
              <div className="choices" role="radiogroup" aria-label="Forma de pago">
                {PAYMENTS.map(([v, l, d]) => (
                  <label key={v} className="choice">
                    <input type="radio" name="paymentMethod" value={v} checked={f.paymentMethod === v} onChange={set("paymentMethod")} />
                    <span>{l}<br /><span className="small muted">{d}</span></span>
                  </label>
                ))}
              </div>
              {errors.paymentMethod && <p className="error small" role="alert">{errors.paymentMethod}</p>}
              <p className="small muted" style={{ marginTop: 12 }}>No cobramos nada ahora. Dinamar revisa el encargo y te escribe para confirmar y pedir la señal.</p>
            </fieldset>

            <div className="field">
              <label className="check" htmlFor="co-consent">
                <input id="co-consent" type="checkbox" checked={f.consent} onChange={set("consent")} aria-invalid={errors.consent ? "true" : undefined} />
                <span>Acepto que Dulce Tentación use mis datos para gestionar este encargo, según la <Link to="/privacidad" className="link">política de privacidad</Link>.</span>
              </label>
              {errors.consent && <span className="error" role="alert">{errors.consent}</span>}
            </div>
          </div>

          <aside className="checkout__summary" aria-labelledby="sum-title">
            <h2 id="sum-title">Resumen</h2>
            <ul>
              {lines.map(l => (
                <li key={l.key}>
                  {l.photo ? <Photo name={l.photo} ratio="1x1" sizes="56px" /> : <span className="cart-line__img--custom sum-custom" aria-hidden="true">A medida</span>}
                  <div>
                    <p className="sum-name">{l.name} <span className="muted">× {l.quantity}</span></p>
                    <p className="small muted">{l.sizeLabel}</p>
                  </div>
                  <span className="sum-price">{euro(l.unitPrice * l.quantity)}</span>
                </li>
              ))}
            </ul>
            <dl>
              <div><dt>Subtotal</dt><dd>{euro(subtotal)}</dd></div>
              <div><dt>Entrega</dt><dd>{shipping ? euro(shipping) : "Gratis"}</dd></div>
              <div className="sum-total"><dt>Total</dt><dd>{euro(subtotal + shipping)}</dd></div>
            </dl>
            <button type="submit" className="btn btn--block" disabled={sending}>{sending ? "Enviando encargo…" : "Enviar encargo"}</button>
            <Link to="/carta" className="link small" style={{ justifySelf: "center" }}>Seguir mirando la carta</Link>
          </aside>
        </form>
      </div>
    </main>
  );
}
