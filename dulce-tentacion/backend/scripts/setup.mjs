/**
 * Prepara el backend en local (lo llama `npm run setup`).
 * - Crea backend/.env a partir de .env.example si no existe.
 * - Genera una ADMIN_API_KEY aleatoria si está vacía y la muestra una vez.
 */

import fs from "node:fs";
import path from "node:path";
import { randomBytes } from "node:crypto";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const envPath = path.join(root, ".env");

if (!fs.existsSync(envPath)) {
  fs.copyFileSync(path.join(root, ".env.example"), envPath);
  console.log("✓ Creado backend/.env");
}

let env = fs.readFileSync(envPath, "utf8");
if (/^ADMIN_API_KEY=\s*$/m.test(env)) {
  const key = randomBytes(24).toString("base64url");
  env = env.replace(/^ADMIN_API_KEY=\s*$/m, `ADMIN_API_KEY=${key}`);
  fs.writeFileSync(envPath, env);
  console.log(`✓ Clave del panel /admin generada (guárdala):\n\n    ${key}\n`);
} else {
  console.log("✓ ADMIN_API_KEY ya estaba definida en backend/.env");
}
