/**
 * auth middleware — protege rutas administrativas
 * ─────────────────────────────────────────────────────────────
 * Por ahora: validación simple por API key.
 * Próximo paso: JWT con bcrypt si Dinamar quiere panel admin.
 */

export function requireAdmin(req, res, next) {
  const key = req.headers["x-admin-key"];
  if (!key || key !== process.env.ADMIN_API_KEY) {
    return res.status(401).json({ error: "No autorizado" });
  }
  next();
}
