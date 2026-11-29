/**
 * Genera los archivos de SEO y los iconos (npm run seo):
 *  - public/share.jpg            imagen para compartir (1200×630)
 *  - public/apple-touch-icon.png y public/icon-512.png
 *  - public/sitemap.xml          con las páginas y los productos visibles
 *
 * Los productos se leen de la API (backend arrancado en :4000);
 * si no responde, el sitemap incluye solo las páginas fijas.
 * SITE_URL cambia el dominio:  SITE_URL=https://midominio.es npm run seo
 */

import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const pub = path.join(root, "public");
const SITE = (process.env.SITE_URL || "https://dulcetentacion.es").replace(/\/$/, "");
const API = process.env.API_URL || "http://localhost:4000";

// Imagen para compartir: la foto del hero recortada a 1200×630
await sharp(path.join(pub, "img", "tarta-flores-silvestres-2000.webp"))
  .resize(1200, 630, { fit: "cover", position: "centre" })
  .jpeg({ quality: 82, mozjpeg: true })
  .toFile(path.join(pub, "share.jpg"));

// Iconos a partir del favicon SVG
const svg = await fs.readFile(path.join(pub, "favicon.svg"));
await sharp(svg, { density: 600 }).resize(180, 180).png().toFile(path.join(pub, "apple-touch-icon.png"));
await sharp(svg, { density: 1200 }).resize(512, 512).png().toFile(path.join(pub, "icon-512.png"));

// Sitemap
const pages = ["/", "/carta", "/personaliza", "/nosotros", "/preguntas", "/contacto", "/privacidad", "/creditos"];
let products = [];
try {
  const res = await fetch(`${API}/api/products?limit=100`, { signal: AbortSignal.timeout(3000) });
  products = (await res.json()).products.map(p => `/carta/${p.slug}`);
} catch {
  console.warn("! API no disponible: el sitemap no incluye los productos");
}
const today = new Date().toISOString().slice(0, 10);
const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[...pages, ...products].map(p => `  <url><loc>${SITE}${p}</loc><lastmod>${today}</lastmod></url>`).join("\n")}
</urlset>
`;
await fs.writeFile(path.join(pub, "sitemap.xml"), xml);
console.log(`✓ share.jpg, iconos y sitemap.xml (${pages.length + products.length} URLs)`);
