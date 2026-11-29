/**
 * <Photo> — fotografía responsive desde src/data/photos.json.
 * Acepta un slug del catálogo de fotos o una URL absoluta (fotos propias
 * subidas desde el panel). Sin `priority` se carga en diferido.
 */

import photos from "../data/photos.json";

export default function Photo({
  name, alt, ratio = "4x3", sizes = "(min-width: 900px) 50vw, 100vw",
  priority = false, className = "", zoom = false,
}) {
  const p = photos[name];
  const frame = `photo photo--${ratio}${zoom ? " hover-zoom" : ""} ${className}`.trim();

  if (!p) {
    // URL propia (https://...) o ruta en /img
    if (name && /^(https?:)?\/\//.test(name) || name?.startsWith("/")) {
      return (
        <div className={frame}>
          <img src={name} alt={alt ?? ""} loading={priority ? "eager" : "lazy"} decoding="async" />
        </div>
      );
    }
    return null;
  }

  // Si el marco es más vertical que la foto, la foto se recorta y se muestra
  // más ancha que el marco: se pide un archivo proporcionalmente mayor.
  const FRAME = { "4x5": 0.8, "1x1": 1, "4x3": 4 / 3, "3x2": 1.5 };
  const factor = FRAME[ratio] ? Math.max(1, (p.width / p.height) / FRAME[ratio]) : 1;
  const effectiveSizes = factor > 1.02
    ? sizes.split(",").map(part => part.replace(/(\d+(?:\.\d+)?)(vw|px)\s*$/, (_, n, unit) => `${Math.ceil(Number(n) * factor)}${unit}`)).join(",")
    : sizes; // solo se escala el ancho final de cada tramo, nunca la condición (min-width: …)

  return (
    <div className={frame}>
      <img
        src={p.src}
        srcSet={p.srcset}
        sizes={effectiveSizes}
        width={p.width}
        height={p.height}
        alt={alt ?? p.alt}
        style={{ objectPosition: p.focus }}
        loading={priority ? "eager" : "lazy"}
        fetchpriority={priority ? "high" : undefined}
        decoding={priority ? "sync" : "async"}
      />
    </div>
  );
}

export const hasPhoto = name => Boolean(photos[name]) || /^(https?:)?\/\//.test(name ?? "") || String(name ?? "").startsWith("/");
export const photoCredits = () => Object.entries(photos).map(([slug, p]) => ({ slug, alt: p.alt, ...p.credit }));
