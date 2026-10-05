/**
 * AboutPage — historia y valores de Dinamar
 */

import { MessageCircle } from "lucide-react";
import { CakeIllustration, Eyebrow, Divider } from "../components/ui/Illustrations";
import AnimatedSection from "../components/ui/AnimatedSection";
import Button from "../components/ui/Button";
import { BUSINESS } from "../data/products";

const STATS = [
  ["500+", "Tartas creadas"],
  ["5 ★",  "Valoraciones"],
  ["100%", "Artesanal"],
  ["24 h", "Tiempo de respuesta"],
];

const VALUES = [
  ["Ingredientes de primera",
   "Utilizo materias primas seleccionadas: chocolate belga, mantequilla de calidad, frutas de temporada. Sin atajos en ningún ingrediente."],
  ["Diseño a medida",
   "Cada tarta se diseña desde cero escuchando tus preferencias, el estilo del evento y el número de invitados. No uso plantillas."],
  ["Entrega cuidada",
   "Packaging especial y transporte adecuado para que tu tarta llegue perfecta. Para bodas y eventos, el montaje está incluido."],
];

export default function AboutPage() {
  return (
    <main style={{ paddingTop: 80 }}>
      <div style={{ padding: "52px 32px 0", background: "var(--cream)", textAlign: "center" }}>
        <Eyebrow text="La pastelera" />
        <h1 style={{
          fontFamily: "'DM Serif Display', serif",
          fontSize: "clamp(32px, 5vw, 52px)",
          color: "var(--ink)",
        }}>
          Sobre Dinamar
        </h1>
      </div>

      <section style={{ padding: "60px 32px 80px", maxWidth: 960, margin: "0 auto" }}>
        {/* Intro grid */}
        <div className="col-1-m" style={{
          display: "grid", gridTemplateColumns: "1fr 1fr",
          gap: 56, alignItems: "start", marginBottom: 60,
        }}>
          <AnimatedSection>
            <div style={{
              aspectRatio: "4/5", borderRadius: 3,
              background: "var(--parchment)",
              overflow: "hidden", position: "relative",
            }}>
              <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.08 }}>
                <filter id="nA">
                  <feTurbulence type="fractalNoise" baseFrequency=".55" numOctaves="3" stitchTiles="stitch" />
                  <feColorMatrix type="saturate" values="0" />
                </filter>
                <rect width="100%" height="100%" filter="url(#nA)" />
              </svg>
              <div style={{
                width: "100%", height: "100%",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                <CakeIllustration color="var(--ink)" opacity={0.22} size={160} />
              </div>
              <div style={{
                position: "absolute", bottom: 20, left: 20, right: 20,
                background: "rgba(24, 40, 28, 0.82)",
                padding: "12px 16px", borderRadius: 2,
              }}>
                <p className="sans" style={{
                  fontSize: 10, color: "rgba(255,255,255,0.5)",
                  letterSpacing: "0.1em", textTransform: "uppercase",
                }}>
                  Dinamar
                </p>
                <p style={{
                  fontFamily: "'DM Serif Display', serif",
                  fontSize: 16, color: "#fff",
                  fontStyle: "italic", marginTop: 2,
                }}>
                  Bakery by Dinamar · Madrid
                </p>
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.18}>
            <div style={{ width: 20, height: 1, background: "var(--gold)", marginBottom: 20 }} />
            <h2 style={{
              fontFamily: "'DM Serif Display', serif",
              fontSize: "clamp(24px, 3vw, 34px)",
              color: "var(--ink)", lineHeight: 1.2, marginBottom: 18,
            }}>
              Cada encargo empieza<br />
              <span style={{ fontStyle: "italic" }}>con una conversación</span>
            </h2>
            <p className="sans" style={{
              fontSize: 13.5, color: "var(--dust)",
              lineHeight: 1.85, marginBottom: 14,
            }}>
              Soy Dinamar, pastelera artesanal en Madrid especializada en tartas
              completamente personalizadas. Trabajo desde mi obrador creando piezas únicas
              para cumpleaños, bodas, comuniones, bautizos y eventos especiales.
            </p>
            <p className="sans" style={{
              fontSize: 13.5, color: "var(--dust)",
              lineHeight: 1.85, marginBottom: 14,
            }}>
              No hay dos tartas iguales en mi trabajo, igual que no hay dos celebraciones iguales.
              Me tomo el tiempo de entender qué quieres conseguir: el diseño, los sabores,
              el número de invitados, el estilo del evento. Y a partir de ahí, me pongo manos a la obra.
            </p>
            <p className="sans" style={{
              fontSize: 13.5, color: "var(--dust)",
              lineHeight: 1.85, marginBottom: 28,
            }}>
              Todos los encargos se gestionan por WhatsApp o Instagram DM,
              de forma cercana y personalizada. Entrego en Madrid y municipios cercanos.
            </p>
            <Button href={BUSINESS.whatsappOrder} variant="dark">
              <MessageCircle size={14} strokeWidth={1.5} /> Contactar · {BUSINESS.phoneFormatted}
            </Button>
          </AnimatedSection>
        </div>

        <Divider />

        {/* Stats */}
        <div className="col-2-m" style={{
          marginTop: 52,
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 16,
        }}>
          {STATS.map(([n, l], i) => (
            <AnimatedSection key={i} delay={i * 0.08}>
              <div style={{
                textAlign: "center", padding: "26px 16px",
                border: "1px solid var(--border)", borderRadius: 2,
              }}>
                <p style={{
                  fontFamily: "'DM Serif Display', serif",
                  fontSize: 28, color: "var(--pine)",
                }}>
                  {n}
                </p>
                <p className="sans" style={{
                  fontSize: 11, color: "var(--dust)",
                  marginTop: 4, letterSpacing: "0.04em",
                }}>
                  {l}
                </p>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* Values */}
        <div className="col-1-m" style={{
          marginTop: 48,
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 20,
        }}>
          {VALUES.map(([title, desc], i) => (
            <AnimatedSection key={i} delay={i * 0.1}>
              <div style={{
                padding: "24px 22px",
                background: "var(--cream)", borderRadius: 2,
                border: "1px solid var(--border)",
              }}>
                <h3 style={{
                  fontFamily: "'DM Serif Display', serif",
                  fontSize: 18, color: "var(--ink)", marginBottom: 10,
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
      </section>
    </main>
  );
}
