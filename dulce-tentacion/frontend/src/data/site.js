/**
 * Datos del negocio y textos fijos.
 * ⚠️ El horario y las condiciones de entrega son de partida: confírmalos.
 */

export const SITE = {
  name: "Dulce Tentación",
  defaultTitle: "Dulce Tentación · Tartas por encargo en Madrid",
  description: "Tartas por encargo en Madrid hechas a mano por Dinamar: de cumpleaños, de boda y personalizadas, además de cupcakes, macarons y galletas. Recogida en el obrador o entrega en la Comunidad de Madrid.",
  // Dominio público definitivo (canonical, Open Graph, sitemap)
  url: import.meta.env.VITE_SITE_URL || "https://dulcetentacion.es",
  shareImage: "/share.jpg",
};

export const BUSINESS = {
  owner: "Dinamar",
  phoneDisplay: "624 453 805",
  phoneHref: "tel:+34624453805",
  whatsapp: "https://wa.me/34624453805",
  whatsappOrder: "https://wa.me/34624453805?text=Hola%20Dinamar%2C%20quiero%20encargar%20una%20tarta",
  instagram: "@dulcetentacionbakery_madrid",
  // Para mostrar: un espacio invisible tras «_» deja partir la línea ahí en móvil
  instagramDisplay: "@dulcetentacionbakery_​madrid",
  instagramUrl: "https://www.instagram.com/dulcetentacionbakery_madrid",
  area: "Madrid y Comunidad de Madrid",
  hours: [
    ["Lunes a viernes", "9:00 – 20:00"],
    ["Sábado", "9:00 – 20:00"],
    ["Domingo", "Cerrado"],
  ],
};

export const NAV = [
  { to: "/carta", label: "La carta" },
  { to: "/personaliza", label: "Tarta a medida" },
  { to: "/nosotros", label: "Nosotros" },
  { to: "/preguntas", label: "Preguntas" },
  { to: "/contacto", label: "Contacto" },
];

export const FAQS = [
  {
    q: "¿Con cuánta antelación tengo que encargar?",
    a: "Lo de la carta, desde 3 días antes. Las tartas a medida necesitan al menos 5 días. Para bodas y mesas dulces escríbenos con tres semanas o más; en mayo, junio y diciembre se llena la agenda, así que cuanto antes mejor.",
  },
  {
    q: "¿Cómo hago el encargo?",
    a: "Elige en la carta o diseña tu tarta en el configurador y confirma el encargo con la fecha. Si prefieres hablarlo, escribe por WhatsApp al 624 453 805 o por mensaje en Instagram y te mandamos presupuesto en menos de 24 horas.",
  },
  {
    q: "¿Entregáis a domicilio?",
    a: "Sí. En Madrid capital la entrega cuesta 6 € y es gratis a partir de 60 €. Para el resto de la Comunidad de Madrid te confirmamos el coste al revisar el encargo. Las tartas de boda y las mesas dulces incluyen entrega y montaje. También puedes recogerlo en el obrador.",
  },
  {
    q: "¿Puedo elegir sabor y relleno?",
    a: "Claro. Hay bizcocho de vainilla, chocolate, limón y amapola, zanahoria y red velvet, y rellenos de nata y fresa, crema de queso, ganache, frambuesa, dulce de leche o crema de limón. En el configurador ves el precio de cada combinación al momento.",
  },
  {
    q: "¿Hacéis tartas sin gluten o sin lactosa?",
    a: "Adaptamos recetas para intolerancias. Indícalo en las notas del encargo y te confirmamos qué se puede hacer. Trabajamos en un obrador donde también se usan gluten, huevo, leche y frutos secos, así que no podemos garantizar la ausencia total de trazas.",
  },
  {
    q: "¿Cómo se paga?",
    a: "Por Bizum, transferencia o en efectivo al recoger. Cuando revisamos el encargo te enviamos los datos para pagar la señal; el resto se abona antes de la entrega.",
  },
];
