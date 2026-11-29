/**
 * Da forma pública a los registros de la base de datos.
 */

import { ALLERGENS, CATEGORIES } from "../config/catalog.js";

export const splitList = s => (s ? String(s).split(",").map(x => x.trim()).filter(Boolean) : []);

export function publicProduct(p) {
  return {
    id: p.id,
    slug: p.slug,
    name: p.name,
    description: p.description,
    category: p.category,
    categoryLabel: CATEGORIES[p.category] ?? p.category,
    basePrice: p.basePrice,
    badge: p.badge,
    isFeatured: p.isFeatured,
    ingredients: p.ingredients,
    allergens: splitList(p.allergens).map(id => ({ id, label: ALLERGENS[id] ?? id })),
    photo: p.photo,
    sizes: (p.sizes ?? []).map(s => ({ label: s.label, price: s.price })),
  };
}

/** Versión para el panel: incluye los campos internos. */
export function adminProduct(p) {
  return { ...publicProduct(p), isActive: p.isActive, sortOrder: p.sortOrder, allergenIds: splitList(p.allergens) };
}
