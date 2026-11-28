/**
 * /api/admin  (todas las rutas exigen la cabecera x-admin-key)
 * ─────────────────────────────────────────────────────────────
 * GET    /summary              · contadores para el panel
 * GET    /orders?status=       · encargos con sus líneas
 * PATCH  /orders/:id           · estado, pago y notas internas
 * GET    /messages?status=     · consultas del formulario
 * PATCH  /messages/:id         · estado y notas internas
 * GET    /products             · toda la carta (también los ocultos)
 * POST   /products             · alta de producto con tamaños
 * PUT    /products/:id         · edición completa (reemplaza tamaños)
 * GET    /reviews              · opiniones (publicadas y borradores)
 * POST   /reviews              · alta de opinión real
 * PATCH  /reviews/:id          · publicar / editar
 * DELETE /reviews/:id          · borrar
 * POST   /instagram/sync       · refresca la caché de Instagram
 */

import { Router } from "express";
import { prisma } from "../services/prisma.js";
import { requireAdmin } from "../middleware/auth.js";
import {
  ALLERGENS, CATEGORIES, MESSAGE_STATUSES, ORDER_STATUSES,
} from "../config/catalog.js";
import { HttpError, route } from "../lib/http.js";
import { rules, validate } from "../lib/validate.js";
import { adminProduct } from "../lib/serialize.js";
import { syncInstagram } from "../services/instagram.js";

const router = Router();
router.use(requireAdmin);

const PAYMENT_STATUSES = ["PENDING", "PAID", "REFUNDED", "FAILED"];
const idParam = req => {
  const id = Number.parseInt(req.params.id, 10);
  if (!Number.isInteger(id) || id < 1) throw new HttpError(400, "Identificador no válido");
  return id;
};

/* ── Resumen ──────────────────────────────────────────────── */
router.get("/summary", route(async (_req, res) => {
  const [pendingOrders, newMessages, draftReviews] = await Promise.all([
    prisma.order.count({ where: { status: "PENDING" } }),
    prisma.contactMessage.count({ where: { status: "NEW" } }),
    prisma.review.count({ where: { isPublished: false } }),
  ]);
  res.json({ pendingOrders, newMessages, draftReviews });
}));

/* ── Encargos ─────────────────────────────────────────────── */
router.get("/orders", route(async (req, res) => {
  const status = req.query.status ? String(req.query.status) : null;
  if (status && !ORDER_STATUSES.includes(status)) throw new HttpError(400, "Estado desconocido");
  const orders = await prisma.order.findMany({
    where: status ? { status } : {},
    include: { items: true },
    orderBy: [{ eventDate: "asc" }, { createdAt: "desc" }],
    take: 200,
  });
  res.json({ orders });
}));

router.patch("/orders/:id", route(async (req, res) => {
  const id = idParam(req);
  const data = validate({
    status:        rules.oneOf(ORDER_STATUSES, { required: false, label: "El estado" }),
    paymentStatus: rules.oneOf(PAYMENT_STATUSES, { required: false, label: "El estado del pago" }),
    adminNotes:    rules.text({ max: 2000, label: "Las notas" }),
  }, req.body);
  const patch = Object.fromEntries(Object.entries(data).filter(([k, v]) => v !== null || k === "adminNotes"));
  if (data.paymentStatus === "PAID") patch.paidAt = new Date();
  const order = await prisma.order.update({ where: { id }, data: patch, include: { items: true } });
  res.json(order);
}));

/* ── Consultas ────────────────────────────────────────────── */
router.get("/messages", route(async (req, res) => {
  const status = req.query.status ? String(req.query.status) : null;
  if (status && !MESSAGE_STATUSES.includes(status)) throw new HttpError(400, "Estado desconocido");
  const messages = await prisma.contactMessage.findMany({
    where: status ? { status } : {},
    orderBy: { createdAt: "desc" },
    take: 200,
  });
  res.json({ messages });
}));

router.patch("/messages/:id", route(async (req, res) => {
  const id = idParam(req);
  const data = validate({
    status: rules.oneOf(MESSAGE_STATUSES, { required: false, label: "El estado" }),
    notes:  rules.text({ max: 2000, label: "Las notas" }),
  }, req.body);
  const patch = Object.fromEntries(Object.entries(data).filter(([k, v]) => v !== null || k === "notes"));
  res.json(await prisma.contactMessage.update({ where: { id }, data: patch }));
}));

/* ── Carta ────────────────────────────────────────────────── */
const productSchema = {
  name:        rules.text({ required: true, min: 2, max: 80, label: "El nombre" }),
  slug:        rules.text({ required: true, min: 2, max: 80, label: "El slug" }),
  description: rules.text({ required: true, min: 10, max: 600, label: "La descripción" }),
  category:    rules.oneOf(Object.keys(CATEGORIES), { label: "La categoría" }),
  badge:       rules.text({ max: 30, label: "La etiqueta" }),
  ingredients: rules.text({ max: 400, label: "Los ingredientes" }),
  photo:       rules.text({ max: 300, label: "La foto" }),
  sortOrder:   rules.int({ min: 0, max: 999, label: "El orden" }),
  isActive:    rules.bool(),
  isFeatured:  rules.bool(),
};

function productInput(body) {
  const data = validate(productSchema, body);
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(data.slug)) {
    throw new HttpError(400, "Revisa los campos marcados", { slug: "Solo minúsculas, números y guiones" });
  }
  const allergens = Array.isArray(body.allergens) ? body.allergens.filter(a => ALLERGENS[a]) : [];
  const sizes = Array.isArray(body.sizes) ? body.sizes : [];
  const cleanSizes = sizes.map((s, i) => validate({
    label: rules.text({ required: true, max: 40, label: "El tamaño" }),
    price: v => {
      const n = Number(v);
      return Number.isFinite(n) && n > 0 && n < 5000 ? { value: Math.round(n * 100) / 100 } : { error: "Precio no válido" };
    },
  }, s, `sizes.${i}.`));
  if (!cleanSizes.length) throw new HttpError(400, "Añade al menos un tamaño con precio", { sizes: "Añade al menos un tamaño" });

  return {
    product: {
      ...data,
      sortOrder: data.sortOrder ?? 0,
      allergens: allergens.join(","),
      basePrice: Math.min(...cleanSizes.map(s => s.price)),
    },
    sizes: cleanSizes.map((s, i) => ({ ...s, sortOrder: i + 1 })),
  };
}

router.get("/products", route(async (_req, res) => {
  const products = await prisma.product.findMany({
    include: { sizes: { orderBy: { sortOrder: "asc" } } },
    orderBy: [{ isActive: "desc" }, { sortOrder: "asc" }],
  });
  res.json({ products: products.map(adminProduct), categories: CATEGORIES, allergens: ALLERGENS });
}));

router.post("/products", route(async (req, res) => {
  const { product, sizes } = productInput(req.body);
  const created = await prisma.product.create({
    data: { ...product, sizes: { create: sizes } },
    include: { sizes: true },
  });
  res.status(201).json(adminProduct(created));
}));

router.put("/products/:id", route(async (req, res) => {
  const id = idParam(req);
  const { product, sizes } = productInput(req.body);
  const updated = await prisma.$transaction(async tx => {
    await tx.productSize.deleteMany({ where: { productId: id } });
    return tx.product.update({
      where: { id },
      data: { ...product, sizes: { create: sizes } },
      include: { sizes: { orderBy: { sortOrder: "asc" } } },
    });
  });
  res.json(adminProduct(updated));
}));

/* ── Opiniones ────────────────────────────────────────────── */
const reviewSchema = {
  author:      rules.text({ required: true, min: 2, max: 60, label: "El nombre" }),
  text:        rules.text({ required: true, min: 10, max: 600, label: "El texto" }),
  rating:      rules.int({ required: true, min: 1, max: 5, label: "La puntuación" }),
  occasion:    rules.text({ max: 60, label: "La ocasión" }),
  isPublished: rules.bool(),
};

router.get("/reviews", route(async (_req, res) => {
  res.json({ reviews: await prisma.review.findMany({ orderBy: { createdAt: "desc" } }) });
}));

router.post("/reviews", route(async (req, res) => {
  res.status(201).json(await prisma.review.create({ data: validate(reviewSchema, req.body) }));
}));

router.patch("/reviews/:id", route(async (req, res) => {
  res.json(await prisma.review.update({ where: { id: idParam(req) }, data: validate(reviewSchema, req.body) }));
}));

router.delete("/reviews/:id", route(async (req, res) => {
  await prisma.review.delete({ where: { id: idParam(req) } });
  res.status(204).end();
}));

/* ── Instagram ────────────────────────────────────────────── */
router.post("/instagram/sync", route(async (_req, res) => {
  res.json(await syncInstagram());
}));

export default router;
