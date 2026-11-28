/**
 * CartContext — carrito de encargo
 * ─────────────────────────────────────────────────────────────
 * Líneas:
 *   { key, type: "product", productSlug, name, photo, sizeLabel, unitPrice, quantity, note }
 *   { key, type: "custom", name, sizeLabel, summary, config, unitPrice, quantity }
 * Se guarda en localStorage para no perder el encargo al recargar.
 * Los precios son orientativos: el servidor los recalcula al confirmar.
 */

import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useState } from "react";

const STORAGE_KEY = "dt-cart-v2";
const CartContext = createContext(null);

function reducer(state, action) {
  switch (action.type) {
    case "ADD": {
      const existing = state.find(l => l.key === action.line.key);
      if (existing) return state.map(l => (l.key === existing.key ? { ...l, quantity: Math.min(20, l.quantity + action.line.quantity) } : l));
      return [...state, action.line];
    }
    case "SET_QTY":
      return state.map(l => (l.key === action.key ? { ...l, quantity: Math.max(1, Math.min(20, action.quantity)) } : l));
    case "REMOVE":
      return state.filter(l => l.key !== action.key);
    case "CLEAR":
      return [];
    default:
      return state;
  }
}

function load() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [lines, dispatch] = useReducer(reducer, undefined, load);
  const [open, setOpen] = useState(false);
  const [lastAdded, setLastAdded] = useState(0);

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(lines)); } catch { /* modo privado: sin persistencia */ }
  }, [lines]);

  const add = useCallback(line => {
    const key = line.type === "custom"
      ? `custom:${JSON.stringify(line.config)}`
      : `${line.productSlug}:${line.sizeLabel}:${line.note || ""}`;
    dispatch({ type: "ADD", line: { quantity: 1, ...line, key } });
    setLastAdded(Date.now());
    setOpen(true);
  }, []);

  const value = useMemo(() => ({
    lines,
    count: lines.reduce((s, l) => s + l.quantity, 0),
    subtotal: lines.reduce((s, l) => s + l.unitPrice * l.quantity, 0),
    hasCustom: lines.some(l => l.type === "custom"),
    open, setOpen, lastAdded,
    add,
    setQuantity: (key, quantity) => dispatch({ type: "SET_QTY", key, quantity }),
    remove: key => dispatch({ type: "REMOVE", key }),
    clear: () => dispatch({ type: "CLEAR" }),
  }), [lines, open, lastAdded, add]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart debe usarse dentro de <CartProvider>");
  return ctx;
}
