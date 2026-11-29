/**
 * Express server — Dulce Tentación API
 * ─────────────────────────────────────────────────────────────
 * Públicas:
 *   GET  /health
 *   GET  /api/products · /api/products/categories · /api/products/:slug
 *   GET  /api/custom-cake/options · POST /api/custom-cake/quote
 *   POST /api/orders · GET /api/orders/:orderNumber
 *   POST /api/contact
 *   GET  /api/reviews · GET /api/instagram
 *   POST /api/payments/webhook   (Stripe, firma verificada)
 * Panel (cabecera x-admin-key):
 *   /api/admin/*  (ver routes/admin.js)
 */

import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import rateLimit from "express-rate-limit";

import productsRouter   from "./routes/products.js";
import customCakeRouter from "./routes/customCake.js";
import ordersRouter     from "./routes/orders.js";
import contactRouter    from "./routes/contact.js";
import reviewsRouter    from "./routes/reviews.js";
import instagramRouter  from "./routes/instagram.js";
import adminRouter      from "./routes/admin.js";
import paymentsWebhook  from "./routes/payments.js";

const app  = express();
const PORT = Number(process.env.PORT) || 4000;
const isProd = process.env.NODE_ENV === "production";

// Detrás de un proxy (Render, Railway, Nginx) para que el rate limit vea la IP real
if (process.env.TRUST_PROXY) app.set("trust proxy", Number(process.env.TRUST_PROXY) || 1);
app.disable("x-powered-by");

/* ── Webhook de Stripe: necesita el cuerpo crudo, antes de express.json() ── */
app.post("/api/payments/webhook", express.raw({ type: "application/json", limit: "1mb" }), paymentsWebhook);

/* ── Middlewares globales ─────────────────────────────────── */
app.use(helmet());

// CLIENT_URL admite varias URLs separadas por comas (local + producción)
const allowedOrigins = (process.env.CLIENT_URL || "http://localhost:5173").split(",").map(s => s.trim());
// En GitHub Codespaces la web se abre desde https://<nombre>-5173.app.github.dev
const codespacesHost = process.env.CODESPACE_NAME ? `${process.env.CODESPACE_NAME}-5173.app.github.dev` : null;
app.use(cors({
  origin(origin, cb) {
    // Sin cabecera Origin (curl, peticiones del mismo servidor) se permite
    if (!origin || allowedOrigins.includes(origin)) return cb(null, true);
    if (codespacesHost && origin === `https://${codespacesHost}`) return cb(null, true);
    cb(Object.assign(new Error("Origen no permitido"), { status: 403, expose: true }));
  },
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
  allowedHeaders: ["Content-Type", "x-admin-key"],
  maxAge: 600,
}));

app.use(morgan(isProd ? "combined" : "dev"));
app.use(express.json({ limit: "100kb" }));

const limiter = (windowMin, max, message) => rateLimit({
  windowMs: windowMin * 60 * 1000,
  limit: max,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: { error: message },
});

app.use("/api/", limiter(15, 300, "Demasiadas peticiones. Prueba de nuevo en unos minutos."));
// Formularios: límites estrictos contra spam
app.post("/api/contact", limiter(60, 8, "Has enviado varias consultas seguidas. Escríbenos por WhatsApp si es urgente."));
app.post("/api/orders",  limiter(60, 10, "Demasiados encargos seguidos desde esta conexión. Escríbenos por WhatsApp."));
app.use("/api/admin",    limiter(15, 120, "Demasiados intentos en el panel. Espera unos minutos."));

/* ── Rutas ────────────────────────────────────────────────── */
app.get("/health", (_req, res) => res.json({ status: "ok", timestamp: new Date().toISOString() }));

app.use("/api/products",    productsRouter);
app.use("/api/custom-cake", customCakeRouter);
app.use("/api/orders",      ordersRouter);
app.use("/api/contact",     contactRouter);
app.use("/api/reviews",     reviewsRouter);
app.use("/api/instagram",   instagramRouter);
app.use("/api/admin",       adminRouter);

/* ── Errores ──────────────────────────────────────────────── */
app.use((_req, res) => res.status(404).json({ error: "Esta dirección de la API no existe" }));

// eslint-disable-next-line no-unused-vars
app.use((err, req, res, _next) => {
  // JSON mal formado
  if (err.type === "entity.parse.failed") return res.status(400).json({ error: "El cuerpo de la petición no es JSON válido" });
  if (err.type === "entity.too.large")    return res.status(413).json({ error: "La petición es demasiado grande" });
  // Registro no encontrado en Prisma (update/delete)
  if (err.code === "P2025") return res.status(404).json({ error: "No encontrado" });
  if (err.code === "P2002") return res.status(409).json({ error: "Ya existe un registro con ese valor", fields: { [err.meta?.target?.[0] ?? "slug"]: "Ya está en uso" } });

  const status = err.status || 500;
  if (status >= 500) console.error(`[ERROR] ${req.method} ${req.originalUrl}`, err);
  res.status(status).json({
    error: err.expose ? err.message : "Algo ha fallado en el servidor. Inténtalo de nuevo o escríbenos por WhatsApp.",
    ...(err.fields && { fields: err.fields }),
    ...(!isProd && status >= 500 && { debug: err.message }),
  });
});

app.listen(PORT, () => {
  console.log(`\nDulce Tentación API · http://localhost:${PORT} · ${process.env.NODE_ENV || "development"}`);
  if (!process.env.ADMIN_API_KEY) console.log("  · Panel desactivado: falta ADMIN_API_KEY en .env");
  if (!process.env.EMAIL_HOST)    console.log("  · Emails desactivados: se muestran en consola");
});
