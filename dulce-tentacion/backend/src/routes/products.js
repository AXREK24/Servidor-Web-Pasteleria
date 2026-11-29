/**
 * /api/products
 * ─────────────────────────────────────────────────────────────
 * GET /              · listado activo (?category, ?featured, ?page, ?limit)
 * GET /categories    · categorías con al menos un producto activo
 * GET /:slug         · ficha de un producto activo
 */

import { Router } from "express";
import { prisma } from "../services/prisma.js";
import { CATEGORIES } from "../config/catalog.js";
import { HttpError, route } from "../lib/http.js";
import { clampInt } from "../lib/validate.js";
import { publicProduct } from "../lib/serialize.js";

const router = Router();
const withSizes = { sizes: { orderBy: { sortOrder: "asc" } } };

router.get("/", route(async (req, res) => {
  const where = { isActive: true };
  const category = String(req.query.category ?? "").toUpperCase();
  if (category) {
    if (!CATEGORIES[category]) throw new HttpError(400, "Categoría desconocida");
    where.category = category;
  }
  if (req.query.featured === "true") where.isFeatured = true;

  const limit = clampInt(req.query.limit, 50, 1, 100);
  const page  = clampInt(req.query.page, 1, 1, 1000);

  const [products, total] = await Promise.all([
    prisma.product.findMany({
      where,
      include: withSizes,
      skip: (page - 1) * limit,
      take: limit,
      orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
    }),
    prisma.product.count({ where }),
  ]);

  res.json({
    products: products.map(publicProduct),
    pagination: { page, limit, total, pages: Math.ceil(total / limit) },
  });
}));

router.get("/categories", route(async (_req, res) => {
  const groups = await prisma.product.groupBy({ by: ["category"], where: { isActive: true }, _count: true });
  const counts = Object.fromEntries(groups.map(g => [g.category, g._count]));
  res.json({
    categories: Object.entries(CATEGORIES)
      .filter(([id]) => counts[id])
      .map(([id, label]) => ({ id, label, count: counts[id] })),
  });
}));

router.get("/:slug", route(async (req, res) => {
  const product = await prisma.product.findFirst({
    where: { slug: String(req.params.slug), isActive: true },
    include: withSizes,
  });
  if (!product) throw new HttpError(404, "Ese producto no está en la carta");
  res.json(publicProduct(product));
}));

export default router;
