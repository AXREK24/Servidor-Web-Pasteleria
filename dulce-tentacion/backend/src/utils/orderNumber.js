/**
 * generateOrderNumber — formato DT-XXXXX (5 chars alfanuméricos)
 */

export function generateOrderNumber() {
  const random = Math.random().toString(36).slice(2, 7).toUpperCase();
  return `DT-${random}`;
}
