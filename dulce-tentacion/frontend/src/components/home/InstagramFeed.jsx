/**
 * InstagramFeed — galería del feed de Instagram
 * En producción: GET /api/instagram (cacheado en BD vía Instagram Graph API)
 */

import { Heart, Instagram } from "lucide-react";
import { CakeIllustration, Eyebrow, Divider } from "../ui/Illustrations";
import AnimatedSection from "../ui/AnimatedSection";
import Button from "../ui/Button";
import { IG_POSTS, BUSINESS } from "../../data/products";

export default function InstagramFeed() {
  return (
    <section style={{ padding: "80px 32px", background: "var(--linen)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <AnimatedSection>
          <div style={{ textAlign: "center", marginBottom: 40 }}>
            <Eyebrow text="Instagram" />
            <h2 style={{
              fontFamily: "'DM Serif Display', serif",
              fontSize: "clamp(24px, 3.5vw, 36px)",
              color: "var(--ink)",
            }}>
              {BUSINESS.instagram}
            </h2>
          </div>
        </AnimatedSection>

        <Divider />

        <div className="col-2-m" style={{
          marginTop: 36,
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 8,
        }}>
          {IG_POSTS.map((p, i) => (
            <AnimatedSection key={p.id} delay={i * 0.06}>
              <a
                href={BUSINESS.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "block", aspectRatio: "1",
                  borderRadius: 2, overflow: "hidden",
                  background: p.bg, position: "relative",
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = "scale(1.02)";
                  e.currentTarget.querySelector(".igov").style.opacity = 1;
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = "none";
                  e.currentTarget.querySelector(".igov").style.opacity = 0;
                }}
              >
                <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.1 }}>
                  <filter id={`nIG${i}`}>
                    <feTurbulence type="fractalNoise" baseFrequency=".65" numOctaves="3" stitchTiles="stitch" />
                    <feColorMatrix type="saturate" values="0" />
                  </filter>
                  <rect width="100%" height="100%" filter={`url(#nIG${i})`} />
                </svg>
                <div style={{
                  width: "100%", height: "100%",
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  <CakeIllustration color="#18281C" opacity={0.25} size={56} />
                </div>
                <div className="igov" style={{
                  position: "absolute", inset: 0,
                  background: "rgba(24, 40, 28, 0.62)",
                  display: "flex", flexDirection: "column",
                  alignItems: "center", justifyContent: "center",
                  gap: 6, padding: "0 12px", textAlign: "center",
                  opacity: 0, transition: "opacity 0.3s",
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 5, color: "#fff" }}>
                    <Heart size={13} fill="white" color="white" />
                    <span className="sans" style={{ fontSize: 12, fontWeight: 500 }}>
                      {p.likes}
                    </span>
                  </div>
                  <p className="sans" style={{
                    fontSize: 10.5, color: "rgba(255,255,255,0.72)", lineHeight: 1.4,
                  }}>
                    {p.caption}
                  </p>
                </div>
              </a>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection delay={0.3}>
          <div style={{ textAlign: "center", marginTop: 28 }}>
            <Button href={BUSINESS.instagramUrl} variant="outline">
              <Instagram size={14} strokeWidth={1.5} /> Ver Instagram
            </Button>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
