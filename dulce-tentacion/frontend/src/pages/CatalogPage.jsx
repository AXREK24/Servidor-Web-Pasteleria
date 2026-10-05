/**
 * CatalogPage — listado de tartas con filtro por categoría
 */

import { useState } from "react";
import { Eyebrow, Divider } from "../components/ui/Illustrations";
import ProductGrid from "../components/catalog/ProductGrid";
import ProductModal from "../components/catalog/ProductModal";
import CategoryFilter from "../components/catalog/CategoryFilter";
import { PRODUCTS } from "../data/products";

export default function CatalogPage() {
  const [filter, setFilter]     = useState("todas");
  const [selected, setSelected] = useState(null);

  const filtered = filter === "todas"
    ? PRODUCTS
    : PRODUCTS.filter(p => p.category === filter);

  return (
    <main style={{ paddingTop: 80 }}>
      {/* Header */}
      <div style={{ padding: "52px 32px 44px", background: "var(--cream)", textAlign: "center" }}>
        <Eyebrow text="Tartas personalizadas Madrid" />
        <h1 style={{
          fontFamily: "'DM Serif Display', serif",
          fontSize: "clamp(32px, 5vw, 52px)",
          color: "var(--ink)", marginBottom: 24,
        }}>
          Catálogo
        </h1>
        <Divider />
        <div style={{ marginTop: 28 }}>
          <CategoryFilter active={filter} onChange={setFilter} />
        </div>
      </div>

      {/* Grid */}
      <div style={{ padding: "24px 32px 80px", maxWidth: 1240, margin: "0 auto" }}>
        <p className="sans" style={{
          fontSize: 11.5, color: "var(--dust)",
          letterSpacing: "0.08em", textTransform: "uppercase",
          marginBottom: 22,
        }}>
          {filtered.length} diseño{filtered.length !== 1 && "s"} disponibles
        </p>

        <ProductGrid products={filtered} onSelect={setSelected} />
      </div>

      {selected && <ProductModal product={selected} onClose={() => setSelected(null)} />}
    </main>
  );
}
