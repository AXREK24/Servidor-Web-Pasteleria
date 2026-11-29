/**
 * Cliente de la API.
 * En local, Vite reenvía /api al backend (vite.config.js).
 * En producción, VITE_API_URL apunta al dominio de la API.
 */

const BASE = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "");

export class ApiError extends Error {
  constructor(message, status, fields = {}) {
    super(message);
    this.status = status;
    this.fields = fields;
  }
}

export async function api(path, { method = "GET", body, adminKey, signal } = {}) {
  let res;
  try {
    res = await fetch(`${BASE}/api${path}`, {
      method,
      signal,
      headers: {
        ...(body !== undefined && { "Content-Type": "application/json" }),
        ...(adminKey && { "x-admin-key": adminKey }),
      },
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  } catch (err) {
    if (err.name === "AbortError") throw err;
    throw new ApiError("No hay conexión con el servidor. Comprueba tu internet o escríbenos por WhatsApp.", 0);
  }

  if (res.status === 204) return null;
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new ApiError(data.error || "Algo ha fallado. Inténtalo de nuevo.", res.status, data.fields);
  return data;
}
