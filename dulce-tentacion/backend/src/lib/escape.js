/**
 * Escapa texto para insertarlo en HTML (emails).
 * Todo dato que venga del cliente pasa por aquí antes de ir a una plantilla.
 */
const MAP = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };

export const esc = value => String(value ?? "").replace(/[&<>"']/g, ch => MAP[ch]);

/** Escapa y convierte saltos de línea en <br> (para mensajes largos). */
export const escMultiline = value => esc(value).replace(/\r?\n/g, "<br>");
