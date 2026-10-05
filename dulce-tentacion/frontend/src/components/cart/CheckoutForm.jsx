/**
 * CheckoutForm — flujo de checkout en 3 pasos
 * ─────────────────────────────────────────────────────────────
 * Paso 1: Datos de entrega (matches Order fields)
 * Paso 2: Revisión del pedido
 * Paso 3: Pago (estructura para Stripe)
 *
 * En producción, el handleSubmit final hace POST /api/orders
 * que devuelve { checkoutUrl } de Stripe → redirige al pago.
 */

import { useState } from "react";
import { Check, CreditCard, ChevronLeft } from "lucide-react";
import { CakeIllustration, LogoMark } from "../ui/Illustrations";
import Button from "../ui/Button";
import { useCart } from "../../context/CartContext";

const SHIPPING_FREE_FROM = 60;
const SHIPPING_COST      = 6;

const inputStyle = {
  width: "100%", padding: "10px 13px",
  border: "1px solid var(--border)", borderRadius: 2,
  fontSize: 13, fontFamily: "'Outfit', sans-serif",
  background: "var(--linen)", color: "var(--ink)",
  outline: "none",
};

export default function CheckoutForm({ setPage }) {
  const { cart, dispatch, total } = useCart();
  const [step, setStep] = useState(1);
  const [done, setDone] = useState(false);
  const [orderNum] = useState(() => `DT-${Math.random().toString(36).slice(2, 7).toUpperCase()}`);
  const [form, setForm] = useState({
    name: "", email: "", phone: "",
    address: "", city: "Madrid", zip: "",
    notes: "", eventDate: "",
  });

  const shipping = total >= SHIPPING_FREE_FROM ? 0 : SHIPPING_COST;

  // Estados especiales: carrito vacío
  if (!cart.length && !done) {
    return (
      <div style={{ paddingTop: 140, textAlign: "center", minHeight: "60vh" }}>
        <LogoMark size={48} color="var(--border)" />
        <h2 style={{
          fontFamily: "'DM Serif Display', serif",
          fontSize: 24, color: "var(--ink)", marginTop: 16,
        }}>
          Tu carrito está vacío
        </h2>
        <div style={{ marginTop: 20 }}>
          <Button variant="dark" onClick={() => { setPage("catalog"); window.scrollTo(0, 0); }}>
            Ver catálogo
          </Button>
        </div>
      </div>
    );
  }

  // Confirmación final
  if (done) {
    return (
      <div style={{
        paddingTop: 120, textAlign: "center",
        padding: "120px 32px", minHeight: "70vh",
      }}>
        <div style={{
          width: 64, height: 64, borderRadius: "50%",
          background: "var(--success)",
          display: "flex", alignItems: "center", justifyContent: "center",
          margin: "0 auto 18px", animation: "scaleIn 0.5s",
        }}>
          <Check size={28} color="white" strokeWidth={1.5} />
        </div>
        <h2 style={{
          fontFamily: "'DM Serif Display', serif",
          fontSize: 30, color: "var(--ink)", marginBottom: 8,
        }}>
          ¡Encargo confirmado!
        </h2>
        <p className="sans" style={{ fontSize: 14, color: "var(--dust)", marginBottom: 6 }}>
          Nº de pedido: <strong>{orderNum}</strong>
        </p>
        <p className="sans" style={{
          fontSize: 13, color: "var(--dust)",
          marginBottom: 28, maxWidth: 380, margin: "0 auto 28px",
        }}>
          Dinamar se pondrá en contacto contigo en las próximas 24 h
          para confirmar todos los detalles.
        </p>
        <Button variant="dark" onClick={() => {
          dispatch({ type: "CLEAR" });
          setPage("home");
          window.scrollTo(0, 0);
        }}>
          Volver al inicio
        </Button>
      </div>
    );
  }

  return (
    <main style={{
      paddingTop: 100, padding: "100px 32px 80px",
      maxWidth: 860, margin: "0 auto",
    }}>
      <button
        onClick={() => { setPage("catalog"); window.scrollTo(0, 0); }}
        className="sans"
        style={{
          display: "flex", alignItems: "center", gap: 4,
          fontSize: 12.5, color: "var(--gold)", marginBottom: 22,
        }}
      >
        <ChevronLeft size={14} strokeWidth={1.5} /> Seguir comprando
      </button>

      <h1 style={{
        fontFamily: "'DM Serif Display', serif",
        fontSize: 30, color: "var(--ink)", marginBottom: 8,
      }}>
        Finalizar encargo
      </h1>

      {/* Steps indicator */}
      <div className="sans" style={{
        display: "flex", alignItems: "center", gap: 8, marginBottom: 28,
      }}>
        {["Datos", "Revisión", "Pago"].map((s, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{
              width: 26, height: 26, borderRadius: "50%",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 11, fontWeight: 600, transition: "all 0.3s",
              background: step > i + 1 ? "var(--success)" : step === i + 1 ? "var(--pine)" : "var(--parchment)",
              color: step >= i + 1 ? "#fff" : "var(--dust)",
            }}>
              {step > i + 1 ? <Check size={12} strokeWidth={2} /> : i + 1}
            </div>
            <span style={{
              fontSize: 12.5,
              fontWeight: step === i + 1 ? 500 : 400,
              color: step === i + 1 ? "var(--ink)" : "var(--dust)",
            }}>
              {s}
            </span>
            {i < 2 && <div style={{ width: 20, height: 1, background: "var(--border)" }} />}
          </div>
        ))}
      </div>

      <div className="col-1-m" style={{
        display: "grid",
        gridTemplateColumns: "1.2fr 0.8fr",
        gap: 28,
      }}>
        {/* Step content */}
        <div>
          {step === 1 && (
            <div style={{
              border: "1px solid var(--border)", borderRadius: 2,
              padding: "22px 22px", animation: "fadeIn 0.3s",
            }}>
              <h3 style={{
                fontFamily: "'DM Serif Display', serif",
                fontSize: 19, color: "var(--ink)", marginBottom: 18,
              }}>
                Datos de entrega
              </h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 11 }}>
                <input placeholder="Nombre completo *" value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })} style={inputStyle} />
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                  <input placeholder="Email *" type="email" value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })} style={inputStyle} />
                  <input placeholder="WhatsApp *" type="tel" value={form.phone}
                    onChange={e => setForm({ ...form, phone: e.target.value })} style={inputStyle} />
                </div>
                <input placeholder="Dirección de entrega (Madrid)" value={form.address}
                  onChange={e => setForm({ ...form, address: e.target.value })} style={inputStyle} />
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                  <input placeholder="Código postal" value={form.zip}
                    onChange={e => setForm({ ...form, zip: e.target.value })} style={inputStyle} />
                  <input placeholder="Fecha del evento" type="date" value={form.eventDate}
                    onChange={e => setForm({ ...form, eventDate: e.target.value })} style={inputStyle} />
                </div>
                <textarea placeholder="Notas: alergias, dedicatoria, instrucciones de entrega..." rows={3}
                  value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })}
                  style={{ ...inputStyle, resize: "vertical" }} />
                <Button variant="dark" full onClick={() => setStep(2)}>
                  Continuar →
                </Button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div style={{
              border: "1px solid var(--border)", borderRadius: 2,
              padding: "22px 22px", animation: "fadeIn 0.3s",
            }}>
              <h3 style={{
                fontFamily: "'DM Serif Display', serif",
                fontSize: 19, color: "var(--ink)", marginBottom: 18,
              }}>
                Confirma tu encargo
              </h3>
              {cart.map(item => (
                <div key={item._key} style={{
                  display: "flex", gap: 12,
                  padding: "11px 0",
                  borderBottom: "1px solid var(--border)",
                }}>
                  <div style={{
                    width: 44, height: 44, borderRadius: 2,
                    background: item.bg || "var(--cream)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    flexShrink: 0,
                  }}>
                    <CakeIllustration color={item.accent || "var(--ink)"} opacity={0.35} size={34} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <p style={{
                      fontFamily: "'DM Serif Display', serif",
                      fontSize: 14, color: "var(--ink)",
                    }}>
                      {item.name}
                    </p>
                    <p className="sans" style={{ fontSize: 11.5, color: "var(--dust)" }}>
                      {item.selectedSize} × {item.qty}
                    </p>
                  </div>
                  <span style={{
                    fontFamily: "'DM Serif Display', serif",
                    fontSize: 15, color: "var(--ink)",
                  }}>
                    {(item.unitPrice * item.qty).toFixed(2)}€
                  </span>
                </div>
              ))}
              <div style={{
                marginTop: 14, padding: "12px 14px",
                background: "var(--cream)", borderRadius: 2,
                fontSize: 12.5,
              }} className="sans">
                <p>
                  <strong style={{ color: "var(--ink)" }}>Entrega:</strong>{" "}
                  <span style={{ color: "var(--dust)" }}>
                    {form.name} · {form.address || "Sin dirección"}
                  </span>
                </p>
                <p style={{ marginTop: 3 }}>
                  <strong style={{ color: "var(--ink)" }}>Contacto:</strong>{" "}
                  <span style={{ color: "var(--dust)" }}>{form.phone}</span>
                </p>
                {form.notes && (
                  <p style={{ marginTop: 3 }}>
                    <strong style={{ color: "var(--ink)" }}>Notas:</strong>{" "}
                    <span style={{ color: "var(--dust)" }}>{form.notes}</span>
                  </p>
                )}
              </div>
              <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
                <Button variant="outline" onClick={() => setStep(1)}>← Editar</Button>
                <Button variant="dark" onClick={() => setStep(3)} full>Ir al pago →</Button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div style={{
              border: "1px solid var(--border)", borderRadius: 2,
              padding: "22px 22px", animation: "fadeIn 0.3s",
            }}>
              <h3 style={{
                fontFamily: "'DM Serif Display', serif",
                fontSize: 19, color: "var(--ink)", marginBottom: 18,
              }}>
                Método de pago
              </h3>
              <div style={{
                border: "1.5px solid var(--gold-pale)", borderRadius: 2,
                padding: "14px 16px", marginBottom: 14,
                display: "flex", alignItems: "center", gap: 12,
                background: "var(--cream)",
              }}>
                <CreditCard size={18} color="var(--gold)" strokeWidth={1.5} />
                <div>
                  <p className="sans" style={{ fontSize: 13, fontWeight: 500, color: "var(--ink)" }}>
                    Tarjeta · Bizum · Transferencia
                  </p>
                  <p className="sans" style={{ fontSize: 11.5, color: "var(--dust)", marginTop: 1 }}>
                    Pago seguro con Stripe
                  </p>
                </div>
              </div>
              <div style={{
                padding: "10px 14px", background: "var(--cream)",
                borderRadius: 2, marginBottom: 16,
              }} className="sans">
                <p style={{ fontSize: 11.5, color: "var(--dust)", textAlign: "center" }}>
                  🔧 En producción: POST <code style={{
                    fontSize: 11, background: "rgba(0,0,0,0.06)",
                    padding: "1px 5px", borderRadius: 2,
                  }}>/api/orders</code> → redirige a Stripe Checkout
                </p>
              </div>
              <Button variant="dark" full onClick={() => setDone(true)}>
                <Check size={16} strokeWidth={1.5} /> Confirmar · {(total + shipping).toFixed(2)}€
              </Button>
            </div>
          )}
        </div>

        {/* Sticky summary */}
        <div style={{
          position: "sticky", top: 100, alignSelf: "start",
          border: "1px solid var(--border)", borderRadius: 2,
          padding: "20px 20px", background: "var(--cream)",
        }}>
          <h4 style={{
            fontFamily: "'DM Serif Display', serif",
            fontSize: 17, color: "var(--ink)", marginBottom: 14,
          }}>
            Resumen
          </h4>
          {cart.map(i => (
            <div key={i._key} className="sans" style={{
              display: "flex", justifyContent: "space-between",
              fontSize: 12, color: "var(--dust)", marginBottom: 7,
            }}>
              <span>{i.name} ×{i.qty}</span>
              <span style={{ fontWeight: 500 }}>{(i.unitPrice * i.qty).toFixed(2)}€</span>
            </div>
          ))}
          <div className="sans" style={{
            borderTop: "1px solid var(--border)",
            marginTop: 10, paddingTop: 10,
          }}>
            <div style={{
              display: "flex", justifyContent: "space-between",
              fontSize: 12, color: "var(--dust)", marginBottom: 5,
            }}>
              <span>Subtotal</span>
              <span>{total.toFixed(2)}€</span>
            </div>
            <div style={{
              display: "flex", justifyContent: "space-between",
              fontSize: 12, color: "var(--dust)", marginBottom: 4,
            }}>
              <span>Envío</span>
              <span style={{ color: shipping === 0 ? "var(--success)" : undefined }}>
                {shipping === 0 ? "Gratis" : `${shipping}€`}
              </span>
            </div>
            {total < SHIPPING_FREE_FROM && (
              <p style={{ fontSize: 10.5, color: "var(--gold)", marginBottom: 6 }}>
                Envío gratuito en pedidos +{SHIPPING_FREE_FROM}€
              </p>
            )}
          </div>
          <div style={{
            borderTop: "1px solid var(--border)",
            marginTop: 8, paddingTop: 12,
            display: "flex", justifyContent: "space-between", alignItems: "center",
          }}>
            <span className="sans" style={{ fontSize: 13, fontWeight: 500, color: "var(--ink)" }}>
              Total
            </span>
            <span style={{
              fontFamily: "'DM Serif Display', serif",
              fontSize: 22, color: "var(--ink)",
            }}>
              {(total + shipping).toFixed(2)}€
            </span>
          </div>
        </div>
      </div>
    </main>
  );
}
