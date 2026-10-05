/**
 * ProductGrid — grid responsive de productos con scroll-reveal
 */

import ProductCard from "./ProductCard";
import AnimatedSection from "../ui/AnimatedSection";

export default function ProductGrid({ products, onSelect }) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(255px, 1fr))",
        gap: 20,
      }}
    >
      {products.map((p, i) => (
        <AnimatedSection key={p.id} delay={i * 0.04}>
          <ProductCard product={p} onSelect={onSelect} />
        </AnimatedSection>
      ))}
    </div>
  );
}
