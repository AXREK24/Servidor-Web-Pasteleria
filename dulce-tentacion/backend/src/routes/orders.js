/**
 * /api/orders
 * ─────────────────────────────────────────────────────────────
 * POST /              · crea un encargo (productos de la carta y/o tarta personalizada)
 * GET  /:orderNumber  · estado público del encargo (sin datos personales)
 *
 * SEGURIDAD: el precio NUNCA se toma del cliente; se recalcula aquí
 * desde Product/ProductSize y desde config/catalog.js.
 *
 * Cuerpo esperado:
 * {
 *   items: [
 *     { productSlug, sizeLabel, quantity, note? },
 *     { type: "custom", config: { size, flavour, filling, covering, extras[], message }, quantity }
 *   ],
 *   customer: { name, email, phone },
 *   delivery: { method: "PICKUP"|"DELIVERY", address?, zip?, notes? },
 *   eventDate: "AAAA-MM-DD",
 *   paymentMethod: "BIZUM"|"TRANSFER"|"CASH"|"STRIPE",
 *   consent: true
 * }
 */

import { Router } from "express";
import { prisma } from "../services/prisma.js";
import { stripe } from "../services/stripe.js";
import { sendEmail, emailOrderConfirmation, emailOrderNotification } from "../services/email.js";
import { generateOrderNumber } from "../utils/orderNumber.js";
import {
  CUSTOM_CAKE, DELIVERY_METHODS, LEAD_DAYS, PAYMENT_METHODS, SHIPPING, priceCustomCake,
} from "../config/catalog.js";
import { HttpError, route } from "../lib/http.js";
import { rules, validate } from "../lib/validate.js";

const router = Router();
const MAX_LINES = 15;

/** Convierte las líneas del carrito en OrderItems con precio del servidor. */
async function buildItems(items) {
  if (!Array.isArray(items) || items.length === 0) throw new HttpError(400, "El encargo está vacío");
  if (items.length > MAX_LINES) throw new HttpError(400, `Como máximo ${MAX_LINES} líneas por encargo`);

  const lines = [];
  let hasCustom = false;

  for (const [i, item] of items.entries()) {
    const quantity = Math.max(1, Math.min(20, Number.parseInt(item?.quantity, 10) || 1));

    if (item?.type === "custom") {
      const quote = priceCustomCake(item.config);
      if (quote.errors) throw new HttpError(400, "La tarta personalizada está incompleta", quote.errors);
      const product = await prisma.product.findUnique({ where: { slug: CUSTOM_CAKE.productSlug } });
      if (!product) throw new HttpError(503, "El configurador no está disponible ahora mismo");
      hasCustom = true;
      lines.push({
        productId: product.id,
        productName: "Tarta personalizada",
        sizeLabel: quote.label,
        unitPrice: quote.price,
        quantity,
        subtotal: quote.price * quantity,
        customNote: quote.summary,
      });
      continue;
    }

    const slug = String(item?.productSlug ?? "");
    const product = slug
      ? await prisma.product.findFirst({ where: { slug, isActive: true }, include: { sizes: true } })
      : null;
    if (!product) throw new HttpError(400, `El producto de la línea ${i + 1} ya no está disponible`);

    const size = product.sizes.find(s => s.label === item.sizeLabel);
    if (!size) throw new HttpError(400, `Elige un tamaño válido para ${product.name}`);

    const note = item.note ? String(item.note).trim().slice(0, 200) : null;
    lines.push({
      productId: product.id,
      productName: product.name,
      sizeLabel: size.label,
      unitPrice: size.price,
      quantity,
      subtotal: size.price * quantity,
      customNote: note,
    });
  }
  return { lines, hasCustom };
}

/** Número de pedido libre (comprobado dentro de la misma transacción). */
async function freeOrderNumber(tx) {
  for (let attempt = 0; attempt < 5; attempt++) {
    const candidate = generateOrderNumber();
    if (!(await tx.order.findUnique({ where: { orderNumber: candidate }, select: { id: true } }))) return candidate;
  }
  throw new Error("No se pudo generar un número de pedido único");
}

router.post("/", route(async (req, res) => {
  const body = req.body ?? {};
  const { lines, hasCustom } = await buildItems(body.items);

  const customer = validate({
    name:  rules.text({ required: true, min: 2, max: 80, label: "El nombre" }),
    email: rules.email(),
    phone: rules.phone(),
  }, body.customer, "customer.");

  const delivery = validate({
    method:  rules.oneOf(DELIVERY_METHODS, { label: "La entrega" }),
    address: rules.text({ max: 160, label: "La dirección" }),
    zip:     rules.text({ max: 5, label: "El código postal" }),
    notes:   rules.text({ max: 600, label: "Las notas" }),
  }, body.delivery, "delivery.");

  if (delivery.method === "DELIVERY") {
    const fields = {};
    if (!delivery.address) fields["delivery.address"] = "Indica la dirección de entrega";
    if (!/^28\d{3}$/.test(delivery.zip ?? "")) fields["delivery.zip"] = "Repartimos en la Comunidad de Madrid (código postal 28xxx)";
    if (Object.keys(fields).length) throw new HttpError(400, "Revisa los datos de entrega", fields);
  }

  const { eventDate, paymentMethod } = validate({
    eventDate: rules.date({ required: true, minDaysAhead: hasCustom ? LEAD_DAYS.custom : LEAD_DAYS.standard, label: "La fecha de entrega" }),
    paymentMethod: rules.oneOf(PAYMENT_METHODS, { label: "La forma de pago" }),
    consent: rules.bool({ mustBeTrue: true, message: "Necesitamos tu permiso para tratar los datos del encargo" }),
  }, body);

  if (paymentMethod === "STRIPE" && !stripe) {
    throw new HttpError(400, "El pago con tarjeta todavía no está activo: elige Bizum, transferencia o efectivo",
      { paymentMethod: "El pago con tarjeta todavía no está activo" });
  }

  const subtotal = lines.reduce((s, l) => s + l.subtotal, 0);
  const shipping = delivery.method === "DELIVERY" && subtotal < SHIPPING.freeFrom ? SHIPPING.cost : 0;

  const order = await prisma.$transaction(async tx => {
    const dbCustomer = await tx.customer.upsert({
      where:  { email: customer.email },
      update: { name: customer.name, phone: customer.phone },
      create: { email: customer.email, name: customer.name, phone: customer.phone },
    });
    return tx.order.create({ include: { items: true }, data: {
      orderNumber: await freeOrderNumber(tx),
      customerId: dbCustomer.id,
      subtotal,
      shipping,
      total: subtotal + shipping,
      deliveryName: customer.name,
      deliveryEmail: customer.email,
      deliveryPhone: customer.phone,
      deliveryMethod: delivery.method,
      deliveryAddress: delivery.method === "DELIVERY" ? delivery.address : null,
      deliveryZip: delivery.method === "DELIVERY" ? delivery.zip : null,
      deliveryNotes: delivery.notes,
      eventDate,
      paymentMethod,
      items: { create: lines },
    } });
  });

  let checkoutUrl = null;
  if (paymentMethod === "STRIPE") {
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: [
        ...order.items.map(i => ({
          price_data: {
            currency: "eur",
            product_data: { name: `${i.productName} (${i.sizeLabel})` },
            unit_amount: Math.round(i.unitPrice * 100),
          },
          quantity: i.quantity,
        })),
        ...(shipping > 0 ? [{
          price_data: { currency: "eur", product_data: { name: "Entrega en Madrid" }, unit_amount: Math.round(shipping * 100) },
          quantity: 1,
        }] : []),
      ],
      customer_email: customer.email,
      success_url: `${process.env.CLIENT_URL}/encargo/confirmado?pedido=${order.orderNumber}`,
      cancel_url:  `${process.env.CLIENT_URL}/encargo?cancelado=${order.orderNumber}`,
      metadata: { orderNumber: order.orderNumber, orderId: String(order.id) },
    });
    await prisma.order.update({ where: { id: order.id }, data: { stripeSessionId: session.id } });
    checkoutUrl = session.url;
  } else {
    // Sin pago online: avisos inmediatos (no bloquean la respuesta)
    Promise.all([
      sendEmail(emailOrderConfirmation(order, order.items)),
      sendEmail(emailOrderNotification(order, order.items)),
    ]).catch(err => console.error("[email] pedido", order.orderNumber, err.message));
  }

  res.status(201).json({ orderNumber: order.orderNumber, total: order.total, checkoutUrl });
}));

router.get("/:orderNumber", route(async (req, res) => {
  const orderNumber = String(req.params.orderNumber).toUpperCase();
  if (!/^DT-[A-Z0-9]{5,8}$/.test(orderNumber)) throw new HttpError(404, "Pedido no encontrado");

  const order = await prisma.order.findUnique({ where: { orderNumber }, include: { items: true } });
  if (!order) throw new HttpError(404, "Pedido no encontrado");

  // Sin nombre, email, teléfono ni dirección: cualquiera con el número podría verlo
  res.json({
    orderNumber: order.orderNumber,
    status: order.status,
    paymentStatus: order.paymentStatus,
    paymentMethod: order.paymentMethod,
    deliveryMethod: order.deliveryMethod,
    eventDate: order.eventDate,
    subtotal: order.subtotal,
    shipping: order.shipping,
    total: order.total,
    items: order.items.map(i => ({ productName: i.productName, sizeLabel: i.sizeLabel, quantity: i.quantity, subtotal: i.subtotal })),
  });
}));

export default router;
