/**
 * Navbar — barra de navegación fixed con scroll-aware styling
 */

import { useState, useEffect } from "react";
import { ShoppingBag, Menu } from "lucide-react";
import { useCart } from "../../context/CartContext";
import { LogoMark } from "../ui/Illustrations";

const LINKS = [
  { id: "home",    label: "Inicio" },
  { id: "catalog", label: "Tartas" },
  { id: "about",   label: "Sobre mí" },
  { id: "faq",     label: "FAQ" },
  { id: "contact", label: "Encargos" },
];

export default function Navbar({ page, setPage }) {
  const { setOpen, count } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [mob, setMob] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = id => {
    setPage(id);
    setMob(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header
      style={{
        position: "fixed",
        top: 0, left: 0, right: 0,
        zIndex: 999,
        background: scrolled ? "rgba(249, 244, 236, 0.97)" : "transparent",
        backdropFilter: scrolled ? "blur(14px)" : "none",
        borderBottom: scrolled ? "1px solid var(--border)" : "none",
        transition: "all 0.4s ease",
        padding: scrolled ? "10px 0" : "18px 0",
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "0 32px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Logo */}
        <div onClick={() => go("home")} style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: 11 }}>
          <LogoMark size={40} color="var(--pine)" />
          <div>
            <div style={{
              fontFamily: "'DM Serif Display', serif",
              fontSize: 17, color: "var(--ink)",
              lineHeight: 1.1, letterSpacing: "0.02em",
            }}>
              Dulce Tentación
            </div>
            <div className="sans" style={{
              fontSize: 8.5, letterSpacing: "0.22em", textTransform: "uppercase",
              color: "var(--gold)", fontWeight: 500,
            }}>
              Bakery by Dinamar
            </div>
          </div>
        </div>

        {/* Desktop nav */}
        <nav className="d-none-m" style={{ display: "flex", alignItems: "center", gap: 34 }}>
          {LINKS.map(({ id, label }) => (
            <button
              key={id}
              onClick={() => go(id)}
              className="sans"
              style={{
                fontSize: 13, fontWeight: 400, letterSpacing: "0.04em",
                color: page === id ? "var(--pine)" : "var(--ink)",
                opacity: page === id ? 1 : 0.65,
                padding: "2px 0", position: "relative",
                transition: "all 0.25s",
              }}
            >
              {label}
              {page === id && (
                <span style={{
                  position: "absolute", bottom: -3, left: 0, right: 0,
                  height: 1.5, background: "var(--gold)", borderRadius: 1,
                }} />
              )}
            </button>
          ))}
        </nav>

        {/* Right actions */}
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <button onClick={() => setOpen(true)} style={{ position: "relative", padding: 4 }}>
            <ShoppingBag size={19} color="var(--ink)" strokeWidth={1.5} />
            {count > 0 && (
              <span className="sans" style={{
                position: "absolute", top: -4, right: -4,
                width: 17, height: 17, borderRadius: "50%",
                background: "var(--gold)", color: "#fff",
                fontSize: 9, fontWeight: 600,
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                {count}
              </span>
            )}
          </button>
          <button onClick={() => setMob(!mob)} className="d-flex-m" style={{ padding: 4 }}>
            <Menu size={20} color="var(--ink)" strokeWidth={1.5} />
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {mob && (
        <div
          className="sans d-flex-m"
          style={{
            flexDirection: "column",
            background: "var(--linen)",
            borderTop: "1px solid var(--border)",
            padding: "8px 16px 16px",
            animation: "fadeIn 0.25s ease",
          }}
        >
          {LINKS.map(({ id, label }) => (
            <button
              key={id}
              onClick={() => go(id)}
              style={{
                background: page === id ? "var(--cream)" : "none",
                padding: "12px 16px", borderRadius: 3,
                fontSize: 14, color: "var(--ink)", textAlign: "left",
                fontWeight: page === id ? 500 : 400,
              }}
            >
              {label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
