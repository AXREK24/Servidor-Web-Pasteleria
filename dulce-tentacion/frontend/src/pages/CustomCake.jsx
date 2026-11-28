/**
 * Configurador de tarta personalizada.
 * El precio se calcula aquí al instante con las mismas tablas que usa
 * el servidor (GET /api/custom-cake/options); al confirmar el encargo,
 * el backend lo vuelve a calcular.
 */

import { useMemo, useState } from "react";
import { Check, Plus } from "lucide-react";
import { useApi, useMeta, useReveal } from "../lib/hooks";
import { useCart } from "../context/CartContext";
import { euro } from "../lib/format";
import Photo from "../components/Photo";
import "./CustomCake.css";

const STEPS = [
  { key: "size",     title: "Tamaño",    list: "sizes" },
  { key: "flavour",  title: "Bizcocho",  list: "flavours" },
  { key: "filling",  title: "Relleno",   list: "fillings" },
  { key: "covering", title: "Cobertura", list: "coverings" },
];

function OptionGroup({ step, index, options, value, onChange }) {
  return (
    <fieldset className="config-step">
      <legend><span className="config-step__n">{index + 1}</span>{step.title}</legend>
      <div className="choices choices--2">
        {options.map(o => (
          <label key={o.id} className="choice">
            <input type="radio" name={step.key} value={o.id} checked={value === o.id} onChange={() => onChange(o.id)} />
            <span>{o.label}</span>
            <span className="choice__price">{step.key === "size" ? euro(o.price) : o.price ? `+${euro(o.price)}` : "Incluido"}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export default function CustomCake() {
  useMeta({
    title: "Diseña tu tarta",
    description: "Elige tamaño, bizcocho, relleno, cobertura y dedicatoria y ve el precio de tu tarta personalizada al momento. Encargos en Madrid con 5 días de antelación.",
  });
  const { data: opts, error, loading } = useApi("/custom-cake/options");
  const { add } = useCart();
  const headRef = useReveal();
  const [cfg, setCfg] = useState({ size: "s12", flavour: "vainilla", filling: "nata-fresa", covering: "buttercream", extras: [], message: "" });
  const [added, setAdded] = useState(false);

  const set = (key, value) => setCfg(c => ({ ...c, [key]: value }));
  const toggleExtra = id => setCfg(c => ({ ...c, extras: c.extras.includes(id) ? c.extras.filter(e => e !== id) : [...c.extras, id] }));

  const quote = useMemo(() => {
    if (!opts) return null;
    const pick = (list, id) => opts[list].find(o => o.id === id);
    const parts = STEPS.map(s => pick(s.list, cfg[s.key]));
    if (parts.some(p => !p)) return null;
    const extras = cfg.extras.map(id => pick("extras", id)).filter(Boolean);
    return {
      price: parts.reduce((s, p) => s + p.price, 0) + extras.reduce((s, e) => s + e.price, 0),
      size: parts[0], flavour: parts[1], filling: parts[2], covering: parts[3], extras,
    };
  }, [opts, cfg]);

  const onAdd = () => {
    if (!quote) return;
    const message = cfg.message.trim();
    add({
      type: "custom",
      name: "Tarta a medida",
      sizeLabel: quote.size.label,
      summary: [quote.flavour.label, quote.filling.label, quote.covering.label, ...quote.extras.map(e => e.label), message && `«${message}»`].filter(Boolean).join(" · "),
      config: { ...cfg, message },
      unitPrice: quote.price,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <main id="contenido" className="page-top">
      <section className="wrap section" style={{ paddingTop: 0 }} aria-labelledby="config-title">
        <div className="config-intro">
          <div ref={headRef}>
            <p className="eyebrow">Tarta a medida</p>
            <h1 id="config-title">Diseña tu tarta y mira el precio al momento</h1>
            <p className="lead">Elige las cuatro capas de la tarta, añade los detalles y escribe la dedicatoria. Dinamar revisa cada diseño y te escribe para afinar colores y decoración.</p>
          </div>
          <Photo name="manga-pastelera" ratio="4x3" priority sizes="(min-width: 900px) 40vw, 100vw" />
        </div>

        {error && <p className="alert" role="alert">{error.message}</p>}
        {loading && <p className="catalog-status" role="status">Cargando opciones…</p>}

        {opts && (
          <div className="config">
            <div className="config__steps">
              {STEPS.map((s, i) => (
                <OptionGroup key={s.key} step={s} index={i} options={opts[s.list]} value={cfg[s.key]} onChange={v => set(s.key, v)} />
              ))}

              <fieldset className="config-step">
                <legend><span className="config-step__n">5</span>Detalles</legend>
                <div className="choices choices--2">
                  {opts.extras.map(e => (
                    <label key={e.id} className="choice">
                      <input type="checkbox" checked={cfg.extras.includes(e.id)} onChange={() => toggleExtra(e.id)} />
                      <span>{e.label}</span>
                      <span className="choice__price">+{euro(e.price)}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className="config-step">
                <label htmlFor="dedicatoria" className="config-step__legend"><span className="config-step__n">6</span>Dedicatoria</label>
                <input
                  id="dedicatoria" className="input" maxLength={opts.messageMax}
                  placeholder="Feliz cumpleaños, Lucía" value={cfg.message}
                  onChange={e => set("message", e.target.value)} aria-describedby="dedicatoria-hint"
                />
                <p id="dedicatoria-hint" className="small muted" style={{ marginTop: 6 }}>
                  {cfg.message.length}/{opts.messageMax} caracteres. Va escrita sobre la tarta, sin coste.
                </p>
              </div>
            </div>

            <aside className="config__summary" aria-labelledby="resumen-title">
              <h2 id="resumen-title">Tu tarta</h2>
              {quote && (
                <dl>
                  <div><dt>Tamaño</dt><dd>{quote.size.label}</dd></div>
                  <div><dt>Bizcocho</dt><dd>{quote.flavour.label}</dd></div>
                  <div><dt>Relleno</dt><dd>{quote.filling.label}</dd></div>
                  <div><dt>Cobertura</dt><dd>{quote.covering.label}</dd></div>
                  {quote.extras.length > 0 && <div><dt>Detalles</dt><dd>{quote.extras.map(e => e.label).join(", ")}</dd></div>}
                  {cfg.message.trim() && <div><dt>Dedicatoria</dt><dd>«{cfg.message.trim()}»</dd></div>}
                </dl>
              )}
              <p className="config__price">
                <span>Precio</span>
                <strong key={quote?.price} className="price-tick" aria-live="polite">{quote ? euro(quote.price) : "—"}</strong>
              </p>
              <button type="button" className={`btn btn--block add-btn${added ? " is-added" : ""}`} onClick={onAdd} disabled={!quote}>
                {added ? <><Check size={18} aria-hidden="true" /> Añadida al encargo</> : <><Plus size={18} aria-hidden="true" /> Añadir al encargo</>}
              </button>
              <p className="small muted">Necesitamos {opts.leadDays} días para prepararla. Fecha, entrega y pago se eligen al confirmar.</p>
            </aside>

            {/* Móvil: precio siempre a la vista mientras eliges */}
            <div className="config__bar" aria-hidden="true">
              <span><span className="small muted">Tu tarta</span><strong key={quote?.price} className="price-tick">{quote ? euro(quote.price) : "—"}</strong></span>
              <button type="button" className={`btn add-btn${added ? " is-added" : ""}`} onClick={onAdd} disabled={!quote} tabIndex={-1}>
                {added ? "Añadida" : "Añadir al encargo"}
              </button>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
