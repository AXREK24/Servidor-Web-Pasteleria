/**
 * /api/custom-cake
 * ─────────────────────────────────────────────────────────────
 * GET  /options  · opciones y precios del configurador
 * POST /quote    · precio de una configuración (el mismo cálculo que el pedido)
 */

import { Router } from "express";
import { CUSTOM_CAKE, LEAD_DAYS, priceCustomCake } from "../config/catalog.js";
import { HttpError, route } from "../lib/http.js";

const router = Router();

router.get("/options", (_req, res) => {
  res.set("Cache-Control", "public, max-age=300");
  res.json({ ...CUSTOM_CAKE, leadDays: LEAD_DAYS.custom });
});

router.post("/quote", route(async (req, res) => {
  const result = priceCustomCake(req.body);
  if (result.errors) throw new HttpError(400, "Completa la configuración", result.errors);
  res.json(result);
}));

export default router;
