/**
 * CartDrawer — panel lateral del carrito
 */

import { X, CreditCard } from "lucide-react";
import { useCart } from "../../context/CartContext";
import { LogoMark } from "../ui/Illustrations";
import Button from "../ui/Button";
import CartItem from "./CartItem";

const SHIPPING_FREE_FROM = 60;
const SHIPPING_COST      = 6;

export default function CartDrawer({ setPage }) {
  const { cart, dispatch, open, setOpen, total, count } = useCart();

  if (!open) return null;

  const shipping = total >= SHIPPING_FREE_FROM ? 0 : SHIPPING_COST;

  return (
    <>
      <div
        onClick={() => setOpen(false)}
        style={{
          position: "fixed", inset: 0,
          background: "rgba(24, 40, 28, 0.45)",
          zIndex: 1100, animation: "fadeIn 0.3s",
        }}
      />
      <aside
        style={{
          position: "fixed", top: 0, right: 0, bottom: 0,
          width: "min(400px, 92vw)",
          background: "var(--linen)",
          zIndex: 1101,
          display: "flex", flexDirection: "column",
          animation: "slideR 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
          boxShadow: "-16px 0 48px rgba(24, 40, 28, 0.1)",
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: "18px 22px",
            borderBottom: "1px solid var(--border)",
            display: "flex", justifyContent: "space-between", alignItems: "center",
            background: "var(--cream)",
          }}
        >
          <div>
            <h3 style={{
              fontFamily: "'DM Serif Display', serif",
              fontSize: 20, color: "var(--ink)",
            }}>
              Tu encargo
            </h3>
            <p className="sans" style={{ fontSize: 11.5, color: "var(--gold)", marginTop: 1 }}>
              {count} {count === 1 ? "tarta" : "tartas"}
            </p>
          </div>
          <button onClick={() => setOpen(false)} aria-label="Cerrar carrito">
            <X size={18} color="var(--ink)" strokeWidth={1.5} />
          </button>
        </div>

        {/* Items */}
        <div style={{ flex: 1, overflowY: "auto", padding: "14px 22px" }}>
          {cart.length === 0 ? (
            <div style={{ textAlign: "center", padding: "52px 16px" }}>
              <LogoMark size={44} color="var(--parchment)" />
              <p style={{
                fontFamily: "'DM Serif Display', serif",
                fontSize: 17, color: "var(--ink)", marginTop: 14,
              }}>
                Tu carrito está vacío
              </p>
              <p className="sans" style={{ fontSize: 12.5, color: "var(--dust)", marginTop: 6 }}>
                Explora el catálogo y añade tus tartas
              </p>
            </div>
          ) : (
            cart.map(item => <CartItem key={item._key} item={item} />)
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div
            style={{
              padding: "16px 22px",
              borderTop: "1px solid var(--border)",
              background: "var(--cream)",
            }}
          >
            <div className="sans" style={{
              display: "flex", justifyContent: "space-between",
              fontSize: 12.5, color: "var(--dust)", marginBottom: 5,
            }}>
              <span>Subtotal</span>
              <span>{total.toFixed(2)}€</span>
            </div>
            <div className="sans" style={{
              display: "flex", justifyContent: "space-between",
              fontSize: 12.5, color: "var(--dust)", marginBottom: 12,
            }}>
              <span>Envío Madrid</span>
              <span style={{ color: shipping === 0 ? "var(--success)" : undefined }}>
                {shipping === 0 ? "Gratuito" : `${shipping}€`}
              </span>
            </div>
            <div style={{
              display: "flex", justifyContent: "space-between",
              alignItems: "center", marginBottom: 14,
            }}>
              <span style={{ fontFamily: "'DM Serif Display', serif", fontSize: 14 }}>
                Total
              </span>
              <span style={{ fontFamily: "'DM Serif Display', serif", fontSize: 22 }}>
                {(total + shipping).toFixed(2)}€
              </span>
            </div>
            <Button
              variant="dark"
              full
              onClick={() => {
                setOpen(false);
                setPage("checkout");
                window.scrollTo(0, 0);
              }}
            >
              <CreditCard size={15} strokeWidth={1.5} /> Confirmar encargo
            </Button>
            <button
              onClick={() => dispatch({ type: "CLEAR" })}
              className="sans"
              style={{
                width: "100%",
                fontSize: 12, color: "var(--dust)",
                marginTop: 8, padding: "6px 0",
              }}
            >
              Vaciar carrito
            </button>
          </div>
        )}
      </aside>
    </>
  );
}
