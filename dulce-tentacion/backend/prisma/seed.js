/**
 * Seed — carta inicial de Dulce Tentación
 * ─────────────────────────────────────────────────────────────
 * Ejecutar:  npm run db:seed   (idempotente: upsert por slug)
 *
 * - Los productos con `photo` salen en la web.
 * - Los que aún no tienen foto propia se guardan ocultos (isActive: false):
 *   en cuanto haya foto, se activan desde el panel /admin.
 * - ⚠️ Ingredientes, alérgenos y precios de los productos nuevos son de
 *   partida: Dinamar debe revisarlos antes de publicar.
 * - No se crean opiniones: solo se publican las reales desde el panel.
 */

import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const sizes = (...pairs) => pairs.map(([label, price], i) => ({ label, price, sortOrder: i + 1 }));

const PRODUCTS = [
  /* ── Visibles (con fotografía) ─────────────────────────── */
  {
    slug: "tarta-floral-acuarela", category: "CUMPLEANOS", sortOrder: 1,
    name: "Tarta floral",
    description: "Bizcocho de vainilla con mermelada de frambuesa y nata montada, cubierto de buttercream liso y flores frescas de temporada. Le ponemos tu nombre o una dedicatoria corta sin coste.",
    ingredients: "Harina de trigo, huevo, mantequilla, azúcar, vainilla, frambuesa, nata, flores comestibles de temporada",
    allergens: "gluten,huevo,leche",
    photo: "tarta-flores-silvestres", isFeatured: true, badge: "La más pedida",
    sizes: sizes(["8 raciones", 75], ["12 raciones", 110], ["16 raciones", 145]),
  },
  {
    slug: "tarta-fresas-nata", category: "CUMPLEANOS", sortOrder: 2,
    name: "Tarta de fresas y nata",
    description: "Tres capas de bizcocho genovés empapado en almíbar suave, nata montada al momento y fresas de Aranjuez cuando es temporada. Ligera, fresca y para todas las edades.",
    ingredients: "Harina de trigo, huevo, azúcar, nata, fresas, mantequilla",
    allergens: "gluten,huevo,leche",
    photo: "tarta-fresas-nata", isFeatured: true,
    sizes: sizes(["8 raciones", 42], ["12 raciones", 58], ["16 raciones", 76]),
  },
  {
    slug: "tarta-capas-cacao", category: "CUMPLEANOS", sortOrder: 3,
    name: "Tarta de capas de cacao",
    description: "Base de brownie, capas de crema de mascarpone y bizcocho de cacao, terminada con cacao puro espolvoreado. Para quien pide «la de chocolate» sin dudar.",
    ingredients: "Harina de trigo, huevo, chocolate 70 %, cacao, mascarpone, nata, azúcar, mantequilla",
    allergens: "gluten,huevo,leche,soja",
    photo: "porcion-tarta-cacao",
    sizes: sizes(["8 raciones", 46], ["12 raciones", 64], ["16 raciones", 84]),
  },
  {
    slug: "tarta-queso-frutos-rojos", category: "CUMPLEANOS", sortOrder: 4,
    name: "Tarta de queso al horno",
    description: "Cremosa por dentro y tostada por fuera, sobre base de galleta. Se sirve con frambuesas, arándanos y fresas frescas.",
    ingredients: "Queso crema, nata, huevo, azúcar, galleta (harina de trigo, mantequilla), frutos rojos",
    allergens: "gluten,huevo,leche",
    photo: "tarta-queso-frutos-rojos",
    sizes: sizes(["8 raciones", 38], ["12 raciones", 52]),
  },
  {
    slug: "tarta-nupcial-3-pisos", category: "BODAS", sortOrder: 5,
    name: "Tarta de boda",
    description: "De dos a tres pisos, con flores naturales o de azúcar y los sabores que elijáis en la prueba. Incluye una reunión de diseño y la entrega y montaje en el lugar del banquete.",
    ingredients: "Según los sabores elegidos en la prueba de diseño",
    allergens: "gluten,huevo,leche",
    photo: "tartas-boda", isFeatured: true, badge: "Con prueba de sabores",
    sizes: sizes(["25 raciones", 220], ["40 raciones", 320], ["60 raciones", 450]),
  },
  {
    slug: "mesa-dulces", category: "EMPRESAS", sortOrder: 6,
    name: "Mesa dulce",
    description: "Una mesa completa para el evento: tarta central, cupcakes, galletas decoradas, macarons y trufas, con montaje incluido. Nos adaptamos a los colores de la celebración.",
    ingredients: "Variado según la selección",
    allergens: "gluten,huevo,leche,frutos_secos,soja",
    photo: "macarons-colores", badge: "Montaje incluido",
    sizes: sizes(["30 invitados", 250], ["50 invitados", 380], ["80 invitados", 520]),
  },
  {
    slug: "cupcakes-frambuesa", category: "DULCES", sortOrder: 7,
    name: "Cupcakes de frambuesa",
    description: "Bizcocho de vainilla y crema de mantequilla batida con frambuesa natural, sin colorantes. Llegan en caja lista para regalar.",
    ingredients: "Harina de trigo, huevo, mantequilla, azúcar, frambuesa, leche, vainilla",
    allergens: "gluten,huevo,leche",
    photo: "cupcakes-frambuesa",
    sizes: sizes(["Caja de 6", 21], ["Caja de 12", 39]),
  },
  {
    slug: "macarons-caramelo", category: "DULCES", sortOrder: 8,
    name: "Macarons de caramelo salado",
    description: "Conchas de almendra hechas a mano y un relleno de caramelo con flor de sal. Crujientes por fuera, tiernos por dentro.",
    ingredients: "Almendra molida, azúcar, clara de huevo, nata, mantequilla, flor de sal",
    allergens: "frutos_secos,huevo,leche",
    photo: "macarons-caramelo",
    sizes: sizes(["Caja de 12", 18], ["Caja de 24", 34]),
  },
  {
    slug: "galletas-decoradas", category: "DULCES", sortOrder: 9,
    name: "Galletas decoradas",
    description: "Galletas de mantequilla y especias decoradas a mano con glasa. Hacemos las formas y colores de tu celebración, con nombres incluidos.",
    ingredients: "Harina de trigo, mantequilla, azúcar, huevo, miel, jengibre, canela, azúcar glas",
    allergens: "gluten,huevo,leche",
    photo: "galletas-jengibre",
    sizes: sizes(["Docena", 24], ["Dos docenas", 44]),
  },
  {
    slug: "rollos-canela", category: "DULCES", sortOrder: 10,
    name: "Rollos de canela",
    description: "Masa de brioche fermentada despacio, canela de Ceilán y glaseado de queso crema. Para desayunos de domingo y oficinas con hambre.",
    ingredients: "Harina de trigo, leche, mantequilla, huevo, azúcar moreno, canela, queso crema, levadura",
    allergens: "gluten,huevo,leche",
    photo: "rollos-canela",
    sizes: sizes(["Bandeja de 6", 18], ["Bandeja de 12", 33]),
  },
  {
    slug: "trufas-chocolate", category: "DULCES", sortOrder: 11,
    name: "Trufas de chocolate",
    description: "Ganache de chocolate negro, con leche y blanco, terminadas a mano. Una caja pequeña que siempre queda bien.",
    ingredients: "Chocolate negro, con leche y blanco, nata, mantequilla, cacao",
    allergens: "leche,soja",
    photo: "trufas-chocolate",
    sizes: sizes(["Caja de 9", 15], ["Caja de 16", 25]),
  },

  /* ── Ocultos hasta tener foto propia (se activan desde /admin) ── */
  { slug: "tarta-red-velvet", category: "CUMPLEANOS", name: "Red velvet", sortOrder: 20, isActive: false,
    description: "Bizcocho rojo terciopelo con frosting de queso crema, frutos rojos y topper personalizado.",
    allergens: "gluten,huevo,leche", sizes: sizes(["8 raciones", 68], ["12 raciones", 98], ["16 raciones", 130]) },
  { slug: "naked-cake-flores", category: "BODAS", name: "Naked cake con flores", sortOrder: 21, isActive: false,
    description: "Capas de bizcocho a la vista, frosting mínimo y flores naturales de temporada. Para bodas al aire libre.",
    allergens: "gluten,huevo,leche", sizes: sizes(["20 raciones", 185], ["35 raciones", 265], ["50 raciones", 370]) },
  { slug: "tarta-comunion-elegante", category: "COMUNIONES", name: "Tarta de comunión", sortOrder: 22, isActive: false,
    description: "Blanco y dorado con detalles delicados: cruz, lazo o flores según el estilo. Nombre incluido en azúcar.",
    allergens: "gluten,huevo,leche", sizes: sizes(["12 raciones", 85], ["20 raciones", 130], ["30 raciones", 185]) },
  { slug: "drip-cake-chocolate", category: "CUMPLEANOS", name: "Drip cake de chocolate", sortOrder: 23, isActive: false,
    description: "Ganache de chocolate negro cayendo sobre tarta de vainilla, coronada con macarons, fresas y flores comestibles.",
    allergens: "gluten,huevo,leche,frutos_secos", sizes: sizes(["8 raciones", 72], ["12 raciones", 105], ["16 raciones", 138]) },
  { slug: "tarta-bautizo-baby", category: "BAUTIZOS", name: "Tarta de bautizo", sortOrder: 24, isActive: false,
    description: "Osito, conejito o cigüeña en fondant con nombre y fecha en azúcar.",
    allergens: "gluten,huevo,leche", sizes: sizes(["10 raciones", 78], ["15 raciones", 110], ["20 raciones", 140]) },
  { slug: "tarta-pinata", category: "TEMATICAS", name: "Tarta piñata", sortOrder: 25, isActive: false,
    description: "Al cortarla caen chuches de colores. Exterior personalizable con cualquier diseño.",
    allergens: "gluten,huevo,leche", sizes: sizes(["10 raciones", 82], ["15 raciones", 120]) },
  { slug: "tarta-corporativa", category: "EMPRESAS", name: "Tarta corporativa", sortOrder: 26, isActive: false,
    description: "Logo de empresa impreso en papel de azúcar o modelado en fondant, para presentaciones y aniversarios.",
    allergens: "gluten,huevo,leche", sizes: sizes(["15 raciones", 90], ["25 raciones", 145], ["40 raciones", 205]) },
  { slug: "tarta-geoda", category: "TEMATICAS", name: "Geoda y mármol", sortOrder: 27, isActive: false,
    description: "Cristales de geoda en azúcar sobre efecto mármol pintado a mano. Cada tarta es distinta.",
    allergens: "gluten,huevo,leche", sizes: sizes(["8 raciones", 95], ["12 raciones", 138], ["16 raciones", 178]) },
  { slug: "tarta-foto", category: "CUMPLEANOS", name: "Tarta con foto", sortOrder: 28, isActive: false,
    description: "Tu foto favorita impresa en papel de azúcar comestible, sobre la tarta que elijas.",
    allergens: "gluten,huevo,leche", sizes: sizes(["8 raciones", 65], ["12 raciones", 95]) },

  /* ── Interno: soporte de las tartas del configurador ── */
  { slug: "tarta-personalizada", category: "TEMATICAS", name: "Tarta personalizada", sortOrder: 99, isActive: false,
    description: "Producto interno del configurador. El precio se calcula en config/catalog.js.",
    sizes: sizes(["Configurada", 1]) },
];

async function main() {
  console.log("Sembrando la carta…\n");
  for (const p of PRODUCTS) {
    const { sizes: productSizes, ...data } = p;
    const productData = {
      isActive: true, isFeatured: false, badge: null, photo: null, ingredients: null, allergens: null,
      ...data,
      basePrice: Math.min(...productSizes.map(s => s.price)),
    };
    const product = await prisma.product.upsert({
      where: { slug: p.slug },
      update: productData,
      create: productData,
    });
    await prisma.productSize.deleteMany({ where: { productId: product.id } });
    await prisma.productSize.createMany({ data: productSizes.map(s => ({ ...s, productId: product.id })) });
    console.log(`  ${product.isActive ? "✓" : "·"} ${p.name}`);
  }
  console.log(`\nListo: ${PRODUCTS.filter(p => p.isActive !== false).length} visibles, ${PRODUCTS.filter(p => p.isActive === false).length} ocultos.\n`);
}

main()
  .catch(e => { console.error("El seed falló:", e); process.exit(1); })
  .finally(() => prisma.$disconnect());
