/**
 * Panel de administración (/admin)
 * ─────────────────────────────────────────────────────────────
 * Acceso con la ADMIN_API_KEY del backend (se guarda solo en esta
 * pestaña del navegador). Gestiona encargos, consultas, carta y opiniones.
 */

import { useCallback, useEffect, useState } from "react";
import { api } from "../../lib/api";
import { useMeta } from "../../lib/hooks";
import { euro, longDate } from "../../lib/format";
import Field from "../../components/Field";
import "./Admin.css";

const KEY_STORAGE = "dt-admin-key";
const ORDER_STATUS = { PENDING: "Pendiente", CONFIRMED: "Confirmado", IN_PRODUCTION: "En producción", READY: "Listo", DELIVERED: "Entregado", CANCELLED: "Cancelado" };
const PAY_STATUS = { PENDING: "Sin pagar", PAID: "Pagado", REFUNDED: "Devuelto", FAILED: "Fallido" };
const MSG_STATUS = { NEW: "Nueva", READ: "Leída", REPLIED: "Respondida", ARCHIVED: "Archivada" };
const PAY = { BIZUM: "Bizum", TRANSFER: "Transferencia", CASH: "Efectivo", STRIPE: "Tarjeta" };

function useAdmin(path, adminKey) {
  const [state, setState] = useState({ data: null, error: null, loading: true });
  const load = useCallback(() => {
    setState(s => ({ ...s, loading: true }));
    api(path, { adminKey })
      .then(data => setState({ data, error: null, loading: false }))
      .catch(error => setState({ data: null, error, loading: false }));
  }, [path, adminKey]);
  useEffect(load, [load]);
  return { ...state, reload: load };
}

/* ── Encargos ──────────────────────────────────────────────── */
function Orders({ adminKey }) {
  const [status, setStatus] = useState("");
  const { data, error, loading, reload } = useAdmin(`/admin/orders${status ? `?status=${status}` : ""}`, adminKey);
  const patch = async (id, body) => { await api(`/admin/orders/${id}`, { method: "PATCH", body, adminKey }); reload(); };

  return (
    <section aria-labelledby="t-orders">
      <div className="admin-toolbar">
        <h2 id="t-orders">Encargos</h2>
        <label className="admin-filter">Estado
          <select className="input" value={status} onChange={e => setStatus(e.target.value)}>
            <option value="">Todos</option>
            {Object.entries(ORDER_STATUS).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
          </select>
        </label>
      </div>
      {error && <p className="alert" role="alert">{error.message}</p>}
      {loading && <p role="status">Cargando…</p>}
      {data?.orders.length === 0 && <p className="muted">No hay encargos con este estado.</p>}
      <ul className="admin-list">
        {data?.orders.map(o => (
          <li key={o.id} className="admin-card">
            <div className="admin-card__head">
              <div>
                <h3>{o.orderNumber} · {longDate(o.eventDate)}</h3>
                <p className="small muted">{o.deliveryName} · <a className="link" href={`tel:${o.deliveryPhone}`}>{o.deliveryPhone}</a> · <a className="link" href={`mailto:${o.deliveryEmail}`}>{o.deliveryEmail}</a></p>
              </div>
              <strong className="admin-card__total">{euro(o.total)}</strong>
            </div>
            <ul className="admin-items">
              {o.items.map(i => <li key={i.id}><strong>{i.productName}</strong> · {i.sizeLabel} × {i.quantity} — {euro(i.subtotal)}{i.customNote && <span className="muted"> · {i.customNote}</span>}</li>)}
            </ul>
            <p className="small">
              {o.deliveryMethod === "DELIVERY" ? `Entrega: ${o.deliveryAddress} (${o.deliveryZip})` : "Recoge en el obrador"} · Pago: {PAY[o.paymentMethod] ?? o.paymentMethod}
              {o.deliveryNotes && <><br />Notas: {o.deliveryNotes}</>}
            </p>
            <div className="admin-controls">
              <label>Estado
                <select className="input" value={o.status} onChange={e => patch(o.id, { status: e.target.value })}>
                  {Object.entries(ORDER_STATUS).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                </select>
              </label>
              <label>Pago
                <select className="input" value={o.paymentStatus} onChange={e => patch(o.id, { paymentStatus: e.target.value })}>
                  {Object.entries(PAY_STATUS).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                </select>
              </label>
              <NotesEditor initial={o.adminNotes} onSave={adminNotes => patch(o.id, { adminNotes })} />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function NotesEditor({ initial, onSave }) {
  const [value, setValue] = useState(initial ?? "");
  const [saved, setSaved] = useState(false);
  return (
    <label className="admin-notes">Notas internas
      <textarea className="input" rows={2} value={value} onChange={e => { setValue(e.target.value); setSaved(false); }} />
      <button type="button" className="btn btn--sm btn--ghost" onClick={async () => { await onSave(value); setSaved(true); }}>{saved ? "Guardado" : "Guardar notas"}</button>
    </label>
  );
}

/* ── Consultas ─────────────────────────────────────────────── */
function Messages({ adminKey }) {
  const { data, error, loading, reload } = useAdmin("/admin/messages", adminKey);
  const patch = async (id, body) => { await api(`/admin/messages/${id}`, { method: "PATCH", body, adminKey }); reload(); };
  return (
    <section aria-labelledby="t-msg">
      <div className="admin-toolbar"><h2 id="t-msg">Consultas</h2></div>
      {error && <p className="alert" role="alert">{error.message}</p>}
      {loading && <p role="status">Cargando…</p>}
      {data?.messages.length === 0 && <p className="muted">Todavía no hay consultas.</p>}
      <ul className="admin-list">
        {data?.messages.map(m => (
          <li key={m.id} className={`admin-card${m.status === "NEW" ? " is-new" : ""}`}>
            <div className="admin-card__head">
              <div>
                <h3>{m.name} · {m.eventType}{m.eventDate && ` · ${longDate(m.eventDate)}`}{m.guests && ` · ${m.guests} personas`}</h3>
                <p className="small muted"><a className="link" href={`mailto:${m.email}`}>{m.email}</a>{m.phone && <> · <a className="link" href={`tel:${m.phone}`}>{m.phone}</a></>} · {new Date(m.createdAt).toLocaleString("es-ES")}</p>
              </div>
              <label>Estado
                <select className="input" value={m.status} onChange={e => patch(m.id, { status: e.target.value })}>
                  {Object.entries(MSG_STATUS).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                </select>
              </label>
            </div>
            <p className="admin-msg">{m.message}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ── Carta ─────────────────────────────────────────────────── */
const EMPTY_PRODUCT = { name: "", slug: "", description: "", category: "CUMPLEANOS", badge: "", ingredients: "", photo: "", sortOrder: 50, isActive: true, isFeatured: false, allergenIds: [], sizes: [{ label: "", price: "" }] };

function ProductForm({ initial, meta, adminKey, onDone }) {
  const [p, setP] = useState(() => ({ ...EMPTY_PRODUCT, ...initial, sizes: initial?.sizes?.length ? initial.sizes : EMPTY_PRODUCT.sizes }));
  const [errors, setErrors] = useState({});
  const [msg, setMsg] = useState("");
  const set = k => e => setP(s => ({ ...s, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value }));
  const setSize = (i, k, v) => setP(s => ({ ...s, sizes: s.sizes.map((x, j) => (j === i ? { ...x, [k]: v } : x)) }));
  const toggleAllergen = id => setP(s => ({ ...s, allergenIds: s.allergenIds.includes(id) ? s.allergenIds.filter(a => a !== id) : [...s.allergenIds, id] }));

  const save = async e => {
    e.preventDefault();
    setMsg("");
    const body = { ...p, allergens: p.allergenIds, sortOrder: Number(p.sortOrder) || 0 };
    try {
      await api(initial?.id ? `/admin/products/${initial.id}` : "/admin/products", { method: initial?.id ? "PUT" : "POST", body, adminKey });
      onDone();
    } catch (err) {
      setErrors(err.fields || {});
      setMsg(err.message);
    }
  };

  return (
    <form className="admin-form" onSubmit={save} noValidate>
      {msg && <p className="alert" role="alert">{msg}</p>}
      <div className="form-grid form-grid--2">
        <Field label="Nombre" error={errors.name}><input className="input" value={p.name} onChange={set("name")} /></Field>
        <Field label="Slug (dirección)" hint="tarta-de-limon" error={errors.slug}><input className="input" value={p.slug} onChange={set("slug")} /></Field>
        <Field label="Descripción" error={errors.description} className="span-2"><textarea className="input" rows={3} value={p.description} onChange={set("description")} /></Field>
        <Field label="Categoría" error={errors.category}>
          <select className="input" value={p.category} onChange={set("category")}>
            {Object.entries(meta.categories).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
          </select>
        </Field>
        <Field label="Etiqueta" hint="Ej.: La más pedida" error={errors.badge} optional><input className="input" value={p.badge ?? ""} onChange={set("badge")} /></Field>
        <Field label="Ingredientes" error={errors.ingredients} className="span-2" optional><input className="input" value={p.ingredients ?? ""} onChange={set("ingredients")} /></Field>
        <Field label="Foto" hint="Nombre de una foto de la web (tarta-fresas-nata) o URL https://… de una foto propia" error={errors.photo} optional><input className="input" value={p.photo ?? ""} onChange={set("photo")} /></Field>
        <Field label="Orden en la carta" error={errors.sortOrder}><input className="input" type="number" min="0" max="999" value={p.sortOrder} onChange={set("sortOrder")} /></Field>
      </div>

      <fieldset className="admin-fieldset">
        <legend>Alérgenos</legend>
        <div className="admin-allergens">
          {Object.entries(meta.allergens).map(([id, label]) => (
            <label key={id} className="check"><input type="checkbox" checked={p.allergenIds.includes(id)} onChange={() => toggleAllergen(id)} /> {label}</label>
          ))}
        </div>
      </fieldset>

      <fieldset className="admin-fieldset">
        <legend>Tamaños y precios</legend>
        {errors.sizes && <p className="error small">{errors.sizes}</p>}
        {p.sizes.map((s, i) => (
          <div key={i} className="admin-size">
            <input className="input" aria-label={`Tamaño ${i + 1}`} placeholder="8 raciones" value={s.label} onChange={e => setSize(i, "label", e.target.value)} />
            <input className="input" aria-label={`Precio ${i + 1}`} type="number" min="0" step="0.5" placeholder="45" value={s.price} onChange={e => setSize(i, "price", e.target.value)} />
            <button type="button" className="btn btn--sm btn--ghost" onClick={() => setP(x => ({ ...x, sizes: x.sizes.filter((_, j) => j !== i) }))} disabled={p.sizes.length === 1}>Quitar</button>
          </div>
        ))}
        <button type="button" className="btn btn--sm btn--ghost" onClick={() => setP(x => ({ ...x, sizes: [...x.sizes, { label: "", price: "" }] }))}>Añadir tamaño</button>
      </fieldset>

      <div className="admin-checks">
        <label className="check"><input type="checkbox" checked={p.isActive} onChange={set("isActive")} /> Visible en la web</label>
        <label className="check"><input type="checkbox" checked={p.isFeatured} onChange={set("isFeatured")} /> Destacado en la portada</label>
      </div>
      <div className="btn-row">
        <button type="submit" className="btn">Guardar producto</button>
        <button type="button" className="btn btn--ghost" onClick={onDone}>Cancelar</button>
      </div>
    </form>
  );
}

function Products({ adminKey }) {
  const { data, error, loading, reload } = useAdmin("/admin/products", adminKey);
  const [editing, setEditing] = useState(null); // null | "new" | product
  const done = () => { setEditing(null); reload(); };

  return (
    <section aria-labelledby="t-prod">
      <div className="admin-toolbar">
        <h2 id="t-prod">Carta</h2>
        {!editing && <button type="button" className="btn btn--sm" onClick={() => setEditing("new")}>Nuevo producto</button>}
      </div>
      {error && <p className="alert" role="alert">{error.message}</p>}
      {loading && !data && <p role="status">Cargando…</p>}
      {editing && data && <ProductForm initial={editing === "new" ? null : editing} meta={data} adminKey={adminKey} onDone={done} />}
      {!editing && (
        <table className="admin-table">
          <thead><tr><th>Producto</th><th>Categoría</th><th>Desde</th><th>Estado</th><th><span className="visually-hidden">Acciones</span></th></tr></thead>
          <tbody>
            {data?.products.filter(p => p.slug !== "tarta-personalizada").map(p => (
              <tr key={p.id}>
                <td>{p.name}{p.isFeatured && <span className="chip" style={{ marginLeft: 8 }}>Portada</span>}</td>
                <td>{p.categoryLabel}</td>
                <td>{euro(p.basePrice)}</td>
                <td>{p.isActive ? "Visible" : <span className="muted">Oculto{!p.photo && " · sin foto"}</span>}</td>
                <td><button type="button" className="btn btn--sm btn--ghost" onClick={() => setEditing(p)}>Editar</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}

/* ── Opiniones ─────────────────────────────────────────────── */
function Reviews({ adminKey }) {
  const { data, error, reload } = useAdmin("/admin/reviews", adminKey);
  const [r, setR] = useState({ author: "", text: "", rating: 5, occasion: "", isPublished: true });
  const [errors, setErrors] = useState({});
  const set = k => e => setR(s => ({ ...s, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value }));

  const add = async e => {
    e.preventDefault();
    try {
      await api("/admin/reviews", { method: "POST", body: { ...r, rating: Number(r.rating) }, adminKey });
      setR({ author: "", text: "", rating: 5, occasion: "", isPublished: true });
      setErrors({});
      reload();
    } catch (err) { setErrors(err.fields || { text: err.message }); }
  };
  const toggle = async rv => {
    await api(`/admin/reviews/${rv.id}`, { method: "PATCH", body: { ...rv, isPublished: !rv.isPublished }, adminKey });
    reload();
  };
  const remove = async rv => {
    if (!window.confirm(`¿Borrar la opinión de ${rv.author}? No se puede deshacer.`)) return;
    await api(`/admin/reviews/${rv.id}`, { method: "DELETE", adminKey });
    reload();
  };

  return (
    <section aria-labelledby="t-rev">
      <div className="admin-toolbar"><h2 id="t-rev">Opiniones</h2></div>
      <p className="muted small" style={{ marginBottom: 16 }}>Copia aquí opiniones reales (de WhatsApp, Instagram o Google) con permiso del cliente. En la portada salen las publicadas.</p>
      <form className="admin-form" onSubmit={add} noValidate>
        <div className="form-grid form-grid--2">
          <Field label="Nombre" hint="Ej.: Lucía M." error={errors.author}><input className="input" value={r.author} onChange={set("author")} /></Field>
          <Field label="Ocasión" error={errors.occasion} optional><input className="input" value={r.occasion} onChange={set("occasion")} /></Field>
          <Field label="Opinión" error={errors.text} className="span-2"><textarea className="input" rows={3} value={r.text} onChange={set("text")} /></Field>
          <Field label="Puntuación" error={errors.rating}>
            <select className="input" value={r.rating} onChange={set("rating")}>{[5, 4, 3, 2, 1].map(n => <option key={n} value={n}>{n} de 5</option>)}</select>
          </Field>
          <label className="check" style={{ alignSelf: "end" }}><input type="checkbox" checked={r.isPublished} onChange={set("isPublished")} /> Publicar ya</label>
        </div>
        <button type="submit" className="btn btn--sm">Añadir opinión</button>
      </form>
      {error && <p className="alert" role="alert">{error.message}</p>}
      <ul className="admin-list">
        {data?.reviews.map(rv => (
          <li key={rv.id} className="admin-card">
            <p>«{rv.text}»</p>
            <p className="small muted">{rv.author}{rv.occasion && ` · ${rv.occasion}`} · {rv.rating}/5 · {rv.isPublished ? "Publicada" : "Borrador"}</p>
            <div className="btn-row">
              <button type="button" className="btn btn--sm btn--ghost" onClick={() => toggle(rv)}>{rv.isPublished ? "Ocultar" : "Publicar"}</button>
              <button type="button" className="btn btn--sm btn--ghost" onClick={() => remove(rv)}>Borrar</button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ── Contenedor ────────────────────────────────────────────── */
const TABS = [["orders", "Encargos"], ["messages", "Consultas"], ["products", "Carta"], ["reviews", "Opiniones"]];

export default function Admin() {
  useMeta({ title: "Panel", noindex: true });
  const [adminKey, setAdminKey] = useState(() => sessionStorage.getItem(KEY_STORAGE) || "");
  const [input, setInput] = useState("");
  const [loginError, setLoginError] = useState("");
  const [tab, setTab] = useState("orders");
  const [summary, setSummary] = useState(null);

  useEffect(() => {
    if (!adminKey) return;
    api("/admin/summary", { adminKey })
      .then(setSummary)
      .catch(err => {
        if (err.status === 401) { sessionStorage.removeItem(KEY_STORAGE); setAdminKey(""); setLoginError("Clave incorrecta"); }
        else setLoginError(err.message);
      });
  }, [adminKey, tab]);

  const login = e => {
    e.preventDefault();
    sessionStorage.setItem(KEY_STORAGE, input.trim());
    setAdminKey(input.trim());
    setLoginError("");
  };

  if (!adminKey) {
    return (
      <main id="contenido" className="page-top">
        <section className="wrap section" style={{ paddingTop: 0, maxWidth: 480 }}>
          <h1 style={{ fontSize: "var(--fs-2xl)", marginBottom: 24 }}>Panel del obrador</h1>
          <form className="form-card" onSubmit={login}>
            {loginError && <p className="alert" role="alert">{loginError}</p>}
            <Field label="Clave de acceso" hint="La ADMIN_API_KEY de backend/.env"><input className="input" type="password" autoComplete="current-password" value={input} onChange={e => setInput(e.target.value)} /></Field>
            <button type="submit" className="btn">Entrar</button>
          </form>
        </section>
      </main>
    );
  }

  return (
    <main id="contenido" className="page-top admin">
      <div className="wrap section" style={{ paddingTop: 0 }}>
        <div className="admin-head">
          <h1>Panel del obrador</h1>
          <button type="button" className="btn btn--sm btn--ghost" onClick={() => { sessionStorage.removeItem(KEY_STORAGE); setAdminKey(""); }}>Salir</button>
        </div>
        {loginError && <p className="alert" role="alert">{loginError}</p>}
        <div className="admin-tabs" role="tablist" aria-label="Secciones del panel">
          {TABS.map(([id, label]) => (
            <button key={id} type="button" role="tab" aria-selected={tab === id} className="filter" aria-pressed={tab === id} onClick={() => setTab(id)}>
              {label}
              {id === "orders" && summary?.pendingOrders > 0 && <span className="admin-badge">{summary.pendingOrders}</span>}
              {id === "messages" && summary?.newMessages > 0 && <span className="admin-badge">{summary.newMessages}</span>}
            </button>
          ))}
        </div>
        <div role="tabpanel">
          {tab === "orders" && <Orders adminKey={adminKey} />}
          {tab === "messages" && <Messages adminKey={adminKey} />}
          {tab === "products" && <Products adminKey={adminKey} />}
          {tab === "reviews" && <Reviews adminKey={adminKey} />}
        </div>
      </div>
    </main>
  );
}
