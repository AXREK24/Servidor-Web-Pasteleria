/**
 * Validación mínima sin dependencias.
 * ─────────────────────────────────────────────────────────────
 * Cada regla recibe el valor crudo y devuelve { value } o { error }.
 * `validate(rules, body)` aplica todas y lanza HttpError 400 con los
 * errores por campo, para que el frontend los muestre bajo cada input.
 */

import { HttpError } from "./http.js";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^\+?[0-9\s().-]{9,20}$/;

/** Limpia espacios y caracteres de control (salvo saltos de línea). */
const clean = v => String(v).replace(/[\u0000-\u0009\u000B-\u001F\u007F]/g, "").trim();

const isEmpty = v => v === undefined || v === null || (typeof v === "string" && v.trim() === "");

export const rules = {
  text: ({ required = false, min = 0, max = 500, label = "Este campo" } = {}) => v => {
    if (isEmpty(v)) return required ? { error: `${label} es obligatorio` } : { value: null };
    const s = clean(v);
    if (s.length < min) return { error: `${label} debe tener al menos ${min} caracteres` };
    if (s.length > max) return { error: `${label} admite como máximo ${max} caracteres` };
    return { value: s };
  },

  email: ({ required = true } = {}) => v => {
    if (isEmpty(v)) return required ? { error: "El email es obligatorio" } : { value: null };
    const s = clean(v).toLowerCase();
    return EMAIL_RE.test(s) && s.length <= 160 ? { value: s } : { error: "Revisa el email: no parece válido" };
  },

  phone: ({ required = true } = {}) => v => {
    if (isEmpty(v)) return required ? { error: "El teléfono es obligatorio" } : { value: null };
    const s = clean(v);
    return PHONE_RE.test(s) ? { value: s } : { error: "Escribe un teléfono de al menos 9 cifras" };
  },

  int: ({ required = false, min = -Infinity, max = Infinity, label = "El número" } = {}) => v => {
    if (isEmpty(v)) return required ? { error: `${label} es obligatorio` } : { value: null };
    const n = Number(v);
    if (!Number.isInteger(n)) return { error: `${label} debe ser un número entero` };
    if (n < min || n > max) return { error: `${label} debe estar entre ${min} y ${max}` };
    return { value: n };
  },

  oneOf: (allowed, { required = true, label = "La opción" } = {}) => v => {
    if (isEmpty(v)) return required ? { error: `${label} es obligatoria` } : { value: null };
    return allowed.includes(v) ? { value: v } : { error: `${label} no es válida` };
  },

  /** Fecha AAAA-MM-DD, opcionalmente con antelación mínima en días. */
  date: ({ required = false, minDaysAhead = 0, maxDaysAhead = 400, label = "La fecha" } = {}) => v => {
    if (isEmpty(v)) return required ? { error: `${label} es obligatoria` } : { value: null };
    if (!/^\d{4}-\d{2}-\d{2}$/.test(String(v))) return { error: `${label} no es válida` };
    const d = new Date(`${v}T12:00:00`);
    if (Number.isNaN(d.getTime())) return { error: `${label} no es válida` };
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const days = Math.round((d - today) / 86_400_000);
    if (days < minDaysAhead) {
      return { error: minDaysAhead > 0 ? `Necesitamos al menos ${minDaysAhead} días de antelación` : `${label} ya ha pasado` };
    }
    if (days > maxDaysAhead) return { error: `${label} está demasiado lejos` };
    return { value: d };
  },

  bool: ({ mustBeTrue = false, message = "Debes aceptarlo para continuar" } = {}) => v => {
    const b = v === true || v === "true" || v === "on";
    return mustBeTrue && !b ? { error: message } : { value: b };
  },
};

/**
 * Aplica `schema` (objeto campo → regla) a `input`.
 * Devuelve los valores limpios o lanza HttpError(400) con { fields }.
 */
export function validate(schema, input = {}, prefix = "") {
  const data = {};
  const fields = {};
  for (const [key, rule] of Object.entries(schema)) {
    const r = rule(input?.[key]);
    if (r.error) fields[prefix + key] = r.error;
    else data[key] = r.value;
  }
  if (Object.keys(fields).length) throw new HttpError(400, "Revisa los campos marcados", fields);
  return data;
}

/** Entero acotado para paginación (?page, ?limit). */
export const clampInt = (v, def, min, max) => {
  const n = Number.parseInt(v, 10);
  return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : def;
};
