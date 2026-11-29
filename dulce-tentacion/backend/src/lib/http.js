/**
 * Utilidades HTTP: errores con código y wrapper para rutas async.
 */

export class HttpError extends Error {
  /**
   * @param {number} status   código HTTP
   * @param {string} message  mensaje que verá el cliente
   * @param {object} [fields] errores por campo: { email: "Email no válido" }
   */
  constructor(status, message, fields) {
    super(message);
    this.status = status;
    this.fields = fields;
    this.expose = true; // mensaje pensado para el usuario
  }
}

/** Envuelve un handler async para que sus errores lleguen al middleware de errores. */
export const route = fn => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);
