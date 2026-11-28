import { useState } from "react";
import { Link } from "react-router-dom";
import { Check, Plus } from "lucide-react";
import { useCart } from "../../context/CartContext";
import { euro } from "../../lib/format";
import Photo from "../Photo";
import "./Catalog.css";

/** Tarjeta de la carta: foto grande, descripción, alérgenos y selector de tamaño. */
export default function ProductCard({ product, headingLevel = 3, priority = false }) {
  const { add } = useCart();
  const [sizeLabel, setSizeLabel] = useState(product.sizes[0]?.label);
  const [added, setAdded] = useState(false);
  const size = product.sizes.find(s => s.label === sizeLabel) ?? product.sizes[0];
  const H = `h${headingLevel}`;

  const onAdd = () => {
    add({
      type: "product",
      productSlug: product.slug,
      name: product.name,
      photo: product.photo,
      sizeLabel: size.label,
      unitPrice: size.price,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  return (
    <article className="product-card">
      <Link to={`/carta/${product.slug}`} className="product-card__media" tabIndex={-1} aria-hidden="true">
        <Photo name={product.photo} ratio="4x5" zoom priority={priority} sizes="(min-width: 900px) 33vw, (min-width: 640px) 50vw, 50vw" />
        {product.badge && <span className="product-card__badge">{product.badge}</span>}
      </Link>

      <div className="product-card__body">
        <p className="product-card__cat">{product.categoryLabel}</p>
        <H className="product-card__title">
          <Link to={`/carta/${product.slug}`}>{product.name}</Link>
        </H>
        <p className="product-card__desc">{product.description}</p>

        {product.allergens.length > 0 && (
          <p className="product-card__allergens">
            <span className="visually-hidden">Alérgenos: </span>
            Contiene {product.allergens.map(a => a.label.toLowerCase()).join(", ")}
          </p>
        )}

        <div className="product-card__buy">
          {product.sizes.length > 1 ? (
            <label className="product-card__size">
              <span className="visually-hidden">Tamaño de {product.name}</span>
              <select className="input" value={size.label} onChange={e => setSizeLabel(e.target.value)}>
                {product.sizes.map(s => <option key={s.label} value={s.label}>{s.label} · {euro(s.price)}</option>)}
              </select>
            </label>
          ) : (
            <p className="product-card__single">{size.label}</p>
          )}
          <p className="product-card__price" aria-live="polite">{euro(size.price)}</p>
        </div>

        <button type="button" className={`btn btn--block add-btn${added ? " is-added" : ""}`} onClick={onAdd}>
          {added ? <><Check size={18} aria-hidden="true" /> Añadida</> : <><Plus size={18} aria-hidden="true" /> Añadir al encargo</>}
        </button>

        {/* Móvil: tarjeta compacta; tamaño, alérgenos y descripción en la ficha */}
        <div className="product-card__compact">
          <p className="product-card__from">desde <strong>{euro(product.basePrice)}</strong></p>
          <Link to={`/carta/${product.slug}`} className="btn btn--sm btn--block" aria-label={`Elegir tamaño de ${product.name}`}>Elegir</Link>
        </div>
      </div>
    </article>
  );
}
