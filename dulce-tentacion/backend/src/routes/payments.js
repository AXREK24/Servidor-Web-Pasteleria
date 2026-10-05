/**
 * /api/payments/webhook
 * ─────────────────────────────────────────────────────────────
 * Recibe eventos de Stripe (necesita raw body — registrado en index.js
 * ANTES del express.json() global).
 *
 * Eventos manejados:
 *   - checkout.session.completed → marca Order como PAID/CONFIRMED
 *
 * Test local:
 *   stripe listen --forward-to localhost:4000/api/payments/webhook
 */

import { stripe } from "../services/stripe.js";
import { prisma } from "../services/prisma.js";
import { sendEmail, emailOrderConfirmation, emailOrderNotification } from "../services/email.js";

export default async function paymentsWebhook(req, res) {
  if (!stripe) {
    return res.status(503).json({ error: "Stripe no configurado" });
  }

  const sig    = req.headers["stripe-signature"];
  const secret = process.env.STRIPE_WEBHOOK_SECRET;

  let event;
  try {
    event = stripe.webhooks.constructEvent(req.body, sig, secret);
  } catch (err) {
    console.error("[Stripe webhook] Signature inválida:", err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  try {
    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object;
        const orderNumber = session.metadata?.orderNumber;

        if (!orderNumber) {
          console.warn("[Stripe webhook] Sin orderNumber en metadata");
          break;
        }

        const order = await prisma.order.update({
          where: { orderNumber },
          data: {
            paymentStatus: "PAID",
            status:        "CONFIRMED",
            paidAt:        new Date(),
          },
          include: { items: true },
        });

        // Notificaciones (no bloqueantes)
        Promise.all([
          sendEmail(emailOrderConfirmation(order)),
          sendEmail(emailOrderNotification(order, order.items)),
        ]).catch(err => console.error("Email error:", err));

        console.log(`[Stripe webhook] Pedido pagado: ${orderNumber}`);
        break;
      }

      case "checkout.session.expired":
      case "payment_intent.payment_failed": {
        const session = event.data.object;
        const orderNumber = session.metadata?.orderNumber;
        if (orderNumber) {
          await prisma.order.update({
            where: { orderNumber },
            data: { paymentStatus: "FAILED" },
          });
        }
        break;
      }

      default:
        console.log(`[Stripe webhook] Evento sin manejar: ${event.type}`);
    }

    res.json({ received: true });
  } catch (err) {
    console.error("[Stripe webhook] Error procesando:", err);
    res.status(500).json({ error: "Webhook handler failed" });
  }
}
