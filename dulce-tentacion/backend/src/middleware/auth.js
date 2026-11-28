/**
 * requireAdmin — protege las rutas del panel.
 * ─────────────────────────────────────────────────────────────
 * El panel envía la clave en la cabecera `x-admin-key`.
 * La comparación es de tiempo constante para no filtrar la clave
 * por diferencias de tiempo de respuesta.
 */

import { createHash, timingSafeEqual } from "node:crypto";

const digest = v => createHash("sha256").update(String(v)).digest();

export function requireAdmin(req, res, next) {
  const expected = process.env.ADMIN_API_KEY;
  if (!expected || expected.length < 16 || expected.startsWith("cambiar")) {
    return res.status(503).json({ error: "Panel desactivado: define ADMIN_API_KEY (16+ caracteres) en backend/.env" });
  }
  const given = req.get("x-admin-key") ?? "";
  if (!timingSafeEqual(digest(given), digest(expected))) {
    return res.status(401).json({ error: "Clave incorrecta" });
  }
  next();
}
