/**
 * CartItem — fila del carrito con controles de cantidad
 */

import { Plus, Minus, Trash2 } from "lucide-react";
import { CakeIllustration } from "../ui/Illustrations";
import { useCart } from "../../context/CartContext";

export default function CartItem({ item }) {
  const { dispatch } = useCart();

  return (
    <div
      style={{
        display: "flex", gap: 13,
        padding: "13px 0",
        borderBottom: "1px solid var(--parchment)",
        animation: "fadeIn 0.3s",
      }}
    >
      {/* Thumbnail */}
      <div
        style={{
          width: 56, height: 56, borderRadius: 4,
          background: item.bg || "var(--cream)",
          display: "flex", alignItems: "center", justifyContent: "center",
          flexShrink: 0,
        }}
      >
        <CakeIllustration color={item.accent || "var(--ink)"} opacity={0.35} size={44} />
      </div>

      {/* Info */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <p style={{
          fontFamily: "'DM Serif Display', serif",
          fontSize: 14, color: "var(--ink)",
          marginBottom: 1, lineHeight: 1.2,
        }}>
          {item.name}
        </p>
        <p className="sans" style={{ fontSize: 11, color: "var(--dust)", marginBottom: 8 }}>
          {item.selectedSize}
        </p>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          {/* Qty controls */}
          <div style={{
            display: "flex", alignItems: "center", gap: 8,
            border: "1px solid var(--border)",
            borderRadius: 2, padding: "2px 6px",
          }}>
            <button
              onClick={() => dispatch({ type: "DEC", key: item._key })}
              style={{ width: 24, height: 24, display: "flex", alignItems: "center", justifyContent: "center" }}
              aria-label="Disminuir"
            >
              <Minus size={12} color="var(--ink)" strokeWidth={1.5} />
            </button>
            <span className="sans" style={{ fontSize: 13, fontWeight: 500, minWidth: 16, textAlign: "center" }}>
              {item.qty}
            </span>
            <button
              onClick={() => dispatch({ type: "INC", key: item._key })}
              style={{ width: 24, height: 24, display: "flex", alignItems: "center", justifyContent: "center" }}
              aria-label="Aumentar"
            >
              <Plus size={12} color="var(--ink)" strokeWidth={1.5} />
            </button>
          </div>

          {/* Price + remove */}
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{
              fontFamily: "'DM Serif Display', serif",
              fontSize: 15, color: "var(--ink)",
            }}>
              {(item.unitPrice * item.qty).toFixed(2)}€
            </span>
            <button
              onClick={() => dispatch({ type: "REMOVE", key: item._key })}
              aria-label="Eliminar"
            >
              <Trash2 size={13} color="var(--dust)" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
