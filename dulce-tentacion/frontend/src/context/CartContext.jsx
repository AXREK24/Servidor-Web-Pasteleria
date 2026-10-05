/**
 * CartContext — estado global del carrito de compra
 * ─────────────────────────────────────────────────────────────
 * Los items del carrito usan el mismo nombre de campos que
 * OrderItem en schema.prisma:
 *   - productId, sizeLabel, unitPrice, quantity (qty), subtotal
 */

import { createContext, useContext, useReducer, useState } from "react";

const CartContext = createContext(null);

function cartReducer(state, action) {
  const keyFor = item => `${item.id}__${item.selectedSize}`;

  switch (action.type) {
    case "ADD": {
      const k  = keyFor(action.item);
      const ex = state.find(i => i._key === k);
      if (ex) return state.map(i => (i._key === k ? { ...i, qty: i.qty + 1 } : i));
      return [...state, { ...action.item, qty: 1, _key: k }];
    }
    case "REMOVE":
      return state.filter(i => i._key !== action.key);
    case "INC":
      return state.map(i => (i._key === action.key ? { ...i, qty: i.qty + 1 } : i));
    case "DEC":
      return state.map(i => (i._key === action.key ? { ...i, qty: Math.max(1, i.qty - 1) } : i));
    case "CLEAR":
      return [];
    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, []);
  const [open, setOpen]  = useState(false);

  const total = cart.reduce((s, i) => s + i.unitPrice * i.qty, 0);
  const count = cart.reduce((s, i) => s + i.qty, 0);

  return (
    <CartContext.Provider value={{ cart, dispatch, open, setOpen, total, count }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart debe usarse dentro de <CartProvider>");
  return ctx;
};
