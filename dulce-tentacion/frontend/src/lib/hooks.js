/**
 * Hooks compartidos: datos de la API, metadatos de página y aparición al hacer scroll.
 */

import { useEffect, useRef, useState } from "react";
import { api } from "./api";
import { SITE } from "../data/site";

/** GET a la API con estado de carga y error. Cancela al desmontar. */
export function useApi(path, { enabled = true } = {}) {
  const [state, setState] = useState({ data: null, error: null, loading: enabled });

  useEffect(() => {
    if (!enabled || !path) return undefined;
    const ctrl = new AbortController();
    setState(s => ({ ...s, loading: true, error: null }));
    api(path, { signal: ctrl.signal })
      .then(data => setState({ data, error: null, loading: false }))
      .catch(error => { if (error.name !== "AbortError") setState({ data: null, error, loading: false }); });
    return () => ctrl.abort();
  }, [path, enabled]);

  return state;
}

function setMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

/** Título, descripción, canonical y Open Graph de cada página. */
export function useMeta({ title, description, path, image, noindex = false }) {
  useEffect(() => {
    const fullTitle = title ? `${title} · ${SITE.name}` : SITE.defaultTitle;
    const desc = description || SITE.description;
    const url = `${SITE.url}${path ?? window.location.pathname}`;
    const img = `${SITE.url}${image || SITE.shareImage}`;

    document.title = fullTitle;
    setMeta("name", "description", desc);
    setMeta("name", "robots", noindex ? "noindex" : "index, follow");
    setMeta("property", "og:title", fullTitle);
    setMeta("property", "og:description", desc);
    setMeta("property", "og:url", url);
    setMeta("property", "og:image", img);
    setMeta("name", "twitter:card", "summary_large_image");

    let link = document.head.querySelector('link[rel="canonical"]');
    if (!link) {
      link = document.createElement("link");
      link.rel = "canonical";
      document.head.appendChild(link);
    }
    link.href = url;
  }, [title, description, path, image, noindex]);
}

/**
 * Marca un bloque de texto para que aparezca suavemente al entrar en pantalla.
 * Las fotografías nunca se ocultan: se ven desde el primer pintado.
 */
export function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.classList.add("is-in");
      return undefined;
    }
    el.classList.add("reveal");
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        el.classList.add("is-in");
        io.disconnect();
      }
    }, { rootMargin: "0px 0px -10% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}
