/**
 * Reglas de negocio del catálogo y del configurador de tartas.
 * ─────────────────────────────────────────────────────────────
 * Fuente única de verdad para precios: el frontend pide estas opciones
 * a GET /api/custom-cake/options y el pedido se recalcula aquí, nunca
 * con el precio que manda el navegador.
 *
 * ⚠️ Precios y antelaciones de partida: Dinamar debe revisarlos.
 */

export const CATEGORIES = {
  CUMPLEANOS: "Cumpleaños",
  BODAS:      "Bodas",
  COMUNIONES: "Comuniones",
  BAUTIZOS:   "Bautizos",
  EMPRESAS:   "Eventos y empresa",
  TEMATICAS:  "Temáticas",
  DULCES:     "Dulces y cajas",
};

/** Los 14 alérgenos de declaración obligatoria (Reglamento UE 1169/2011). */
export const ALLERGENS = {
  gluten:     "Gluten",
  crustaceos: "Crustáceos",
  huevo:      "Huevo",
  pescado:    "Pescado",
  cacahuete:  "Cacahuete",
  soja:       "Soja",
  leche:      "Leche",
  frutos_secos: "Frutos de cáscara",
  apio:       "Apio",
  mostaza:    "Mostaza",
  sesamo:     "Sésamo",
  sulfitos:   "Sulfitos",
  altramuces: "Altramuces",
  moluscos:   "Moluscos",
};

export const ORDER_STATUSES   = ["PENDING", "CONFIRMED", "IN_PRODUCTION", "READY", "DELIVERED", "CANCELLED"];
export const PAYMENT_METHODS  = ["BIZUM", "TRANSFER", "CASH", "STRIPE"];
export const DELIVERY_METHODS = ["PICKUP", "DELIVERY"];
export const MESSAGE_STATUSES = ["NEW", "READ", "REPLIED", "ARCHIVED"];
export const EVENT_TYPES      = ["cumpleaños", "boda", "comunion", "bautizo", "empresa", "otro"];

export const SHIPPING = {
  freeFrom: 60,   // envío gratis a partir de este subtotal
  cost: 6,        // coste de entrega en Madrid capital
};

/** Días mínimos entre el encargo y la entrega. */
export const LEAD_DAYS = { standard: 2, custom: 5 };

/* ─────────────────────────────────────────────────────────────
   CONFIGURADOR DE TARTA PERSONALIZADA
   Cada opción: id estable · etiqueta · suplemento en €
───────────────────────────────────────────────────────────── */
export const CUSTOM_CAKE = {
  productSlug: "tarta-personalizada",
  sizes: [
    { id: "s8",  label: "8 raciones · 18 cm",  price: 48 },
    { id: "s12", label: "12 raciones · 20 cm", price: 64 },
    { id: "s16", label: "16 raciones · 24 cm", price: 82 },
    { id: "s25", label: "25 raciones · 2 pisos", price: 135 },
    { id: "s40", label: "40 raciones · 3 pisos", price: 210 },
  ],
  flavours: [
    { id: "vainilla",   label: "Vainilla de Madagascar", price: 0 },
    { id: "chocolate",  label: "Chocolate al 70 %",      price: 0 },
    { id: "limon",      label: "Limón y amapola",        price: 0 },
    { id: "zanahoria",  label: "Zanahoria y nuez",       price: 4 },
    { id: "redvelvet",  label: "Red velvet",             price: 4 },
  ],
  fillings: [
    { id: "nata-fresa",     label: "Nata y fresa",           price: 0 },
    { id: "queso",          label: "Crema de queso",         price: 0 },
    { id: "ganache",        label: "Ganache de chocolate",   price: 5 },
    { id: "frambuesa",      label: "Compota de frambuesa",   price: 5 },
    { id: "dulce-de-leche", label: "Dulce de leche",         price: 5 },
    { id: "lemon-curd",     label: "Crema de limón",         price: 5 },
  ],
  coverings: [
    { id: "buttercream",  label: "Buttercream liso",                price: 0 },
    { id: "semi-naked",   label: "Semidesnuda, con el bizcocho a la vista", price: 0 },
    { id: "ganache",      label: "Ganache con goteo",               price: 8 },
    { id: "fondant",      label: "Fondant",                         price: 18 },
  ],
  extras: [
    { id: "flores",  label: "Flores naturales comestibles", price: 12 },
    { id: "topper",  label: "Topper con nombre",            price: 8 },
    { id: "foto",    label: "Foto impresa en papel de azúcar", price: 10 },
    { id: "frutos",  label: "Frutos rojos frescos",         price: 9 },
  ],
  messageMax: 40,
};

const byId = (list, id) => list.find(o => o.id === id);

/**
 * Calcula el precio de una tarta personalizada.
 * @returns {{ price:number, label:string, summary:string } | { errors: object }}
 */
export function priceCustomCake(config = {}) {
  const errors = {};
  const size     = byId(CUSTOM_CAKE.sizes, config.size);
  const flavour  = byId(CUSTOM_CAKE.flavours, config.flavour);
  const filling  = byId(CUSTOM_CAKE.fillings, config.filling);
  const covering = byId(CUSTOM_CAKE.coverings, config.covering);
  if (!size)     errors.size = "Elige un tamaño";
  if (!flavour)  errors.flavour = "Elige un bizcocho";
  if (!filling)  errors.filling = "Elige un relleno";
  if (!covering) errors.covering = "Elige una cobertura";

  const extraIds = Array.isArray(config.extras) ? [...new Set(config.extras)] : [];
  const extras = extraIds.map(id => byId(CUSTOM_CAKE.extras, id));
  if (extras.some(e => !e)) errors.extras = "Hay un extra que no existe";

  const message = String(config.message ?? "").replace(/[\u0000-\u001F\u007F]/g, "").trim();
  if (message.length > CUSTOM_CAKE.messageMax) errors.message = `La dedicatoria admite ${CUSTOM_CAKE.messageMax} caracteres`;

  if (Object.keys(errors).length) return { errors };

  const price = size.price + flavour.price + filling.price + covering.price
    + extras.reduce((s, e) => s + e.price, 0);

  const summary = [
    `Bizcocho: ${flavour.label}`,
    `Relleno: ${filling.label}`,
    `Cobertura: ${covering.label}`,
    extras.length ? `Extras: ${extras.map(e => e.label).join(", ")}` : null,
    message ? `Dedicatoria: «${message}»` : null,
  ].filter(Boolean).join(" · ");

  return {
    price,
    label: size.label,
    summary,
    config: { size: size.id, flavour: flavour.id, filling: filling.id, covering: covering.id, extras: extraIds, message },
  };
}
