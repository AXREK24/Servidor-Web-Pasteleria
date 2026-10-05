/**
 * ProductModal — detalle del producto con selector de tamaño
 */

import { useState } from "react";
import { X, Star, ShoppingBag, MessageCircle } from "lucide-react";
import { CakeIllustration } from "../ui/Illustrations";
import Button from "../ui/Button";
import { useCart } from "../../context/CartContext";
import { BUSINESS } from "../../data/products";

export default function ProductModal({ product, onClose }) {
  const { dispatch, setOpen } = useCart();
  const [selIdx, setSelIdx] = useState(0);

  if (!product) return null;

  const sizes = product.sizes.map(s => {
    const parts = s.split("—");
    return { label: parts[0].trim(), price: parseFloat(parts[1]) };
  });

  function add() {
    dispatch({
      type: "ADD",
      item: {
        id: product.id,
        slug: product.slug,
        name: product.name,
        bg: product.bg,
        accent: product.accent,
        unitPrice: sizes[selIdx].price,
        selectedSize: sizes[selIdx].label,
      },
    });
    onClose();
    setTimeout(() => setOpen(true), 300);
  }

  const waUrl = `${BUSINESS.whatsapp}?text=Hola%20Dinamar!%20Me%20interesa%20la%20${encodeURIComponent(product.name)}`;

  return (
    <>
      <div
        onClick={onClose}
        style={{
          position: "fixed", inset: 0,
          background: "rgba(24, 40, 28, 0.55)",
          zIndex: 1200, animation: "fadeIn 0.3s",
        }}
      />
      <div
        style={{
          position: "fixed", top: "50%", left: "50%",
          transform: "translate(-50%, -50%)",
          width: "min(520px, 94vw)", maxHeight: "88vh",
          overflowY: "auto",
          background: "var(--linen)",
          zIndex: 1201, borderRadius: 4,
          animation: "scaleIn 0.35s cubic-bezier(0.16, 1, 0.3, 1)",
          boxShadow: "0 32px 80px rgba(24, 40, 28, 0.18)",
        }}
      >
        <button
          onClick={onClose}
          style={{
            position: "absolute", top: 14, right: 14, zIndex: 2,
            width: 32, height: 32, borderRadius: "50%",
            background: "var(--linen)",
            border: "1px solid var(--border)",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}
          aria-label="Cerrar"
        >
          <X size={15} color="var(--ink)" strokeWidth={1.5} />
        </button>

        {/* Image header */}
        <div
          style={{
            height: 240,
            background: product.bg,
            display: "flex", alignItems: "center", justifyContent: "center",
            position: "relative", overflow: "hidden",
          }}
        >
          <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.12 }}>
            <filter id="noise_modal">
              <feTurbulence type="fractalNoise" baseFrequency=".65" numOctaves="3" stitchTiles="stitch" />
              <feColorMatrix type="saturate" values="0" />
            </filter>
            <rect width="100%" height="100%" filter="url(#noise_modal)" />
          </svg>
          <CakeIllustration color={product.accent} opacity={0.55} size={110} />
          <div style={{ position: "absolute", bottom: 14, left: 14 }}>
            <span className="sans" style={{
              fontSize: 10, color: "rgba(255,255,255,0.7)",
              letterSpacing: "0.06em",
            }}>
              {product.hashtags}
            </span>
          </div>
        </div>

        <div style={{ padding: "22px 26px 28px" }}>
          {/* Rating */}
          <div style={{ display: "flex", alignItems: "center", gap: 5, marginBottom: 10 }}>
            {[1, 2, 3, 4, 5].map(i => (
              <Star key={i} size={12} fill="var(--gold)" color="var(--gold)" />
            ))}
            <span className="sans" style={{ fontSize: 11.5, color: "var(--dust)", marginLeft: 4 }}>
              ({product.reviews} encargos)
            </span>
          </div>

          <h2 style={{
            fontFamily: "'DM Serif Display', serif",
            fontSize: 26, color: "var(--ink)",
            marginBottom: 10, lineHeight: 1.15,
          }}>
            {product.name}
          </h2>

          <p className="sans" style={{
            fontSize: 13.5, color: "var(--dust)",
            lineHeight: 1.75, marginBottom: 22,
          }}>
            {product.desc}
          </p>

          {/* Size selector */}
          <div style={{ marginBottom: 22 }}>
            <p className="sans" style={{
              fontSize: 10, fontWeight: 500,
              letterSpacing: "0.15em", textTransform: "uppercase",
              color: "var(--ink)", marginBottom: 10,
            }}>
              Tamaño
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {sizes.map((s, i) => {
                const isSel = selIdx === i;
                return (
                  <button
                    key={i}
                    onClick={() => setSelIdx(i)}
                    className="sans"
                    style={{
                      padding: "9px 16px", borderRadius: 2,
                      fontSize: 12.5, transition: "all 0.2s",
                      border: `1.5px solid ${isSel ? "var(--gold)" : "var(--border)"}`,
                      background: isSel ? "var(--gold-pale)" : "transparent",
                      color: isSel ? "var(--ink)" : "var(--dust)",
                      fontWeight: isSel ? 500 : 400,
                    }}
                  >
                    {s.label} · {s.price}€
                  </button>
                );
              })}
            </div>
          </div>

          {/* CTA row */}
          <div style={{
            display: "flex", alignItems: "center",
            gap: 14, paddingTop: 18,
            borderTop: "1px solid var(--border)",
          }}>
            <span style={{
              fontFamily: "'DM Serif Display', serif",
              fontSize: 26, color: "var(--ink)",
            }}>
              {sizes[selIdx]?.price}€
            </span>
            <Button variant="dark" onClick={add} full>
              <ShoppingBag size={15} strokeWidth={1.5} /> Añadir al encargo
            </Button>
          </div>

          <div style={{ marginTop: 12, textAlign: "center" }}>
            <Button href={waUrl} variant="outline" small>
              <MessageCircle size={13} strokeWidth={1.5} /> Consultar por WhatsApp
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
