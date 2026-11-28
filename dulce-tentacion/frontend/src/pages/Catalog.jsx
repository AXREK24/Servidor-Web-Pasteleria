import { useSearchParams, Link } from "react-router-dom";
import { useApi, useMeta, useReveal } from "../lib/hooks";
import ProductCard from "../components/catalog/ProductCard";

export default function Catalog() {
  useMeta({
    title: "La carta",
    description: "Tartas de cumpleaños, de boda y de queso, cupcakes, macarons, galletas decoradas y trufas. Precios por tamaño, ingredientes y alérgenos de cada producto.",
  });
  const [params, setParams] = useSearchParams();
  const active = params.get("categoria") || "";
  const cats = useApi("/products/categories");
  const list = useApi(`/products${active ? `?category=${encodeURIComponent(active)}` : ""}`);
  const headRef = useReveal();

  const total = cats.data?.categories.reduce((s, c) => s + c.count, 0);
  const select = id => setParams(id ? { categoria: id } : {}, { replace: true });

  return (
    <main id="contenido" className="page-top">
      <section className="wrap section" style={{ paddingTop: 0 }} aria-labelledby="carta-title">
        <div ref={headRef} className="section-head">
          <p className="eyebrow">La carta</p>
          <h1 id="carta-title">Tartas y dulces para encargar</h1>
          <p className="lead">Cada producto tiene sus tamaños, precio, ingredientes y alérgenos. ¿Buscas algo que no está? <Link to="/personaliza" className="link">Diseña tu tarta</Link>.</p>
        </div>

        {cats.data && (
          <ul className="filters" aria-label="Filtrar por categoría">
            <li><button type="button" className="filter" aria-pressed={!active} onClick={() => select("")}>Todo<span className="filter__count">{total}</span></button></li>
            {cats.data.categories.map(c => (
              <li key={c.id}>
                <button type="button" className="filter" aria-pressed={active === c.id} onClick={() => select(c.id)}>
                  {c.label}<span className="filter__count">{c.count}</span>
                </button>
              </li>
            ))}
          </ul>
        )}

        {list.error && <p className="alert" role="alert">{list.error.message}</p>}

        <div className="grid grid--3" aria-busy={list.loading}>
          {list.loading && !list.data
            ? Array.from({ length: 6 }, (_, i) => <div key={i} className="skeleton skeleton-card" aria-hidden="true" />)
            : list.data?.products.map(p => <ProductCard key={p.slug} product={p} headingLevel={2} />)}
        </div>

        {list.data?.products.length === 0 && <p className="catalog-status">No hay productos en esta categoría ahora mismo.</p>}
      </section>
    </main>
  );
}
