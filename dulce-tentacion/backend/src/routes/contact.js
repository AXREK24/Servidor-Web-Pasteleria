/**
 * /api/contact
 * ─────────────────────────────────────────────────────────────
 * POST /  · guarda la consulta, avisa a Dinamar y envía acuse al cliente
 */

import { Router } from "express";
import { prisma } from "../services/prisma.js";
import { sendEmail, emailContactNotification, emailContactAutoReply } from "../services/email.js";
import { EVENT_TYPES } from "../config/catalog.js";
import { route } from "../lib/http.js";
import { rules, validate } from "../lib/validate.js";

const router = Router();

router.post("/", route(async (req, res) => {
  // Campo trampa: los bots lo rellenan, las personas no lo ven
  if (req.body?.website) return res.status(201).json({ ok: true });

  const data = validate({
    name:      rules.text({ required: true, min: 2, max: 80, label: "El nombre" }),
    email:     rules.email(),
    phone:     rules.phone({ required: false }),
    eventType: rules.oneOf(EVENT_TYPES, { label: "El tipo de celebración" }),
    eventDate: rules.date({ required: false, label: "La fecha" }),
    guests:    rules.int({ min: 1, max: 500, label: "El número de personas" }),
    message:   rules.text({ required: true, min: 10, max: 2000, label: "El mensaje" }),
    consent:   rules.bool({ mustBeTrue: true, message: "Necesitamos tu permiso para responderte" }),
  }, req.body);

  const contactMessage = await prisma.$transaction(async tx => {
    const customer = await tx.customer.upsert({
      where:  { email: data.email },
      update: { name: data.name, ...(data.phone ? { phone: data.phone } : {}) },
      create: { email: data.email, name: data.name, phone: data.phone },
    });
    return tx.contactMessage.create({
      data: {
        customerId: customer.id,
        name: data.name,
        email: data.email,
        phone: data.phone,
        eventType: data.eventType,
        eventDate: data.eventDate,
        guests: data.guests,
        message: data.message,
      },
    });
  });

  Promise.all([
    sendEmail(emailContactNotification(contactMessage)),
    sendEmail(emailContactAutoReply(contactMessage)),
  ]).catch(err => console.error("[email] contacto", err.message));

  res.status(201).json({ ok: true, messageId: contactMessage.id });
}));

export default router;
