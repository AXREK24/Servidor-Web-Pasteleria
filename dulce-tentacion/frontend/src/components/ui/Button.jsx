/**
 * Button — botón reutilizable con 4 variantes
 * ─────────────────────────────────────────────────────────────
 * Variantes: dark · outline · gold · ghost
 * Si recibe `href` se renderiza como <a>, si no como <button>.
 */

import { useState } from "react";

const VARIANTS = {
  dark:    { bg: "var(--pine)",      color: "#fff",                      border: "var(--pine)" },
  outline: { bg: "transparent",      color: "var(--pine)",               border: "var(--pine)" },
  gold:    { bg: "var(--gold)",      color: "#fff",                      border: "var(--gold)" },
  ghost:   { bg: "transparent",      color: "rgba(255,255,255,0.8)",     border: "rgba(255,255,255,0.3)" },
};

const HOVER = {
  dark:    { bg: "var(--sage)",      border: "var(--sage)" },
  outline: { bg: "var(--pine)",      color: "#fff" },
  gold:    { bg: "var(--gold-lt)" },
  ghost:   { border: "rgba(255,255,255,0.7)", color: "#fff" },
};

export default function Button({
  children,
  onClick,
  href,
  variant = "dark",
  full = false,
  small = false,
  type = "button",
}) {
  const [hov, setHov] = useState(false);
  const v = VARIANTS[variant];
  const h = HOVER[variant];

  const styleBase = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    padding: small ? "9px 20px" : "12px 26px",
    borderRadius: 2,
    fontSize: small ? 12 : 13,
    fontWeight: 500,
    letterSpacing: "0.04em",
    cursor: "pointer",
    textDecoration: "none",
    border: "1.5px solid transparent",
    transition: "all 0.25s",
    width: full ? "100%" : "auto",
    fontFamily: "'Outfit', sans-serif",
    background: hov ? (h.bg ?? v.bg) : v.bg,
    color: hov && h.color ? h.color : v.color,
    borderColor: hov ? (h.border ?? v.border) : v.border,
  };

  const props = {
    style: styleBase,
    onMouseEnter: () => setHov(true),
    onMouseLeave: () => setHov(false),
  };

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" {...props}>
        {children}
      </a>
    );
  }
  return (
    <button type={type} onClick={onClick} {...props}>
      {children}
    </button>
  );
}
