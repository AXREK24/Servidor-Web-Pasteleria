/** Marca: monograma de tarta + nombre en serif. */
export default function Logo({ inverse = false }) {
  const ink = inverse ? "#f6efe6" : "#2e1f18";
  return (
    <span className="logo" style={{ display: "inline-flex", alignItems: "center", gap: 10, color: ink }}>
      <svg width="30" height="30" viewBox="0 0 32 32" aria-hidden="true" focusable="false">
        <circle cx="16" cy="16" r="15" fill="none" stroke={ink} strokeWidth="1.2" />
        <rect x="9" y="17" width="14" height="7" rx="1" fill="none" stroke={ink} strokeWidth="1.2" />
        <rect x="11.5" y="12.5" width="9" height="4.5" rx="1" fill="none" stroke={ink} strokeWidth="1.2" />
        <circle cx="16" cy="10" r="1.6" fill="#a33a2b" />
      </svg>
      <span style={{ fontFamily: "var(--serif)", fontSize: 21, letterSpacing: "-0.01em", lineHeight: 1 }}>
        Dulce Tentación
      </span>
    </span>
  );
}
