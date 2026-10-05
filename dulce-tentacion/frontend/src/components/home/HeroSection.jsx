/**
 * HeroSection — sección principal del home con imagen masonry
 */

import { Heart, MessageCircle, ArrowRight } from "lucide-react";
import { CakeIllustration, Eyebrow } from "../ui/Illustrations";
import Button from "../ui/Button";
import { IG_POSTS, BUSINESS } from "../../data/products";

export default function HeroSection({ setPage }) {
  const go = id => { setPage(id); window.scrollTo(0, 0); };

  return (
    <section
      style={{
        minHeight: "100vh",
        background: "var(--cream)",
        display: "flex", alignItems: "center",
        position: "relative", overflow: "hidden",
        padding: "100px 32px 60px",
      }}
    >
      {/* Grain overlay */}
      <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.06, pointerEvents: "none" }}>
        <filter id="noise_hero">
          <feTurbulence type="fractalNoise" baseFrequency=".55" numOctaves="3" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#noise_hero)" />
      </svg>

      {/* Decorative circles */}
      <div style={{
        position: "absolute", right: "-6%", top: "8%",
        width: 560, height: 560, borderRadius: "50%",
        border: "1px solid var(--border)", pointerEvents: "none",
      }} />
      <div style={{
        position: "absolute", right: "2%", top: "16%",
        width: 360, height: 360, borderRadius: "50%",
        border: "1px solid var(--border)",
        opacity: 0.6, pointerEvents: "none",
      }} />

      <div className="col-1-m" style={{
        maxWidth: 1200, margin: "0 auto", width: "100%",
        display: "grid", gridTemplateColumns: "1fr 1fr",
        gap: 60, alignItems: "center",
      }}>
        {/* Text block */}
        <div style={{ animation: "fadeUp 1s ease" }}>
          <Eyebrow text="Tartas personalizadas · Madrid" />
          <h1 style={{
            fontFamily: "'DM Serif Display', serif",
            fontSize: "clamp(42px, 6vw, 68px)",
            lineHeight: 1.05,
            color: "var(--ink)",
            marginBottom: 22,
          }}>
            Tartas que<br />
            <span style={{ fontStyle: "italic", color: "var(--pine)" }}>cuentan historias</span>
          </h1>
          <p className="sans" style={{
            fontSize: 15.5, color: "var(--dust)",
            lineHeight: 1.8, maxWidth: 440, marginBottom: 32,
          }}>
            Soy <strong style={{ color: "var(--ink)", fontWeight: 500 }}>Dinamar</strong>, pastelera artesanal en Madrid.
            Creo tartas completamente personalizadas para cumpleaños,
            bodas, comuniones y cada celebración especial que merece ser recordada.
          </p>

          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 40 }}>
            <Button variant="dark" onClick={() => go("catalog")}>
              Ver tartas <ArrowRight size={15} strokeWidth={1.5} />
            </Button>
            <Button href={BUSINESS.whatsappOrder} variant="outline">
              <MessageCircle size={15} strokeWidth={1.5} /> {BUSINESS.phoneFormatted}
            </Button>
          </div>

          {/* Trust indicators */}
          <div style={{ display: "flex", gap: 28, flexWrap: "wrap" }}>
            {[
              ["⭐ 5★", "Valoraciones Google"],
              ["📍",   "Madrid y alrededores"],
              ["🤍",   "100% Artesanal"],
            ].map(([icon, text], i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 7 }}>
                <span className="sans" style={{ fontSize: 12, color: "var(--dust)" }}>{icon}</span>
                <span className="sans" style={{ fontSize: 11.5, color: "var(--dust)", letterSpacing: "0.02em" }}>{text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right visual — masonry editorial */}
        <div
          className="d-none-m"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gridTemplateRows: "200px 160px 200px",
            gap: 10,
            animation: "fadeUp 1s ease 0.2s",
            animationFillMode: "both",
          }}
        >
          {IG_POSTS.slice(0, 5).map((p, i) => (
            <div
              key={p.id}
              style={{
                borderRadius: 3,
                background: p.bg,
                overflow: "hidden",
                gridRow: i === 0 ? "1 / 3" : "auto",
                position: "relative",
                transition: "transform 0.4s",
              }}
              onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.02)")}
              onMouseLeave={e => (e.currentTarget.style.transform = "none")}
            >
              <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.09 }}>
                <filter id={`nH${i}`}>
                  <feTurbulence type="fractalNoise" baseFrequency=".65" numOctaves="3" stitchTiles="stitch" />
                  <feColorMatrix type="saturate" values="0" />
                </filter>
                <rect width="100%" height="100%" filter={`url(#nH${i})`} />
              </svg>
              <div style={{
                width: "100%", height: "100%",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                <CakeIllustration color="#18281C" opacity={0.22} size={i === 0 ? 80 : 56} />
              </div>
              <div style={{
                position: "absolute", bottom: 8, left: 10,
                display: "flex", alignItems: "center", gap: 5,
              }}>
                <Heart size={10} fill="rgba(255,255,255,0.7)" color="rgba(255,255,255,0.7)" />
                <span className="sans" style={{
                  fontSize: 10, color: "rgba(255,255,255,0.7)", fontWeight: 500,
                }}>
                  {p.likes}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
