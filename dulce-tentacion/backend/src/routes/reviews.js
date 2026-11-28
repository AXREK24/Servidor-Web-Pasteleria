/**
 * /api/reviews
 * ─────────────────────────────────────────────────────────────
 * GET /  · opiniones publicadas desde el panel (nunca inventadas)
 */

import { Router } from "express";
import { prisma } from "../services/prisma.js";
import { route } from "../lib/http.js";

const router = Router();

router.get("/", route(async (_req, res) => {
  const reviews = await prisma.review.findMany({
    where: { isPublished: true },
    orderBy: { createdAt: "desc" },
    take: 12,
    select: { id: true, author: true, text: true, rating: true, occasion: true, createdAt: true },
  });
  res.json({ reviews });
}));

export default router;
