import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Check, Plus } from "lucide-react";
import { useApi, useMeta } from "../lib/hooks";
import { useCart } from "../context/CartContext";
import { euro } from "../lib/format";
import Photo from "../components/Photo";
import Field from "../components/Field";
import NotFound from "./NotFound";
import "./ProductPage.css";

export default function ProductPage() {
  const { slug } = useParams();
  const { data: product, error, loading } = useApi(`/products/${encodeURIComponent(slug)}`);
  const { add } = useCart();
  const [sizeLabel, setSizeLabel] = useState(null);
  const [note, setNote] = useState("");
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  useMeta({
    title: product?.name ?? "La carta",
    description: product ? `${product.description} Desde ${euro(product.basePrice)}.` : undefined,
    path: `/carta/${slug}`,
  });

  if (error?.status === 404) return <NotFound />;
  if (loading || !product) {
    return <main id="contenido" className="page-top wrap"><p className="catalog-status" role="status">{error ? error.message : "Cargando…"}</p></main>;
  }

  const size = product.sizes.find(s => s.label === sizeLabel) ?? product.sizes[0];

  const onSubmit = e => {
    e.preventDefault();
    add({
      type: "product", productSlug: product.slug, name: product.name, photo: product.photo,
      sizeLabel: size.label, unitPrice: size.price, quantity: qty, note: note.trim() || undefined,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <main id="contenido" className="page-top">
      <div className="wrap">
        <Link to="/carta" className="link back-link"><ArrowLeft size={16} aria-hidden="true" /> Volver a la carta</Link>
        <div className="product-detail">
          <Photo name={product.photo} ratio="4x5" priority sizes="(min-width: 900px) 50vw, 100vw" />

          <div className="product-detail__info">
            <p className="eyebrow">{product.categoryLabel}</p>
            <h1>{product.name}</h1>
            <p className="lead">{product.description}</p>

            <form className="product-detail__form" onSubmit={onSubmit}>
              <fieldset className="field">
                <legend>Tamaño</legend>
                <div className="choices">
                  {product.sizes.map(s => (
                    <label key={s.label} className="choice">
                      <input type="radio" name="size" value={s.label} checked={size.label === s.label} onChange={() => setSizeLabel(s.label)} />
                      <span>{s.label}</span>
                      <span className="choice__price">{euro(s.price)}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <Field label="Nombre o dedicatoria" hint="Máximo 60 caracteres. Sin coste." optional>
                <input className="input" maxLength={60} value={note} onChange={e => setNote(e.target.value)} />
              </Field>

              <div className="product-detail__buy">
                <div className="qty" role="group" aria-label="Cantidad">
                  <button type="button" onClick={() => setQty(q => Math.max(1, q - 1))} disabled={qty <= 1} aria-label="Quitar uno">−</button>
                  <span aria-live="polite">{qty}</span>
                  <button type="button" onClick={() => setQty(q => Math.min(20, q + 1))} aria-label="Añadir uno">+</button>
                </div>
                <button type="submit" className={`btn add-btn${added ? " is-added" : ""}`} style={{ flex: 1 }}>
                  {added ? <><Check size={18} aria-hidden="true" /> Añadida al encargo</> : <><Plus size={18} aria-hidden="true" /> Añadir · {euro(size.price * qty)}</>}
                </button>
              </div>
            </form>

            <dl className="spec">
              {product.ingredients && (<div><dt>Ingredientes</dt><dd>{product.ingredients}</dd></div>)}
              <div>
                <dt>Alérgenos</dt>
                <dd>
                  {product.allergens.length
                    ? <ul className="chips">{product.allergens.map(a => <li key={a.id} className="chip">{a.label}</li>)}</ul>
                    : "Consúltanos"}
                  <p className="small muted" style={{ marginTop: 8 }}>Elaborado en un obrador donde se manipulan gluten, huevo, leche, soja y frutos de cáscara.</p>
                </dd>
              </div>
              <div><dt>Antelación</dt><dd>Encárgalo con 3 días como mínimo.</dd></div>
            </dl>
          </div>
        </div>
      </div>
    </main>
  );
}
