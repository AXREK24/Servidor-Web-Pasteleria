/**
 * Illustrations — SVGs de marca
 * ─────────────────────────────────────────────────────────────
 * - LogoMark: réplica simplificada del logo (campana + tarta)
 * - CakeIllustration: placeholder ilustrado para cards
 *   hasta que se carguen fotos reales desde Instagram API
 */

export const LogoMark = ({ size = 36, color = "var(--pine)" }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <circle cx="24" cy="24" r="22" stroke={color} strokeWidth="1" />
    <rect x="11" y="37" width="26" height="1.8" rx=".9" fill={color} />
    <path d="M14 37 Q15.5 22 24 19 Q32.5 22 34 37Z" fill={color} fillOpacity=".08" stroke={color} strokeWidth=".9" />
    <rect x="18" y="29" width="12" height="8" rx="1.2" fill={color} fillOpacity=".12" stroke={color} strokeWidth=".8" />
    <rect x="16" y="25.5" width="16" height="4" rx="1" fill={color} fillOpacity=".12" stroke={color} strokeWidth=".8" />
    <rect x="19" y="22" width="10" height="4" rx="1" fill={color} fillOpacity=".12" stroke={color} strokeWidth=".8" />
    <circle cx="24" cy="18.5" r="1.4" fill={color} />
    <line x1="24" y1="17" x2="24" y2="13" stroke={color} strokeWidth=".9" />
    <circle cx="24" cy="11.5" r="1.8" fill={color} fillOpacity=".3" stroke={color} strokeWidth=".8" />
  </svg>
);

export const CakeIllustration = ({ color = "var(--ink)", opacity = 0.18, size = 100 }) => (
  <svg width={size} height={size} viewBox="0 0 80 80" fill="none">
    <rect x="10" y="52" width="60" height="16" rx="3" fill={color} fillOpacity={opacity} />
    <rect x="16" y="36" width="48" height="16" rx="3" fill={color} fillOpacity={opacity} />
    <rect x="22" y="22" width="36" height="14" rx="3" fill={color} fillOpacity={opacity} />
    {[30, 40, 50].map((x, i) => (
      <g key={i}>
        <line x1={x} y1={22} x2={x} y2={16} stroke={color} strokeOpacity={opacity + 0.1} strokeWidth="1.2" />
        <path d={`M${x - 3} 16 Q${x} 11 ${x + 3} 16`} fill={color} fillOpacity={opacity + 0.15} />
      </g>
    ))}
    <path
      d="M16 52 Q22 46 28 50 Q34 54 40 50 Q46 46 52 50 Q58 54 64 52"
      stroke={color}
      strokeOpacity={opacity + 0.1}
      strokeWidth="1"
      fill="none"
    />
    <path
      d="M22 36 Q28 30 34 33 Q40 36 46 33 Q52 30 58 36"
      stroke={color}
      strokeOpacity={opacity + 0.1}
      strokeWidth="1"
      fill="none"
    />
  </svg>
);

/** Separador decorativo con rombo dorado */
export const Divider = ({ light = false }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 10, margin: "0 auto", maxWidth: 180 }}>
    <div style={{ flex: 1, height: 1, background: light ? "rgba(240,228,210,0.35)" : "var(--border)" }} />
    <svg width="10" height="10" viewBox="0 0 10 10">
      <rect
        x="1" y="1" width="8" height="8" rx=".5"
        transform="rotate(45 5 5)"
        fill={light ? "rgba(201,170,138,0.5)" : "var(--gold)"}
      />
    </svg>
    <div style={{ flex: 1, height: 1, background: light ? "rgba(240,228,210,0.35)" : "var(--border)" }} />
  </div>
);

/** Eyebrow — texto pequeño en mayúsculas para títulos de sección */
export const Eyebrow = ({ text, light = false }) => (
  <p
    className="sans"
    style={{
      fontSize: 11,
      fontWeight: 500,
      letterSpacing: "0.18em",
      textTransform: "uppercase",
      color: light ? "var(--gold-lt)" : "var(--gold)",
      marginBottom: 10,
    }}
  >
    {text}
  </p>
);
