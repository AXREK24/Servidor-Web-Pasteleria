/**
 * ContactPage — formulario de encargo
 * En producción: POST /api/contact (matches ContactMessage schema)
 */

import { useState } from "react";
import { Phone, MessageCircle, Instagram, MapPin, Clock, Check, Send } from "lucide-react";
import { Eyebrow } from "../components/ui/Illustrations";
import AnimatedSection from "../components/ui/AnimatedSection";
import Button from "../components/ui/Button";
import { BUSINESS } from "../data/products";

const inputStyle = {
  width: "100%", padding: "11px 14px",
  border: "1px solid var(--border)", borderRadius: 2,
  fontSize: 13, fontFamily: "'Outfit', sans-serif",
  background: "var(--linen)", color: "var(--ink)",
  outline: "none", transition: "border-color 0.25s",
};

const CONTACT_INFO = [
  { icon: Phone,         label: "Teléfono / WhatsApp",  value: BUSINESS.phoneFormatted,         sub: "Llama o escribe directamente" },
  { icon: MessageCircle, label: "WhatsApp encargos",    value: BUSINESS.phone.replace(/(\d{3})(\d{3})(\d{3})/, "$1 $2 $3"), sub: "Respondo en menos de 24 h" },
  { icon: Instagram,     label: "Instagram DM",         value: BUSINESS.instagram,              sub: "DM para consultas y encargos" },
  { icon: MapPin,        label: "Área de entrega",      value: "Madrid y alrededores",          sub: "Comunidad de Madrid" },
  { icon: Clock,         label: "Horario encargos",     value: "Lunes a Sábado, 9–20 h",        sub: "Siempre respondo en el día" },
];

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: "", email: "", phone: "",
    eventType: "cumpleaños",
    eventDate: "", guests: "",
    message: "",
  });

  const focusGold = e => (e.target.style.borderColor = "var(--gold)");
  const blurBase  = e => (e.target.style.borderColor = "var(--border)");

  return (
    <main style={{ paddingTop: 80 }}>
      <div style={{ padding: "52px 32px 0", background: "var(--cream)", textAlign: "center" }}>
        <Eyebrow text="Empieza tu encargo" />
        <h1 style={{
          fontFamily: "'DM Serif Display', serif",
          fontSize: "clamp(30px, 4.5vw, 48px)",
          color: "var(--ink)", marginBottom: 10,
        }}>
          Contacto
        </h1>
        <p className="sans" style={{
          fontSize: 14, color: "var(--dust)",
          maxWidth: 420, margin: "0 auto",
        }}>
          Cuéntame tu celebración y te preparo un presupuesto personalizado sin compromiso.
        </p>
      </div>

      <section style={{ padding: "56px 32px 80px", maxWidth: 900, margin: "0 auto" }}>
        <div className="col-1-m" style={{
          display: "grid", gridTemplateColumns: "1fr 1fr", gap: 36,
        }}>
          {/* Formulario */}
          <AnimatedSection>
            {sent ? (
              <div style={{
                textAlign: "center", padding: "56px 20px",
                border: "1px solid var(--border)", borderRadius: 2,
              }}>
                <div style={{
                  width: 56, height: 56, borderRadius: "50%",
                  background: "var(--success)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  margin: "0 auto 16px", animation: "scaleIn 0.5s",
                }}>
                  <Check size={24} color="white" strokeWidth={1.5} />
                </div>
                <h3 style={{
                  fontFamily: "'DM Serif Display', serif",
                  fontSize: 22, color: "var(--ink)", marginBottom: 8,
                }}>
                  ¡Mensaje enviado!
                </h3>
                <p className="sans" style={{ fontSize: 13, color: "var(--dust)" }}>
                  Dinamar te responderá en menos de 24 horas con el presupuesto.
                </p>
              </div>
            ) : (
              <div style={{
                border: "1px solid var(--border)", borderRadius: 2,
                padding: "26px 24px",
              }}>
                <h3 style={{
                  fontFamily: "'DM Serif Display', serif",
                  fontSize: 20, color: "var(--ink)", marginBottom: 20,
                }}>
                  Formulario de encargo
                </h3>
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  <input placeholder="Tu nombre *" value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                    style={inputStyle} onFocus={focusGold} onBlur={blurBase} />

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                    <input placeholder="Email *" type="email" value={form.email}
                      onChange={e => setForm({ ...form, email: e.target.value })}
                      style={inputStyle} onFocus={focusGold} onBlur={blurBase} />
                    <input placeholder="WhatsApp *" type="tel" value={form.phone}
                      onChange={e => setForm({ ...form, phone: e.target.value })}
                      style={inputStyle} onFocus={focusGold} onBlur={blurBase} />
                  </div>

                  <select value={form.eventType}
                    onChange={e => setForm({ ...form, eventType: e.target.value })}
                    style={{ ...inputStyle, cursor: "pointer" }}>
                    <option value="cumpleaños">Cumpleaños</option>
                    <option value="boda">Boda</option>
                    <option value="comunion">Comunión</option>
                    <option value="bautizo">Bautizo</option>
                    <option value="empresa">Evento / Empresa</option>
                    <option value="otro">Otro</option>
                  </select>

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                    <input placeholder="Fecha del evento" type="date" value={form.eventDate}
                      onChange={e => setForm({ ...form, eventDate: e.target.value })}
                      style={inputStyle} onFocus={focusGold} onBlur={blurBase} />
                    <input placeholder="Nº de personas" type="number" value={form.guests}
                      onChange={e => setForm({ ...form, guests: e.target.value })}
                      style={inputStyle} onFocus={focusGold} onBlur={blurBase} />
                  </div>

                  <textarea placeholder="Cuéntame tu idea: diseño, colores, temática, sabor..."
                    rows={4} value={form.message}
                    onChange={e => setForm({ ...form, message: e.target.value })}
                    style={{ ...inputStyle, resize: "vertical" }}
                    onFocus={focusGold} onBlur={blurBase} />

                  <Button variant="dark" onClick={() => setSent(true)} full>
                    <Send size={14} strokeWidth={1.5} /> Enviar encargo
                  </Button>
                </div>
              </div>
            )}
          </AnimatedSection>

          {/* Info contacto */}
          <AnimatedSection delay={0.15}>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {CONTACT_INFO.map((item, i) => {
                const Icon = item.icon;
                return (
                  <div
                    key={i}
                    style={{
                      display: "flex", gap: 14,
                      padding: "16px 18px",
                      border: "1px solid var(--border)", borderRadius: 2,
                      transition: "all 0.3s",
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.borderColor = "var(--gold-pale)";
                      e.currentTarget.style.transform = "translateX(3px)";
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.borderColor = "var(--border)";
                      e.currentTarget.style.transform = "none";
                    }}
                  >
                    <div style={{
                      width: 38, height: 38, borderRadius: 2,
                      background: "var(--cream)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      color: "var(--gold)", flexShrink: 0,
                    }}>
                      <Icon size={16} strokeWidth={1.5} />
                    </div>
                    <div>
                      <p className="sans" style={{
                        fontSize: 9.5, fontWeight: 500, color: "var(--gold)",
                        textTransform: "uppercase", letterSpacing: "0.12em",
                      }}>
                        {item.label}
                      </p>
                      <p style={{
                        fontFamily: "'DM Serif Display', serif",
                        fontSize: 15, color: "var(--ink)", marginTop: 2,
                      }}>
                        {item.value}
                      </p>
                      <p className="sans" style={{
                        fontSize: 11.5, color: "var(--dust)", marginTop: 1,
                      }}>
                        {item.sub}
                      </p>
                    </div>
                  </div>
                );
              })}

              <Button href={BUSINESS.whatsappOrder} variant="dark" full>
                <MessageCircle size={15} strokeWidth={1.5} /> Escribir por WhatsApp ahora
              </Button>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </main>
  );
}
