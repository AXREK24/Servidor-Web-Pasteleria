/** Marca: «Dulce» en redonda y «Tentación» en cursiva frambuesa. */
export default function Logo({ inverse = false }) {
  const ink = inverse ? "#f6efe6" : "#2e1f18";
  const accent = inverse ? "#f2dfbf" : "#a33a2b";
  return (
    <span className="logo" style={{ display: "inline-flex", alignItems: "baseline", gap: 6, color: ink, fontFamily: "var(--serif)", fontVariationSettings: '"SOFT" 100', fontSize: "var(--logo-size, 25px)", letterSpacing: "-0.02em", lineHeight: 1 }}>
      <span style={{ fontWeight: 600 }}>Dulce</span>
      <span style={{ fontStyle: "italic", fontWeight: 400, color: accent }}>Tentación</span>
    </span>
  );
}
