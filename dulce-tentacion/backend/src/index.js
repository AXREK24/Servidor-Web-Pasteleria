/**
 * Express server — Dulce Tentación API
 * ─────────────────────────────────────────────────────────────
 * Endpoints:
 *   GET  /health
 *   GET  /api/products
 *   GET  /api/products/:slug
 *   POST /api/orders
 *   GET  /api/orders/:orderNumber
 *   POST /api/contact
 *   GET  /api/instagram
 *   POST /api/instagram/sync
 *   POST /api/payments/webhook   (Stripe)
 */

import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import rateLimit from "express-rate-limit";

import productsRouter from "./routes/products.js";
import ordersRouter   from "./routes/orders.js";
import contactRouter  from "./routes/contact.js";
import instagramRouter from "./routes/instagram.js";
import paymentsRouter from "./routes/payments.js";

const app  = express();
const PORT = process.env.PORT || 4000;

/* ─────────────────────────────────────────────────────────────
   IMPORTANTE: webhook de Stripe necesita raw body
   y debe registrarse ANTES de express.json()
───────────────────────────────────────────────────────────── */
app.post(
  "/api/payments/webhook",
  express.raw({ type: "application/json" }),
  paymentsRouter
);

/* ─────────────────────────────────────────────────────────────
   MIDDLEWARES GLOBALES
───────────────────────────────────────────────────────────── */
app.use(helmet());
app.use(cors({
  origin: process.env.CLIENT_URL || "http://localhost:5173",
  credentials: true,
}));
app.use(morgan(process.env.NODE_ENV === "production" ? "combined" : "dev"));
app.use(express.json({ limit: "1mb" }));

// Rate limiting básico — protege contra abuso
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,  // 15 min
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
});
app.use("/api/", apiLimiter);

/* ─────────────────────────────────────────────────────────────
   RUTAS
───────────────────────────────────────────────────────────── */
app.get("/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

app.use("/api/products",  productsRouter);
app.use("/api/orders",    ordersRouter);
app.use("/api/contact",   contactRouter);
app.use("/api/instagram", instagramRouter);

/* ─────────────────────────────────────────────────────────────
   ERROR HANDLERS
───────────────────────────────────────────────────────────── */
app.use((req, res) => {
  res.status(404).json({ error: "Endpoint no encontrado" });
});

app.use((err, req, res, _next) => {
  console.error("[ERROR]", err);
  const status = err.status || 500;
  res.status(status).json({
    error: err.message || "Error interno del servidor",
    ...(process.env.NODE_ENV !== "production" && { stack: err.stack }),
  });
});

/* ─────────────────────────────────────────────────────────────
   START
───────────────────────────────────────────────────────────── */
app.listen(PORT, () => {
  console.log(`\n🍰  Dulce Tentación API`);
  console.log(`    Listening on http://localhost:${PORT}`);
  console.log(`    Environment: ${process.env.NODE_ENV || "development"}\n`);
});
