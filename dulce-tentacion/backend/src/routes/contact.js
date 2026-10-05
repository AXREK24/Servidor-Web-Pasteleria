/**
 * /api/contact
 * ─────────────────────────────────────────────────────────────
 * POST /  · crea ContactMessage + notifica a Dinamar + auto-respuesta
 */

import { Router } from "express";
import { prisma } from "../services/prisma.js";
import {
  sendEmail,
  emailContactNotification,
  emailContactAutoReply,
} from "../services/email.js";

const router = Router();

router.post("/", async (req, res, next) => {
  try {
    const { name, email, phone, eventType, eventDate, guests, message } = req.body;

    /* ── Validaciones básicas ─────────────────────────────── */
    if (!name || !email || !message) {
      return res.status(400).json({ error: "Nombre, email y mensaje son obligatorios" });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ error: "Email no válido" });
    }
    if (message.length > 2000) {
      return res.status(400).json({ error: "Mensaje demasiado largo" });
    }

    /* ── Upsert customer ──────────────────────────────────── */
    const customer = await prisma.customer.upsert({
      where:  { email },
      update: { name, phone: phone || undefined },
      create: { email, name, phone: phone || null },
    });

    /* ── Crear ContactMessage ─────────────────────────────── */
    const contactMessage = await prisma.contactMessage.create({
      data: {
        customerId: customer.id,
        name,
        email,
        phone:     phone || null,
        eventType: eventType || "otro",
        eventDate: eventDate ? new Date(eventDate) : null,
        guests:    guests ? Number(guests) : null,
        message,
      },
    });

    /* ── Emails (no bloqueantes) ──────────────────────────── */
    Promise.all([
      sendEmail(emailContactNotification(contactMessage)),
      sendEmail(emailContactAutoReply(contactMessage)),
    ]).catch(err => console.error("Email send failed:", err));

    res.json({
      ok: true,
      messageId: contactMessage.id,
      message: "Mensaje recibido. Dinamar te responderá en menos de 24 horas.",
    });
  } catch (err) {
    next(err);
  }
});

export default router;
