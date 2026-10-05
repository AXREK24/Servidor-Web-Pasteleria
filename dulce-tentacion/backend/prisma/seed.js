/**
 * Seed inicial — Dulce Tentación
 * ─────────────────────────────────────────────────────────────
 * Carga los 12 productos del catálogo en la base de datos.
 *
 * Ejecutar:
 *   npm run db:seed
 *
 * NOTA: idempotente (usa upsert por slug).
 */

import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const PRODUCTS = [
  {
    slug: "tarta-floral-acuarela",
    category: "CUMPLEANOS",
    name: "Tarta Floral Acuarela",
    description: "Diseño pintado a mano, flores en acuarela sobre frosting sedoso. Base de bizcocho de vainilla con relleno de mermelada de frambuesa y nata montada.",
    basePrice: 75, isFeatured: true, badge: "La más pedida",
    bgColor: "#D8C9B8", accentColor: "#B08D5C", rating: 5.0, reviewCount: 38,
    hashtags: "#tartaspersonalizadas #tartasmadrid #tartafloral",
    sizes: [
      { label: "8 personas",  price: 75,  sortOrder: 1 },
      { label: "12 personas", price: 110, sortOrder: 2 },
      { label: "16 personas", price: 145, sortOrder: 3 },
    ],
  },
  {
    slug: "tarta-nupcial-3-pisos",
    category: "BODAS",
    name: "Tarta Nupcial 3 Pisos",
    description: "Elegancia para el día más especial. Tres pisos con flores de azúcar o naturales, sabores a elegir. Incluye consulta de diseño personalizada.",
    basePrice: 220, isFeatured: true, badge: "Encargo especial",
    bgColor: "#C8D4C0", accentColor: "#4A7055", rating: 5.0, reviewCount: 22,
    hashtags: "#tartaboda #weddingcake #bodas2025",
    sizes: [
      { label: "25 personas", price: 220, sortOrder: 1 },
      { label: "40 personas", price: 320, sortOrder: 2 },
      { label: "60 personas", price: 450, sortOrder: 3 },
    ],
  },
  {
    slug: "tarta-red-velvet",
    category: "CUMPLEANOS",
    name: "Red Velvet",
    description: "El clásico irresistible. Bizcocho rojo terciopelo con frosting de queso crema, frutos rojos y topper personalizado.",
    basePrice: 68, rating: 4.9, reviewCount: 54,
    bgColor: "#CFABA8", accentColor: "#8B4040",
    hashtags: "#redvelvet #tartacumpleaños #tartasmadrid",
    sizes: [
      { label: "8 personas",  price: 68,  sortOrder: 1 },
      { label: "12 personas", price: 98,  sortOrder: 2 },
      { label: "16 personas", price: 130, sortOrder: 3 },
    ],
  },
  {
    slug: "naked-cake-flores",
    category: "BODAS",
    name: "Naked Cake con Flores",
    description: "Rusticidad elegante. Capas de bizcocho visibles, frosting mínimo y flores naturales de temporada. Perfecto para bodas al aire libre.",
    basePrice: 185, rating: 5.0, reviewCount: 18,
    bgColor: "#D4C8B4", accentColor: "#7A6A50",
    hashtags: "#nakedcake #bohowedding #tartaboda",
    sizes: [
      { label: "20 personas", price: 185, sortOrder: 1 },
      { label: "35 personas", price: 265, sortOrder: 2 },
      { label: "50 personas", price: 370, sortOrder: 3 },
    ],
  },
  {
    slug: "tarta-comunion-elegante",
    category: "COMUNIONES",
    name: "Comunión Elegante",
    description: "Blanco y dorado con detalles delicados. Cruz, lazo o flores según el estilo. Nombre incluido en azúcar.",
    basePrice: 85, rating: 4.9, reviewCount: 31,
    bgColor: "#D8D4BE", accentColor: "#8A8260",
    hashtags: "#tartacomunion #firstcommunion #madridcakes",
    sizes: [
      { label: "12 personas", price: 85,  sortOrder: 1 },
      { label: "20 personas", price: 130, sortOrder: 2 },
      { label: "30 personas", price: 185, sortOrder: 3 },
    ],
  },
  {
    slug: "drip-cake-chocolate",
    category: "CUMPLEANOS",
    name: "Drip Cake Chocolate",
    description: "Ganache de chocolate negro cayendo en cascada sobre tarta de vainilla. Coronada con macarons, fresas y flores comestibles.",
    basePrice: 72, rating: 4.9, reviewCount: 42,
    bgColor: "#C4A88C", accentColor: "#6B4C30",
    hashtags: "#dripcake #chocolatecake #tartascumpleaños",
    sizes: [
      { label: "8 personas",  price: 72,  sortOrder: 1 },
      { label: "12 personas", price: 105, sortOrder: 2 },
      { label: "16 personas", price: 138, sortOrder: 3 },
    ],
  },
  {
    slug: "tarta-bautizo-baby",
    category: "BAUTIZOS",
    name: "Bautizo Baby",
    description: "Ternura en cada detalle. Osito, conejito o cigüeña en fondant con nombre y fecha en azúcar.",
    basePrice: 78, rating: 5.0, reviewCount: 16,
    bgColor: "#C8D8D0", accentColor: "#4A7060",
    hashtags: "#tartabautizo #babyshower #bautizomadrid",
    sizes: [
      { label: "10 personas", price: 78,  sortOrder: 1 },
      { label: "15 personas", price: 110, sortOrder: 2 },
      { label: "20 personas", price: 140, sortOrder: 3 },
    ],
  },
  {
    slug: "tarta-pinata",
    category: "TEMATICAS",
    name: "Tarta Piñata Sorpresa",
    description: "Al cortarla, caen chuches de colores. El WOW garantizado. Exterior personalizable con cualquier diseño, interior relleno de sorpresa.",
    basePrice: 82, isFeatured: true, badge: "Bestseller",
    bgColor: "#D0C0C8", accentColor: "#7A5068", rating: 5.0, reviewCount: 33,
    hashtags: "#piñatacake #tartapiñata #sorpresa",
    sizes: [
      { label: "10 personas", price: 82,  sortOrder: 1 },
      { label: "15 personas", price: 120, sortOrder: 2 },
    ],
  },
  {
    slug: "tarta-corporativa",
    category: "EMPRESAS",
    name: "Tarta Corporativa",
    description: "Logo de empresa impreso en papel de azúcar o modelado en fondant. Elegante y memorable para presentaciones.",
    basePrice: 90, rating: 4.9, reviewCount: 14,
    bgColor: "#C8C8B8", accentColor: "#6A6A58",
    hashtags: "#tartaempresa #corporativecake #eventoscorporativos",
    sizes: [
      { label: "15 personas", price: 90,  sortOrder: 1 },
      { label: "25 personas", price: 145, sortOrder: 2 },
      { label: "40 personas", price: 205, sortOrder: 3 },
    ],
  },
  {
    slug: "tarta-geoda",
    category: "TEMATICAS",
    name: "Geoda & Mármol",
    description: "Obra de arte comestible. Cristales de geoda en azúcar sobre efecto mármol pintado a mano. Cada tarta es única e irrepetible.",
    basePrice: 95, isFeatured: true, badge: "Edición limitada",
    bgColor: "#C0C4D4", accentColor: "#4A5080", rating: 5.0, reviewCount: 19,
    hashtags: "#geodacake #marblechocolate #handmade",
    sizes: [
      { label: "8 personas",  price: 95,  sortOrder: 1 },
      { label: "12 personas", price: 138, sortOrder: 2 },
      { label: "16 personas", price: 178, sortOrder: 3 },
    ],
  },
  {
    slug: "tarta-foto",
    category: "CUMPLEANOS",
    name: "Tarta con Foto",
    description: "Tu foto favorita impresa en papel de azúcar comestible. Enmarcada en la tarta que elijas.",
    basePrice: 65, rating: 4.8, reviewCount: 47,
    bgColor: "#B8C8D8", accentColor: "#4A6080",
    hashtags: "#tartafoto #photocake #tartacumpleaños",
    sizes: [
      { label: "8 personas",  price: 65, sortOrder: 1 },
      { label: "12 personas", price: 95, sortOrder: 2 },
    ],
  },
  {
    slug: "mesa-dulces",
    category: "EMPRESAS",
    name: "Mesa de Dulces",
    description: "Servicio completo de candy bar para eventos: tartas, cupcakes, galletas, cake pops, macarons. Montaje incluido.",
    basePrice: 250, badge: "Servicio completo", rating: 5.0, reviewCount: 11,
    bgColor: "#D4C8B8", accentColor: "#7A6848",
    hashtags: "#mesadulces #candybar #eventomadrid",
    sizes: [
      { label: "30 invitados", price: 250, sortOrder: 1 },
      { label: "50 invitados", price: 380, sortOrder: 2 },
      { label: "80 invitados", price: 520, sortOrder: 3 },
    ],
  },
];

async function main() {
  console.log("🌱  Seeding database...\n");

  for (const p of PRODUCTS) {
    const { sizes, ...productData } = p;

    const product = await prisma.product.upsert({
      where: { slug: p.slug },
      update: productData,
      create: productData,
    });

    // Reemplazar sizes (delete + create para idempotencia)
    await prisma.productSize.deleteMany({ where: { productId: product.id } });
    await prisma.productSize.createMany({
      data: sizes.map(s => ({ ...s, productId: product.id })),
    });

    console.log(`  ✓ ${p.name}`);
  }

  console.log(`\n✅  Seed completado: ${PRODUCTS.length} productos.\n`);
}

main()
  .catch(e => {
    console.error("❌  Seed falló:", e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
