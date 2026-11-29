/**
 * /api/instagram
 * ─────────────────────────────────────────────────────────────
 * GET /  · publicaciones cacheadas en la base de datos
 * (la sincronización está en POST /api/admin/instagram/sync, protegida)
 */

import { Router } from "express";
import { prisma } from "../services/prisma.js";
import { route } from "../lib/http.js";
import { clampInt } from "../lib/validate.js";

const router = Router();

router.get("/", route(async (req, res) => {
  const posts = await prisma.instagramPost.findMany({
    orderBy: { timestamp: "desc" },
    take: clampInt(req.query.limit, 8, 1, 24),
  });
  res.json({ posts, count: posts.length });
}));

export default router;
