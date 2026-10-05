/**
 * Badge — etiqueta pequeña para destacar productos
 */

const STYLES = {
  default: { bg: "var(--gold)", color: "#fff" },
  premium: { bg: "var(--pine)", color: "#fff" },
  hot:     { bg: "#C44536",     color: "#fff" },
};

export default function Badge({ children, variant = "default" }) {
  const s = STYLES[variant] ?? STYLES.default;
  return (
    <span
      className="sans"
      style={{
        display: "inline-block",
        background: s.bg,
        color: s.color,
        fontSize: 9.5,
        fontWeight: 500,
        letterSpacing: "0.1em",
        textTransform: "uppercase",
        padding: "4px 10px",
        borderRadius: 1,
      }}
    >
      {children}
    </span>
  );
}
