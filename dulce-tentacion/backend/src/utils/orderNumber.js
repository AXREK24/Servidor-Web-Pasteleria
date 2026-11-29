/**
 * generateOrderNumber — formato DT-XXXXXX
 * 6 caracteres de un alfabeto sin 0/O/1/I (fáciles de dictar por teléfono),
 * generados con crypto: ~887 millones de combinaciones.
 */

import { randomInt } from "node:crypto";

const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

export function generateOrderNumber() {
  let code = "";
  for (let i = 0; i < 6; i++) code += ALPHABET[randomInt(ALPHABET.length)];
  return `DT-${code}`;
}
