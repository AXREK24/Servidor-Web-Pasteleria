/**
 * Footer — pie de página con datos de contacto reales
 */

import { Phone, MessageCircle, Instagram, MapPin, Clock } from "lucide-react";
import { LogoMark, Divider } from "../ui/Illustrations";
import Button from "../ui/Button";
import { BUSINESS } from "../../data/products";

const NAV = [
  ["home",    "Inicio"],
  ["catalog", "Catálogo"],
  ["about",   "Sobre Dinamar"],
  ["faq",     "Preguntas frecuentes"],
  ["contact", "Encargos"],
];

export default function Footer({ setPage }) {
  const go = id => {
    setPage(id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer style={{ background: "var(--ink)", padding: "60px 32px 28px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div
          className="col-1-m"
          style={{
            display: "grid",
            gridTemplateColumns: "1.4fr 1fr 1fr 1fr",
            gap: 40, marginBottom: 48,
          }}
        >
          {/* Brand */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
              <LogoMark size={36} color="var(--gold-lt)" />
              <div>
                <div style={{
                  fontFamily: "'DM Serif Display', serif",
                  fontSize: 16, color: "var(--gold-lt)", lineHeight: 1.1,
                }}>
                  Dulce Tentación
                </div>
                <div className="sans" style={{
                  fontSize: 8, letterSpacing: "0.22em", textTransform: "uppercase",
                  color: "rgba(201, 180, 138, 0.5)", marginTop: 1,
                }}>
                  Bakery by Dinamar
                </div>
              </div>
            </div>
            <p className="sans" style={{
              fontSize: 12.5, color: "rgba(255,255,255,0.42)",
              lineHeight: 1.8, maxWidth: 240,
            }}>
              Tartas personalizadas artesanales en Madrid.
              <br />Cumpleaños · Bodas · Eventos · Celebraciones.
            </p>
          </div>

          {/* Nav */}
          <div>
            <p className="sans" style={{
              fontSize: 9.5, letterSpacing: "0.18em", textTransform: "uppercase",
              color: "var(--gold)", marginBottom: 16,
            }}>
              Secciones
            </p>
            {NAV.map(([id, label]) => (
              <button
                key={id}
                onClick={() => go(id)}
                className="sans"
                style={{
                  display: "block",
                  color: "rgba(255,255,255,0.42)",
                  fontSize: 12.5, padding: "4.5px 0",
                  textAlign: "left", transition: "color 0.25s",
                }}
                onMouseEnter={e => (e.target.style.color = "var(--gold-lt)")}
                onMouseLeave={e => (e.target.style.color = "rgba(255,255,255,0.42)")}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Contact */}
          <div>
            <p className="sans" style={{
              fontSize: 9.5, letterSpacing: "0.18em", textTransform: "uppercase",
              color: "var(--gold)", marginBottom: 16,
            }}>
              Contacto
            </p>
            {[
              [<Phone size={12} key="p" />, BUSINESS.phoneFormatted],
              [<MessageCircle size={12} key="w" />, "WhatsApp · encargos"],
              [<Instagram size={12} key="i" />, BUSINESS.instagram],
              [<MapPin size={12} key="m" />, BUSINESS.city],
              [<Clock size={12} key="c" />, BUSINESS.hours],
            ].map(([icon, txt], i) => (
              <div
                key={i}
                className="sans"
                style={{
                  display: "flex", alignItems: "center", gap: 8,
                  fontSize: 12, color: "rgba(255,255,255,0.4)", marginBottom: 8,
                }}
              >
                <span style={{ color: "var(--gold-lt)", opacity: 0.7 }}>{icon}</span>
                {txt}
              </div>
            ))}
          </div>

          {/* CTA */}
          <div>
            <p className="sans" style={{
              fontSize: 9.5, letterSpacing: "0.18em", textTransform: "uppercase",
              color: "var(--gold)", marginBottom: 16,
            }}>
              Encarga ahora
            </p>
            <Button href={BUSINESS.whatsappOrder} variant="gold" full>
              <MessageCircle size={14} /> WhatsApp
            </Button>
            <div style={{ marginTop: 10 }}>
              <Button href={BUSINESS.instagramUrl} variant="ghost" full>
                <Instagram size={14} /> Instagram DM
              </Button>
            </div>
          </div>
        </div>

        <Divider light />

        <p
          className="sans"
          style={{
            fontSize: 11,
            color: "rgba(255,255,255,0.2)",
            textAlign: "center",
            marginTop: 20,
          }}
        >
          © {new Date().getFullYear()} Dulce Tentación Bakery by Dinamar · Madrid · Todos los derechos reservados
        </p>
      </div>
    </footer>
  );
}
