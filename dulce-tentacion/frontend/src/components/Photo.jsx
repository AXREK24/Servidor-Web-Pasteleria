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

  return (
    <div className={frame}>
      <img
        src={p.src}
        srcSet={p.srcset}
        sizes={sizes}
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
