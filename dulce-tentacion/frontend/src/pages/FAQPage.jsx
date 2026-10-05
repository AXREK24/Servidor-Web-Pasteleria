/**
 * FAQPage — preguntas frecuentes con accordion
 */

import { useState } from "react";
import { ChevronDown, MessageCircle } from "lucide-react";
import { Eyebrow } from "../components/ui/Illustrations";
import AnimatedSection from "../components/ui/AnimatedSection";
import Button from "../components/ui/Button";
import { FAQS, BUSINESS } from "../data/products";

export default function FAQPage() {
  const [open, setOpen] = useState(null);

  return (
    <main style={{ paddingTop: 80 }}>
      <div style={{ padding: "52px 32px 0", background: "var(--cream)", textAlign: "center" }}>
        <Eyebrow text="Todo lo que necesitas saber" />
        <h1 style={{
          fontFamily: "'DM Serif Display', serif",
          fontSize: "clamp(30px, 4.5vw, 48px)",
          color: "var(--ink)",
        }}>
          Preguntas frecuentes
        </h1>
      </div>

      <section style={{ padding: "56px 32px 80px", maxWidth: 700, margin: "0 auto" }}>
        {FAQS.map((faq, i) => {
          const isOpen = open === i;
          return (
            <AnimatedSection key={i} delay={i * 0.06}>
              <div style={{
                marginBottom: 10,
                border: `1px solid ${isOpen ? "var(--gold)" : "var(--border)"}`,
                borderRadius: 2, overflow: "hidden",
                transition: "border-color 0.3s",
              }}>
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="sans"
                  style={{
                    width: "100%",
                    padding: "16px 20px",
                    background: isOpen ? "var(--cream)" : "var(--linen)",
                    display: "flex", alignItems: "center", justifyContent: "space-between",
                    fontSize: 13.5, fontWeight: 500,
                    color: "var(--ink)", textAlign: "left",
                    transition: "background 0.3s",
                  }}
                >
                  {faq.q}
                  <ChevronDown
                    size={16}
                    color="var(--gold)"
                    strokeWidth={1.5}
                    style={{
                      flexShrink: 0,
                      marginLeft: 12,
                      transition: "transform 0.3s",
                      transform: isOpen ? "rotate(180deg)" : "none",
                    }}
                  />
                </button>
                {isOpen && (
                  <div style={{
                    padding: "4px 20px 16px",
                    background: "var(--cream)",
                    animation: "fadeIn 0.25s ease",
                  }}>
                    <p className="sans" style={{
                      fontSize: 13, color: "var(--dust)", lineHeight: 1.85,
                    }}>
                      {faq.a}
                    </p>
                  </div>
                )}
              </div>
            </AnimatedSection>
          );
        })}

        <AnimatedSection delay={0.4}>
          <div style={{
            marginTop: 36, padding: "28px 32px",
            background: "var(--ink)", borderRadius: 3,
            textAlign: "center",
          }}>
            <h3 style={{
              fontFamily: "'DM Serif Display', serif",
              fontSize: 20, color: "#fff", marginBottom: 8,
            }}>
              ¿Tienes otra pregunta?
            </h3>
            <p className="sans" style={{
              fontSize: 12.5, color: "rgba(255,255,255,0.45)",
              marginBottom: 18,
            }}>
              Escríbeme y te respondo en menos de 24 horas.
            </p>
            <Button href={BUSINESS.whatsapp} variant="gold">
              <MessageCircle size={14} strokeWidth={1.5} /> {BUSINESS.phoneFormatted}
            </Button>
          </div>
        </AnimatedSection>
      </section>
    </main>
  );
}
