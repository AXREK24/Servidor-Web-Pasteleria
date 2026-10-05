/**
 * FeaturedProducts — sección "Más pedidas" del home
 */

import { ArrowRight } from "lucide-react";
import { Eyebrow } from "../ui/Illustrations";
import AnimatedSection from "../ui/AnimatedSection";
import Button from "../ui/Button";
import ProductCard from "../catalog/ProductCard";
import { PRODUCTS, CATEGORIES } from "../../data/products";

export default function FeaturedProducts({ setPage }) {
  const featured = PRODUCTS.filter(p => p.tag).slice(0, 4);

  return (
    <>
      {/* Ticker de categorías */}
      <div style={{
        background: "var(--pine)", overflow: "hidden",
        padding: "12px 0",
        borderTop: "1px solid rgba(255,255,255,0.06)",
      }}>
        <div style={{
          display: "flex",
          animation: "marqL 18s linear infinite",
          whiteSpace: "nowrap",
        }}>
          {[...Array(3)].flatMap((_, rep) =>
            CATEGORIES.slice(1).map((c, i) => (
              <span
                key={`${c.id}-${rep}-${i}`}
                className="sans"
                style={{
                  fontSize: 11.5, fontWeight: 500,
                  letterSpacing: "0.12em", textTransform: "uppercase",
                  color: "rgba(255,255,255,0.55)",
                  marginRight: 40,
                  display: "inline-flex", alignItems: "center", gap: 12,
                }}
              >
                {c.label}
                <span style={{ color: "var(--gold-lt)", fontSize: 9 }}>✦</span>
              </span>
            ))
          )}
        </div>
      </div>

      {/* Featured products */}
      <section style={{ padding: "80px 32px", background: "var(--linen)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <AnimatedSection>
            <div style={{
              display: "flex", alignItems: "flex-end",
              justifyContent: "space-between",
              marginBottom: 48, flexWrap: "wrap", gap: 16,
            }}>
              <div>
                <Eyebrow text="Creaciones de Dinamar" />
                <h2 style={{
                  fontFamily: "'DM Serif Display', serif",
                  fontSize: "clamp(28px, 4vw, 42px)",
                  color: "var(--ink)", lineHeight: 1.1,
                }}>
                  Tartas más pedidas
                </h2>
              </div>
              <Button variant="outline" onClick={() => { setPage("catalog"); window.scrollTo(0, 0); }}>
                Ver todo el catálogo <ArrowRight size={14} strokeWidth={1.5} />
              </Button>
            </div>
          </AnimatedSection>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(255px, 1fr))",
            gap: 20,
          }}>
            {featured.map((p, i) => (
              <AnimatedSection key={p.id} delay={i * 0.09}>
                <ProductCard product={p} onSelect={() => { setPage("catalog"); window.scrollTo(0, 0); }} />
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
