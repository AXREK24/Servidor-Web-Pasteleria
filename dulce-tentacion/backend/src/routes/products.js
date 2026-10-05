/**
 * /api/products
 * ─────────────────────────────────────────────────────────────
 * GET  /              · listado con filtros (?category, ?featured, ?page, ?limit)
 * GET  /:slug         · detalle por slug
 */

import { Router } from "express";
import { prisma } from "../services/prisma.js";

const router = Router();

router.get("/", async (req, res, next) => {
  try {
    const { category, featured, page = 1, limit = 50 } = req.query;

    const where = { isActive: true };
    if (category) where.category = category.toUpperCase();
    if (featured === "true") where.isFeatured = true;

    const skip = (Number(page) - 1) * Number(limit);

    const [products, total] = await Promise.all([
      prisma.product.findMany({
        where,
        include: {
          sizes: { orderBy: { sortOrder: "asc" } },
          images: { where: { isMain: true }, take: 1 },
        },
        skip,
        take: Number(limit),
        orderBy: [{ isFeatured: "desc" }, { createdAt: "desc" }],
      }),
      prisma.product.count({ where }),
    ]);

    res.json({
      products,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total,
        pages: Math.ceil(total / Number(limit)),
      },
    });
  } catch (err) {
    next(err);
  }
});

router.get("/:slug", async (req, res, next) => {
  try {
    const product = await prisma.product.findUnique({
      where: { slug: req.params.slug },
      include: {
        sizes:  { orderBy: { sortOrder: "asc" } },
        images: { orderBy: { sortOrder: "asc" } },
      },
    });

    if (!product) {
      return res.status(404).json({ error: "Producto no encontrado" });
    }

    res.json(product);
  } catch (err) {
    next(err);
  }
});

export default router;
