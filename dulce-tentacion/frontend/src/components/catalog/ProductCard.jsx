/**
 * ProductCard — tarjeta de producto con hover instagram-style
 */

import { useState } from "react";
import { Star } from "lucide-react";
import { CakeIllustration } from "../ui/Illustrations";
import Badge from "../ui/Badge";
import { CATEGORY_LABELS } from "../../data/products";

export default function ProductCard({ product, onSelect }) {
  const [hov, setHov] = useState(false);

  const parsedSizes = product.sizes.map(s => {
    const parts = s.split("—");
    return { label: parts[0].trim(), price: parseFloat(parts[1]) };
  });

  const tagVariant =
    product.category === "BODAS" ? "premium" :
    product.tag === "Bestseller" ? "hot" : "default";

  return (
    <article
      onClick={() => onSelect(product)}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        background: "var(--linen)",
        cursor: "pointer",
        border: `1px solid ${hov ? "var(--gold)" : "var(--border)"}`,
        borderRadius: 3,
        transform: hov ? "translateY(-3px)" : "none",
        boxShadow: hov ? "0 12px 40px var(--shadow)" : "0 1px 6px var(--shadow)",
        transition: "all 0.35s cubic-bezier(0.16, 1, 0.3, 1)",
        overflow: "hidden",
      }}
    >
      {/* Image area */}
      <div
        style={{
          height: 210,
          background: product.bg,
          display: "flex", alignItems: "center", justifyContent: "center",
          position: "relative", overflow: "hidden",
        }}
      >
        {/* Grain texture */}
        <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.12 }}>
          <filter id={`noise${product.id}`}>
            <feTurbulence type="fractalNoise" baseFrequency=".65" numOctaves="3" stitchTiles="stitch" />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="100%" height="100%" filter={`url(#noise${product.id})`} />
        </svg>

        {/* Cake illustration */}
        <div style={{ transition: "transform 0.5s ease", transform: hov ? "scale(1.06)" : "scale(1)" }}>
          <CakeIllustration color={product.accent} opacity={0.55} size={88} />
        </div>

        {/* Badge */}
        {product.tag && (
          <div style={{ position: "absolute", top: 12, left: 12 }}>
            <Badge variant={tagVariant}>{product.tag}</Badge>
          </div>
        )}

        {/* Hover overlay */}
        <div
          style={{
            position: "absolute", inset: 0,
            background: "rgba(24, 40, 28, 0.6)",
            display: "flex", flexDirection: "column",
            alignItems: "center", justifyContent: "center",
            gap: 6, padding: "0 20px", textAlign: "center",
            opacity: hov ? 1 : 0,
            transition: "opacity 0.3s",
          }}
        >
          <p className="sans" style={{ fontSize: 11, color: "rgba(255,255,255,0.75)", lineHeight: 1.5 }}>
            {product.hashtags}
          </p>
          <p className="sans" style={{ fontSize: 11, color: "var(--gold-lt)", letterSpacing: "0.05em" }}>
            Ver detalles →
          </p>
        </div>
      </div>

      {/* Info */}
      <div style={{ padding: "15px 18px 18px" }}>
        {/* Rating + categoría */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
            <Star size={11} fill="var(--gold)" color="var(--gold)" />
            <span className="sans" style={{ fontSize: 11.5, color: "var(--gold)", fontWeight: 500 }}>
              {product.rating}
            </span>
            <span className="sans" style={{ fontSize: 11, color: "var(--dust)" }}>
              ({product.reviews})
            </span>
          </div>
          <span className="sans" style={{
            fontSize: 9.5, color: "var(--dust)",
            letterSpacing: "0.1em", textTransform: "uppercase",
          }}>
            {CATEGORY_LABELS[product.category]}
          </span>
        </div>

        <h3 style={{
          fontFamily: "'DM Serif Display', serif",
          fontSize: 18, color: "var(--ink)",
          marginBottom: 6, lineHeight: 1.2,
        }}>
          {product.name}
        </h3>

        <p className="sans" style={{
          fontSize: 12.5, color: "var(--dust)", lineHeight: 1.65,
          marginBottom: 14,
          display: "-webkit-box",
          WebkitLineClamp: 2, WebkitBoxOrient: "vertical",
          overflow: "hidden",
        }}>
          {product.desc}
        </p>

        <div style={{
          display: "flex", alignItems: "flex-end",
          justifyContent: "space-between",
          paddingTop: 12, borderTop: "1px solid var(--border)",
        }}>
          <div>
            <span className="sans" style={{
              fontSize: 10, color: "var(--dust)",
              letterSpacing: "0.08em", textTransform: "uppercase",
              display: "block", marginBottom: 2,
            }}>
              Desde
            </span>
            <span style={{
              fontFamily: "'DM Serif Display', serif",
              fontSize: 22, color: "var(--ink)",
            }}>
              {parsedSizes[0]?.price}€
            </span>
          </div>
          <span className="sans" style={{ fontSize: 11.5, color: "var(--pine)", fontWeight: 500 }}>
            {product.sizes.length} tamaños
          </span>
        </div>
      </div>
    </article>
  );
}
