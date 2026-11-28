/**
 * Descarga y optimiza las fotografías de la web.
 * ─────────────────────────────────────────────────────────────
 * Uso:  npm run images
 *
 * - Lee la lista de fotos de `scripts/photos.source.json`.
 * - Descarga cada original de Wikimedia Commons a 2048 px de ancho.
 * - Genera WebP en varios anchos en `public/img/<slug>-<ancho>.webp`.
 * - Escribe `src/data/photos.json` con medidas, alt y créditos
 *   (autor y licencia), que usa el componente <Photo> y la página
 *   de créditos.
 *
 * Para usar una foto propia: pon el JPG en `scripts/originals/<slug>.jpg`
 * y quita su `file` del JSON; el script la toma de ahí en vez de descargarla.
 */

import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT_DIR = path.join(root, "public", "img");
const CACHE_DIR = path.join(root, "scripts", "originals");
const DATA_FILE = path.join(root, "src", "data", "photos.json");
const WIDTHS = [480, 800, 1200, 1600];
const HERO_WIDTHS = [640, 960, 1440, 2000];

const list = JSON.parse(await fs.readFile(path.join(root, "scripts", "photos.source.json"), "utf8"));
await fs.mkdir(OUT_DIR, { recursive: true });
await fs.mkdir(CACHE_DIR, { recursive: true });

async function original(photo) {
  const cached = path.join(CACHE_DIR, `${photo.slug}.jpg`);
  try {
    return await fs.readFile(cached);
  } catch {
    if (!photo.file) throw new Error(`Falta scripts/originals/${photo.slug}.jpg`);
  }
  const url = `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(photo.file)}?width=2048`;
  const res = await fetch(url, { headers: { "User-Agent": "dulce-tentacion-image-script/1.0" } });
  if (!res.ok) throw new Error(`${photo.slug}: HTTP ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  await fs.writeFile(cached, buf);
  return buf;
}

const out = {};
for (const photo of list) {
  const input = await original(photo);
  const base = sharp(input).rotate();
  const meta = await base.metadata();
  const widths = (photo.hero ? HERO_WIDTHS : WIDTHS).filter(w => w <= meta.width);
  const files = [];
  for (const w of widths) {
    const file = `${photo.slug}-${w}.webp`;
    const info = await sharp(input).rotate().resize({ width: w }).webp({ quality: photo.hero ? 74 : 70, effort: 5 })
      .toFile(path.join(OUT_DIR, file));
    files.push({ w, file, kb: Math.round(info.size / 1024) });
  }
  out[photo.slug] = {
    width: meta.width,
    height: meta.height,
    alt: photo.alt,
    focus: photo.focus || "50% 50%",
    srcset: files.map(f => `/img/${f.file} ${f.w}w`).join(", "),
    src: `/img/${files[Math.min(1, files.length - 1)].file}`,
    credit: photo.credit,
  };
  console.log(`✓ ${photo.slug}: ${files.map(f => `${f.w}w ${f.kb}KB`).join(" · ")}`);
}

await fs.writeFile(DATA_FILE, JSON.stringify(out, null, 2) + "\n");
console.log(`\n${Object.keys(out).length} fotos → src/data/photos.json`);
