/**
 * /api/orders
 * ─────────────────────────────────────────────────────────────
 * POST /              · crea pedido + Stripe Checkout Session
 * GET  /:orderNumber  · detalle del pedido (para confirmación)
 *
 * SEGURIDAD: el precio NUNCA se confía del cliente.
 * Se recalcula server-side desde Product/ProductSize.
 */

import { Router } from "express";
import { prisma } from "../services/prisma.js";
import { stripe } from "../services/stripe.js";
import { sendEmail, emailOrderConfirmation, emailOrderNotification } from "../services/email.js";
import { generateOrderNumber } from "../utils/orderNumber.js";

const router = Router();

const SHIPPING_FREE_FROM = 60;
const SHIPPING_COST      = 6;

router.post("/", async (req, res, next) => {
  try {
    const { items, customer, delivery, eventDate, paymentMethod = "STRIPE" } = req.body;

    /* ── Validaciones básicas ─────────────────────────────── */
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: "El carrito está vacío" });
    }
    if (!customer?.email || !customer?.name) {
      return res.status(400).json({ error: "Datos de cliente incompletos" });
    }
    if (!delivery?.phone) {
      return res.status(400).json({ error: "Teléfono de contacto requerido" });
    }

    /* ── Recalcular precios server-side ───────────────────── */
    const orderItems = [];
    let subtotal = 0;

    for (const item of items) {
      const product = await prisma.product.findUnique({
        where: { id: item.productId },
        include: { sizes: true },
      });

      if (!product || !product.isActive) {
        return res.status(400).json({ error: `Producto ${item.productId} no disponible` });
      }

      const size = product.sizes.find(s => s.label === item.sizeLabel);
      if (!size) {
        return res.status(400).json({ error: `Tamaño "${item.sizeLabel}" no válido para ${product.name}` });
      }

      const quantity  = Math.max(1, Math.min(20, Number(item.quantity) || 1));
      const unitPrice = Number(size.price);
      const itemSubtotal = unitPrice * quantity;
      subtotal += itemSubtotal;

      orderItems.push({
        productId:   product.id,
        productName: product.name,
        sizeLabel:   size.label,
        unitPrice,
        quantity,
        subtotal:    itemSubtotal,
        customNote:  item.customNote || null,
      });
    }

    const shipping = subtotal >= SHIPPING_FREE_FROM ? 0 : SHIPPING_COST;
    const total    = subtotal + shipping;

    /* ── Upsert customer ──────────────────────────────────── */
    const dbCustomer = await prisma.customer.upsert({
      where:  { email: customer.email },
      update: { name: customer.name, phone: delivery.phone },
      create: {
        email: customer.email,
        name:  customer.name,
        phone: delivery.phone,
      },
    });

    /* ── Crear Order ──────────────────────────────────────── */
    const order = await prisma.order.create({
      data: {
        orderNumber:     generateOrderNumber(),
        customerId:      dbCustomer.id,
        subtotal,
        shipping,
        total,
        deliveryName:    delivery.name || customer.name,
        deliveryEmail:   customer.email,
        deliveryPhone:   delivery.phone,
        deliveryAddress: delivery.address || null,
        deliveryCity:    delivery.city    || "Madrid",
        deliveryZip:     delivery.zip     || null,
        deliveryNotes:   delivery.notes   || null,
        eventDate:       eventDate ? new Date(eventDate) : null,
        paymentMethod,
        items: { create: orderItems },
      },
      include: { items: true },
    });

    /* ── Si Stripe está configurado, crear sesión ─────────── */
    let checkoutUrl = null;
    if (paymentMethod === "STRIPE" && stripe) {
      const session = await stripe.checkout.sessions.create({
        mode: "payment",
        payment_method_types: ["card"],
        line_items: [
          ...order.items.map(i => ({
            price_data: {
              currency: "eur",
              product_data: { name: `${i.productName} (${i.sizeLabel})` },
              unit_amount: Math.round(Number(i.unitPrice) * 100),
            },
            quantity: i.quantity,
          })),
          ...(shipping > 0
            ? [{
                price_data: {
                  currency: "eur",
                  product_data: { name: "Envío Madrid" },
                  unit_amount: shipping * 100,
                },
                quantity: 1,
              }]
            : []),
        ],
        customer_email: customer.email,
        success_url: `${process.env.CLIENT_URL}/checkout/success?order=${order.orderNumber}`,
        cancel_url:  `${process.env.CLIENT_URL}/checkout/cancel?order=${order.orderNumber}`,
        metadata: {
          orderNumber: order.orderNumber,
          orderId:     String(order.id),
        },
      });

      await prisma.order.update({
        where: { id: order.id },
        data:  { stripeSessionId: session.id },
      });

      checkoutUrl = session.url;
    } else {
      // Sin Stripe: notificación inmediata por email
      await sendEmail(emailOrderConfirmation(order));
      await sendEmail(emailOrderNotification(order, order.items));
    }

    res.json({
      orderNumber: order.orderNumber,
      total: Number(order.total),
      checkoutUrl,
    });
  } catch (err) {
    next(err);
  }
});

router.get("/:orderNumber", async (req, res, next) => {
  try {
    const order = await prisma.order.findUnique({
      where: { orderNumber: req.params.orderNumber },
      include: { items: true, customer: true },
    });

    if (!order) {
      return res.status(404).json({ error: "Pedido no encontrado" });
    }

    res.json(order);
  } catch (err) {
    next(err);
  }
});

export default router;
