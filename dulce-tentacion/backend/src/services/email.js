/**
 * Email service — nodemailer con transport SMTP
 */

import nodemailer from "nodemailer";

const transporter = process.env.EMAIL_HOST
  ? nodemailer.createTransport({
      host: process.env.EMAIL_HOST,
      port: Number(process.env.EMAIL_PORT) || 587,
      secure: false,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    })
  : null;

const FROM = process.env.EMAIL_USER
  ? `"Dulce Tentación" <${process.env.EMAIL_USER}>`
  : "no-reply@dulcetentacion.es";

const OWNER_EMAIL = process.env.OWNER_EMAIL || process.env.EMAIL_USER;

export async function sendEmail({ to, subject, html, text }) {
  if (!transporter) {
    console.warn("⚠️  Email no configurado. Skip:", subject);
    return null;
  }
  return transporter.sendMail({ from: FROM, to, subject, html, text });
}

/* ─────────────────────────────────────────────────────────────
   Plantillas
───────────────────────────────────────────────────────────── */

export function emailOrderConfirmation(order) {
  return {
    to: order.deliveryEmail,
    subject: `Pedido confirmado · ${order.orderNumber}`,
    html: `
      <div style="font-family: Georgia, serif; max-width: 560px; margin: 0 auto; padding: 24px; color: #18281C;">
        <h2 style="color: #2B4A30;">¡Hola ${order.deliveryName}!</h2>
        <p>Hemos recibido tu encargo correctamente.</p>
        <p><strong>Nº de pedido:</strong> ${order.orderNumber}</p>
        <p><strong>Total:</strong> ${Number(order.total).toFixed(2)}€</p>
        <p>Dinamar se pondrá en contacto contigo en menos de 24 horas para confirmar todos los detalles.</p>
        <hr style="border: none; border-top: 1px solid #EAD9C4; margin: 24px 0;" />
        <p style="color: #9A8E80; font-size: 12px;">Dulce Tentación Bakery by Dinamar · Madrid</p>
      </div>
    `,
  };
}

export function emailOrderNotification(order, items) {
  const itemsList = items
    .map(i => `<li>${i.productName} (${i.sizeLabel}) × ${i.quantity} — ${Number(i.subtotal).toFixed(2)}€</li>`)
    .join("");
  return {
    to: OWNER_EMAIL,
    subject: `🍰 Nuevo pedido · ${order.orderNumber}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 560px;">
        <h2>Nuevo pedido recibido</h2>
        <p><strong>Pedido:</strong> ${order.orderNumber}</p>
        <p><strong>Cliente:</strong> ${order.deliveryName} · ${order.deliveryPhone} · ${order.deliveryEmail}</p>
        <p><strong>Dirección:</strong> ${order.deliveryAddress || "—"}, ${order.deliveryCity} ${order.deliveryZip || ""}</p>
        <p><strong>Fecha del evento:</strong> ${order.eventDate ? new Date(order.eventDate).toLocaleDateString("es-ES") : "Sin especificar"}</p>
        ${order.deliveryNotes ? `<p><strong>Notas:</strong> ${order.deliveryNotes}</p>` : ""}
        <h3>Productos</h3>
        <ul>${itemsList}</ul>
        <p><strong>Total:</strong> ${Number(order.total).toFixed(2)}€</p>
      </div>
    `,
  };
}

export function emailContactNotification(message) {
  return {
    to: OWNER_EMAIL,
    subject: `📩 Nueva consulta · ${message.eventType}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 560px;">
        <h2>Nueva consulta de contacto</h2>
        <p><strong>De:</strong> ${message.name}</p>
        <p><strong>Email:</strong> ${message.email}</p>
        <p><strong>Teléfono:</strong> ${message.phone || "—"}</p>
        <p><strong>Tipo de evento:</strong> ${message.eventType}</p>
        <p><strong>Fecha:</strong> ${message.eventDate ? new Date(message.eventDate).toLocaleDateString("es-ES") : "—"}</p>
        <p><strong>Personas:</strong> ${message.guests || "—"}</p>
        <hr />
        <p>${message.message}</p>
      </div>
    `,
  };
}

export function emailContactAutoReply(message) {
  return {
    to: message.email,
    subject: "Hemos recibido tu consulta · Dulce Tentación",
    html: `
      <div style="font-family: Georgia, serif; max-width: 560px; margin: 0 auto; padding: 24px; color: #18281C;">
        <h2 style="color: #2B4A30;">¡Hola ${message.name}!</h2>
        <p>Gracias por escribirme. He recibido tu consulta sobre tu ${message.eventType} y te respondo en menos de 24 horas con un presupuesto personalizado.</p>
        <p>Mientras tanto, puedes seguirme en Instagram para ver más diseños:</p>
        <p><a href="https://www.instagram.com/dulcetentacionbakery_madrid" style="color: #B08D5C;">@dulcetentacionbakery_madrid</a></p>
        <hr style="border: none; border-top: 1px solid #EAD9C4; margin: 24px 0;" />
        <p style="color: #9A8E80; font-size: 12px;">Dinamar · Dulce Tentación Bakery · Madrid</p>
      </div>
    `,
  };
}
