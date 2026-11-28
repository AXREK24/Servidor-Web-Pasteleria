/** Formatos en español de España. */

const euroFmt = new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR", minimumFractionDigits: 0, maximumFractionDigits: 2 });

export const euro = n => euroFmt.format(Number(n) || 0);

export const longDate = d =>
  d ? new Date(d).toLocaleDateString("es-ES", { weekday: "long", day: "numeric", month: "long" }) : "";

/** Fecha AAAA-MM-DD a `days` días de hoy, para el atributo min de <input type="date">. */
export function dateFromToday(days) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  const pad = n => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}
