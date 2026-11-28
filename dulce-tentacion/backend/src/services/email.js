/**
 * Email — nodemailer con transporte SMTP.
 * ─────────────────────────────────────────────────────────────
 * Sin EMAIL_HOST en .env los correos no se envían: se registran en
 * consola para poder probar todo en local.
 * Todo dato del cliente pasa por esc() antes de entrar en el HTML.
 */

import nodemailer from "nodemailer";
import { esc, escMultiline } from "../lib/escape.js";

const transporter = process.env.EMAIL_HOST
  ? nodemailer.createTransport({
      host: process.env.EMAIL_HOST,
      port: Number(process.env.EMAIL_PORT) || 587,
      secure: Number(process.env.EMAIL_PORT) === 465,
      auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
    })
  : null;

const FROM = `"Dulce Tentación" <${process.env.EMAIL_USER || "no-reply@localhost"}>`;
const OWNER_EMAIL = process.env.OWNER_EMAIL || process.env.EMAIL_USER;
const SITE = process.env.CLIENT_URL || "http://localhost:5173";

export async function sendEmail({ to, subject, html, replyTo }) {
  if (!transporter || !to) {
    console.info(`[email] (sin SMTP) → ${to ?? "—"} · ${subject}`);
    return null;
  }
  return transporter.sendMail({ from: FROM, to, subject, html, replyTo });
}

const euro = n => `${Number(n).toFixed(2).replace(".", ",")} €`;
const day = d => (d ? new Date(d).toLocaleDateString("es-ES", { weekday: "long", day: "numeric", month: "long" }) : "—");
const PAY = { BIZUM: "Bizum", TRANSFER: "Transferencia", CASH: "Efectivo al recoger", STRIPE: "Tarjeta" };

const layout = body => `
  <div style="font-family: Georgia, 'Times New Roman', serif; max-width: 560px; margin: 0 auto; padding: 28px 24px; color: #2b1d16; background: #fbf7f1;">
    ${body}
    <hr style="border: none; border-top: 1px solid #e8dccb; margin: 28px 0 16px;" />
    <p style="color: #7a6656; font-size: 12px; font-family: Arial, sans-serif;">Dulce Tentación · Pastelería por encargo en Madrid</p>
  </div>`;

const itemsTable = items => `
  <table style="width:100%; border-collapse: collapse; font-family: Arial, sans-serif; font-size: 14px;">
    ${items.map(i => `
      <tr>
        <td style="padding: 8px 0; border-bottom: 1px solid #e8dccb;">
          <strong>${esc(i.productName)}</strong> · ${esc(i.sizeLabel)} × ${i.quantity}
          ${i.customNote ? `<br><span style="color:#7a6656; font-size: 12px;">${esc(i.customNote)}</span>` : ""}
        </td>
        <td style="padding: 8px 0; border-bottom: 1px solid #e8dccb; text-align: right; white-space: nowrap;">${euro(i.subtotal)}</td>
      </tr>`).join("")}
  </table>`;

export function emailOrderConfirmation(order, items = order.items ?? []) {
  return {
    to: order.deliveryEmail,
    replyTo: OWNER_EMAIL,
    subject: `Tu encargo ${order.orderNumber} · Dulce Tentación`,
    html: layout(`
      <h2 style="font-weight: normal; margin: 0 0 12px;">Hola, ${esc(order.deliveryName)}</h2>
      <p>Tenemos tu encargo <strong>${esc(order.orderNumber)}</strong> para el <strong>${esc(day(order.eventDate))}</strong>.
         Te escribimos en menos de 24 horas para confirmar los detalles${order.paymentMethod === "STRIPE" ? "" : " y la forma de pago"}.</p>
      ${itemsTable(items)}
      <p style="text-align:right; font-family: Arial, sans-serif;">
        ${order.shipping ? `Entrega: ${euro(order.shipping)}<br>` : ""}<strong>Total: ${euro(order.total)}</strong></p>
      <p style="font-family: Arial, sans-serif; font-size: 14px;">Pago: ${esc(PAY[order.paymentMethod] ?? order.paymentMethod)} ·
        ${order.deliveryMethod === "DELIVERY" ? "Entrega a domicilio" : "Recogida en el obrador"}</p>
      <p style="font-family: Arial, sans-serif; font-size: 14px;">Consulta el estado cuando quieras:
        <a href="${SITE}/encargo/confirmado?pedido=${encodeURIComponent(order.orderNumber)}" style="color:#9c3d2e;">ver mi encargo</a></p>`),
  };
}

export function emailOrderNotification(order, items = order.items ?? []) {
  return {
    to: OWNER_EMAIL,
    replyTo: order.deliveryEmail,
    subject: `Nuevo encargo ${order.orderNumber} · ${day(order.eventDate)}`,
    html: layout(`
      <h2 style="font-weight: normal; margin: 0 0 12px;">Nuevo encargo ${esc(order.orderNumber)}</h2>
      <p style="font-family: Arial, sans-serif; font-size: 14px; line-height: 1.6;">
        <strong>Cliente:</strong> ${esc(order.deliveryName)} · ${esc(order.deliveryPhone)} · ${esc(order.deliveryEmail)}<br>
        <strong>Para el:</strong> ${esc(day(order.eventDate))}<br>
        <strong>Entrega:</strong> ${order.deliveryMethod === "DELIVERY"
          ? `${esc(order.deliveryAddress)} (${esc(order.deliveryZip)})` : "Recoge en el obrador"}<br>
        <strong>Pago:</strong> ${esc(PAY[order.paymentMethod] ?? order.paymentMethod)}
        ${order.deliveryNotes ? `<br><strong>Notas:</strong> ${escMultiline(order.deliveryNotes)}` : ""}</p>
      ${itemsTable(items)}
      <p style="text-align:right; font-family: Arial, sans-serif;"><strong>Total: ${euro(order.total)}</strong></p>`),
  };
}

const EVENT = { "cumpleaños": "cumpleaños", boda: "boda", comunion: "comunión", bautizo: "bautizo", empresa: "evento de empresa", otro: "celebración" };

export function emailContactNotification(m) {
  return {
    to: OWNER_EMAIL,
    replyTo: m.email,
    subject: `Consulta: ${EVENT[m.eventType] ?? "celebración"} · ${m.name}`.slice(0, 120),
    html: layout(`
      <h2 style="font-weight: normal; margin: 0 0 12px;">Nueva consulta</h2>
      <p style="font-family: Arial, sans-serif; font-size: 14px; line-height: 1.6;">
        <strong>De:</strong> ${esc(m.name)} · ${esc(m.email)}${m.phone ? ` · ${esc(m.phone)}` : ""}<br>
        <strong>Celebración:</strong> ${esc(EVENT[m.eventType] ?? m.eventType)}<br>
        <strong>Fecha:</strong> ${esc(day(m.eventDate))} · <strong>Personas:</strong> ${m.guests ?? "—"}</p>
      <p style="font-family: Arial, sans-serif; font-size: 14px; line-height: 1.6; background:#fff; padding: 14px; border: 1px solid #e8dccb;">${escMultiline(m.message)}</p>`),
  };
}

export function emailContactAutoReply(m) {
  return {
    to: m.email,
    replyTo: OWNER_EMAIL,
    subject: "Hemos recibido tu consulta · Dulce Tentación",
    html: layout(`
      <h2 style="font-weight: normal; margin: 0 0 12px;">Gracias, ${esc(m.name)}</h2>
      <p>Hemos recibido tu consulta para tu ${esc(EVENT[m.eventType] ?? "celebración")}.
         Dinamar la lee personalmente y te responde con un presupuesto en menos de 24 horas.</p>
      <p>Si quieres añadir una foto de inspiración, responde a este correo y adjúntala.</p>`),
  };
}
