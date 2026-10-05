/**
 * CategoryFilter — filtros de categoría tipo pills
 */

import { CATEGORIES } from "../../data/products";

export default function CategoryFilter({ active, onChange }) {
  return (
    <div style={{
      display: "flex", gap: 8,
      justifyContent: "center", flexWrap: "wrap",
    }}>
      {CATEGORIES.map(cat => {
        const isActive = active === cat.id;
        return (
          <button
            key={cat.id}
            onClick={() => onChange(cat.id)}
            className="sans"
            style={{
              padding: "8px 18px",
              borderRadius: 2,
              fontSize: 12,
              letterSpacing: "0.04em",
              transition: "all 0.25s",
              background: isActive ? "var(--pine)" : "transparent",
              color: isActive ? "#fff" : "var(--dust)",
              border: `1px solid ${isActive ? "var(--pine)" : "var(--border)"}`,
              fontWeight: isActive ? 500 : 400,
            }}
          >
            {cat.label}
          </button>
        );
      })}
    </div>
  );
}
