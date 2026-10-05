/**
 * AboutPreview — sección "Sobre Dinamar" del home
 */

import { ArrowRight } from "lucide-react";
import { CakeIllustration, Eyebrow } from "../ui/Illustrations";
import AnimatedSection from "../ui/AnimatedSection";
import Button from "../ui/Button";

const HIGHLIGHTS = [
  ["Tartas 100%",      "artesanales"],
  ["Ingredientes",     "de primera"],
  ["Diseño",           "personalizado"],
  ["Respuesta",        "en 24 h"],
];

export default function AboutPreview({ setPage }) {
  return (
    <section style={{ padding: "80px 32px", background: "var(--cream)" }}>
      <div className="col-1-m" style={{
        maxWidth: 1100, margin: "0 auto",
        display: "grid", gridTemplateColumns: "1fr 1fr",
        gap: 64, alignItems: "center",
      }}>
        {/* Visual */}
        <AnimatedSection>
          <div style={{
            aspectRatio: "4/5", maxWidth: 400,
            borderRadius: 3, background: "var(--parchment)",
            position: "relative", overflow: "hidden",
          }}>
            <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.08 }}>
              <filter id="noise_about_prev">
                <feTurbulence type="fractalNoise" baseFrequency=".55" numOctaves="3" stitchTiles="stitch" />
                <feColorMatrix type="saturate" values="0" />
              </filter>
              <rect width="100%" height="100%" filter="url(#noise_about_prev)" />
            </svg>
            <div style={{
              width: "100%", height: "100%",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <CakeIllustration color="var(--ink)" opacity={0.25} size={160} />
            </div>
            <div style={{
              position: "absolute", bottom: 20, left: 20, right: 20,
              padding: "12px 16px",
              background: "rgba(24, 40, 28, 0.82)",
              borderRadius: 2,
            }}>
              <p className="sans" style={{
                fontSize: 11, color: "rgba(255,255,255,0.6)",
                letterSpacing: "0.1em", textTransform: "uppercase",
              }}>
                Cada tarta
              </p>
              <p style={{
                fontFamily: "'DM Serif Display', serif",
                fontSize: 17, color: "#fff",
                marginTop: 2, fontStyle: "italic",
              }}>
                es única e irrepetible
              </p>
            </div>
          </div>
        </AnimatedSection>

        {/* Texto */}
        <AnimatedSection delay={0.18}>
          <div style={{ width: 24, height: 1, background: "var(--gold)", marginBottom: 18 }} />
          <Eyebrow text="La pastelera" />
          <h2 style={{
            fontFamily: "'DM Serif Display', serif",
            fontSize: "clamp(26px, 3.5vw, 38px)",
            color: "var(--ink)", lineHeight: 1.15, marginBottom: 18,
          }}>
            Hola, soy Dinamar.<br />
            <span style={{ fontStyle: "italic" }}>Hago tartas con alma.</span>
          </h2>
          <p className="sans" style={{
            fontSize: 14, color: "var(--dust)",
            lineHeight: 1.85, marginBottom: 14,
          }}>
            Cada tarta que sale de mi obrador lleva horas de trabajo artesanal,
            ingredientes seleccionados y mucho cariño. No produzco en serie —
            cada encargo es una conversación: me cuentas tu celebración y yo
            la traduzco en azúcar, bizcocho y diseño.
          </p>
          <p className="sans" style={{
            fontSize: 14, color: "var(--dust)",
            lineHeight: 1.85, marginBottom: 28,
          }}>
            Trabajo desde Madrid para toda la comunidad. Encargos por WhatsApp
            o Instagram DM. Respondo en menos de 24 horas.
          </p>

          <div style={{
            display: "grid", gridTemplateColumns: "1fr 1fr",
            gap: 12, marginBottom: 28,
          }}>
            {HIGHLIGHTS.map(([a, b], i) => (
              <div key={i} style={{
                padding: "12px 14px",
                border: "1px solid var(--border)",
                borderRadius: 2,
              }}>
                <p style={{
                  fontFamily: "'DM Serif Display', serif",
                  fontSize: 15, color: "var(--pine)",
                }}>
                  {a}
                </p>
                <p className="sans" style={{ fontSize: 11.5, color: "var(--dust)", marginTop: 2 }}>
                  {b}
                </p>
              </div>
            ))}
          </div>

          <Button variant="dark" onClick={() => { setPage("about"); window.scrollTo(0, 0); }}>
            Conóceme mejor <ArrowRight size={14} strokeWidth={1.5} />
          </Button>
        </AnimatedSection>
      </div>
    </section>
  );
}
