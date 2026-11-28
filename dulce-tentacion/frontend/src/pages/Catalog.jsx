import { useSearchParams, Link } from "react-router-dom";
import { useApi, useMeta } from "../lib/hooks";
import ProductCard from "../components/catalog/ProductCard";
import PageHead from "../components/PageHead";

export default function Catalog() {
  useMeta({
    title: "La carta",
    description: "Tartas de cumpleaños, de boda y de queso, cupcakes, macarons, galletas decoradas y trufas. Precios por tamaño, ingredientes y alérgenos de cada producto.",
  });
  const [params, setParams] = useSearchParams();
  const active = params.get("categoria") || "";
  const cats = useApi("/products/categories");
  const list = useApi(`/products${active ? `?category=${encodeURIComponent(active)}` : ""}`);

  const total = cats.data?.categories.reduce((s, c) => s + c.count, 0);
  const select = id => setParams(id ? { categoria: id } : {}, { replace: true });

  return (
    <main id="contenido">
      <PageHead
        id="carta-title"
        eyebrow="La carta"
        title={<>Tartas y dulces <em>para encargar</em></>}
        lead={<>Cada producto con sus tamaños, precio, ingredientes y alérgenos. ¿Buscas algo que no está? <Link to="/personaliza" className="link">Diseña tu tarta</Link>.</>}
      />
      <section className="wrap page-body" aria-labelledby="carta-title">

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
            : list.data?.products.map((p, i) => <ProductCard key={p.slug} product={p} headingLevel={2} priority={i < 2} />)}
        </div>

        {list.data?.products.length === 0 && <p className="catalog-status">No hay productos en esta categoría ahora mismo.</p>}
      </section>
    </main>
  );
}
