/**
 * HomePage — compone todas las secciones del home
 */

import { MessageCircle, Instagram } from "lucide-react";
import { Eyebrow, Divider, LogoMark } from "../components/ui/Illustrations";
import AnimatedSection from "../components/ui/AnimatedSection";
import Button from "../components/ui/Button";
import HeroSection from "../components/home/HeroSection";
import FeaturedProducts from "../components/home/FeaturedProducts";
import AboutPreview from "../components/home/AboutPreview";
import InstagramFeed from "../components/home/InstagramFeed";
import { BUSINESS } from "../data/products";

const STEPS = [
  ["01", "Contáctame",       "Escríbeme por WhatsApp al 624 453 805 o DM en Instagram. Cuéntame la fecha y tu idea."],
  ["02", "Diseñamos juntas", "Te propongo diseño, tamaño y sabores. Lo ajustamos hasta que encaje con tu visión."],
  ["03", "Confirmamos",      "Señal de reserva y me pongo a trabajar con los mejores ingredientes."],
  ["04", "Te la entrego",    "Entrego en Madrid o recoges en el obrador. Tu tarta llegará perfecta."],
];

export default function HomePage({ setPage }) {
  return (
    <main>
      <HeroSection setPage={setPage} />
      <FeaturedProducts setPage={setPage} />
      <AboutPreview setPage={setPage} />
      <InstagramFeed />

      {/* Cómo funciona */}
      <section style={{ padding: "80px 32px", background: "var(--cream)" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
          <AnimatedSection>
            <div style={{ textAlign: "center", marginBottom: 48 }}>
              <Eyebrow text="El proceso" />
              <h2 style={{
                fontFamily: "'DM Serif Display', serif",
                fontSize: "clamp(26px, 3.5vw, 38px)",
                color: "var(--ink)",
              }}>
                Tu tarta en cuatro pasos
              </h2>
            </div>
          </AnimatedSection>
          <Divider />

          <div className="col-2-m" style={{
            marginTop: 48,
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: 24,
          }}>
            {STEPS.map(([num, title, desc], i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <div
                  style={{
                    padding: "28px 22px",
                    border: "1px solid var(--border)",
                    borderRadius: 2,
                    background: "var(--linen)",
                    transition: "all 0.35s",
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = "var(--gold)";
                    e.currentTarget.style.transform = "translateY(-3px)";
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = "var(--border)";
                    e.currentTarget.style.transform = "none";
                  }}
                >
                  <p className="sans" style={{
                    fontSize: 28, fontWeight: 300,
                    color: "var(--gold)",
                    letterSpacing: "-0.02em",
                    marginBottom: 14, lineHeight: 1,
                  }}>
                    {num}
                  </p>
                  <h3 style={{
                    fontFamily: "'DM Serif Display', serif",
                    fontSize: 18, color: "var(--ink)", marginBottom: 8,
                  }}>
                    {title}
                  </h3>
                  <p className="sans" style={{
                    fontSize: 12.5, color: "var(--dust)", lineHeight: 1.75,
                  }}>
                    {desc}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Dark */}
      <section style={{
        padding: "80px 32px",
        background: "var(--ink)",
        position: "relative", overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", right: "-5%", top: "50%",
          transform: "translateY(-50%)",
          width: 480, height: 480, borderRadius: "50%",
          border: "1px solid rgba(176, 141, 92, 0.1)",
          pointerEvents: "none",
        }} />
        <div style={{
          position: "absolute", right: "3%", top: "50%",
          transform: "translateY(-50%)",
          width: 300, height: 300, borderRadius: "50%",
          border: "1px solid rgba(176, 141, 92, 0.07)",
          pointerEvents: "none",
        }} />

        <AnimatedSection>
          <div style={{ maxWidth: 560, margin: "0 auto", textAlign: "center", position: "relative" }}>
            <LogoMark size={48} color="var(--gold-lt)" />
            <h2 style={{
              fontFamily: "'DM Serif Display', serif",
              fontSize: "clamp(24px, 4vw, 38px)",
              color: "#fff",
              marginTop: 18, marginBottom: 14,
              lineHeight: 1.15,
            }}>
              ¿Tienes una celebración<br />
              <span style={{ fontStyle: "italic", color: "var(--gold-lt)" }}>en mente?</span>
            </h2>
            <p className="sans" style={{
              fontSize: 14, color: "rgba(255,255,255,0.52)",
              lineHeight: 1.8, marginBottom: 32,
            }}>
              Cuéntame tu idea y la hago realidad. Encargos por WhatsApp o Instagram.
              Respondo siempre en menos de 24 horas.
            </p>
            <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
              <Button href={BUSINESS.whatsappOrder} variant="gold">
                <MessageCircle size={15} strokeWidth={1.5} /> WhatsApp · {BUSINESS.phoneFormatted}
              </Button>
              <Button href={BUSINESS.instagramUrl} variant="ghost">
                <Instagram size={15} strokeWidth={1.5} /> Instagram DM
              </Button>
            </div>
          </div>
        </AnimatedSection>
      </section>
    </main>
  );
}
