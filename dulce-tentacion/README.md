# Dulce Tentación — tienda y encargos

Web de **Dulce Tentación**, pastelería por encargo de Dinamar en Madrid: carta con precios por tamaño, configurador de tartas a medida con precio en directo, encargos con recogida o entrega, formulario de presupuestos y panel de administración.

> Instagram: [@dulcetentacionbakery_madrid](https://www.instagram.com/dulcetentacionbakery_madrid) · WhatsApp: 624 453 805

---

## Verla en GitHub Codespaces y compartir el enlace

1. En GitHub, en el repositorio, cambia a la rama `rediseno-profesional`.
2. Pulsa **Code → Codespaces → Create codespace on rediseno-profesional**.
3. Espera a que termine de instalar (la primera vez tarda unos minutos). Se arranca sola y abre la web.
   - Si no arranca: en la terminal, `cd dulce-tentacion && node scripts/dev.mjs`.
   - La clave del panel `/admin` aparece en la terminal durante la instalación (y queda en `dulce-tentacion/backend/.env`).
4. Para compartirla: pestaña **Puertos** → puerto **5173** → clic derecho → **Visibilidad del puerto → Público**. Copia la dirección (`https://…-5173.app.github.dev`) y mándala.
5. El enlace funciona mientras el codespace esté encendido. Al pararlo, deja de funcionar.

## Arrancar en local (Windows 11)

Requisitos: **Node.js 20 o superior** (`node --version`) y Git.

**1. Instalar dependencias** (PowerShell, desde la carpeta `dulce-tentacion`):

```powershell
cd backend; npm install; cd ..
cd frontend; npm install; cd ..
```

**2. Preparar el backend** — crea `backend/.env`, genera la clave del panel, crea la base de datos SQLite y carga la carta:

```powershell
cd backend; npm run setup; cd ..
```

Guarda la clave que imprime: es la contraseña de `/admin` (también queda en `backend/.env` como `ADMIN_API_KEY`).

**3. Arrancar** backend y frontend a la vez:

```powershell
node scripts/dev.mjs
```

Abre <http://localhost:5173>. El frontend reenvía `/api` al backend en `:4000`.
Sin SMTP configurado, los correos se muestran en la consola del backend.

---

## Estructura

```
dulce-tentacion/
├── backend/                     Node + Express + Prisma (SQLite)
│   ├── prisma/
│   │   ├── schema.prisma        Productos, tamaños, clientes, pedidos, consultas, opiniones…
│   │   ├── migrations/
│   │   └── seed.js              Carta inicial (idempotente)
│   ├── scripts/setup.mjs        Crea .env y la clave del panel
│   └── src/
│       ├── config/catalog.js    Categorías, alérgenos, envíos, antelación y precios del configurador
│       ├── lib/                 Validación, escape HTML, errores HTTP, serialización
│       ├── middleware/auth.js   Clave del panel (comparación de tiempo constante)
│       ├── routes/              products, custom-cake, orders, contact, reviews, instagram, admin, payments
│       ├── services/            prisma, email (nodemailer), stripe, instagram
│       └── index.js             Express: helmet, CORS por lista, rate limit, errores
│
└── frontend/                    React 18 + Vite + react-router
    ├── public/img/              Fotos en WebP (480–2000 px)
    ├── scripts/images.mjs       npm run images: descarga y optimiza las fotos
    ├── scripts/seo.mjs          npm run seo: share.jpg, iconos y sitemap.xml
    └── src/
        ├── pages/               Inicio, Carta, Ficha, Configurador, Nosotros, Preguntas, Contacto,
        │                        Encargo, Confirmación, Créditos, Privacidad, 404, admin/
        ├── components/          Cabecera, pie, carrito, tarjeta de producto, <Photo>, <Field>
        ├── context/CartContext  Carrito guardado en el navegador
        ├── lib/                 Cliente de la API, hooks (datos, SEO, aparición), formatos
        ├── data/                site.js (negocio, FAQ) · photos.json (generado)
        └── styles/              Sistema de diseño (tokens, botones, formularios, movimiento)
```

## API

| Método | Ruta | Uso |
|---|---|---|
| GET | `/api/products` · `/api/products/categories` · `/api/products/:slug` | Carta pública |
| GET | `/api/custom-cake/options` · POST `/api/custom-cake/quote` | Configurador |
| POST | `/api/orders` · GET `/api/orders/:numero` | Encargos (precio recalculado en el servidor) |
| POST | `/api/contact` | Presupuestos (con campo trampa anti-spam) |
| GET | `/api/reviews` · `/api/instagram` | Opiniones publicadas y caché de Instagram |
| — | `/api/admin/*` | Panel: encargos, consultas, carta, opiniones, sincronizar Instagram (cabecera `x-admin-key`) |
| POST | `/api/payments/webhook` | Stripe (solo si hay claves) |

## Diseño

Inspirado en cómo se presentan las pastelerías con más tráfico (barra de aviso, cinta de texto, botones redondeados, fotos grandes y bloques de color), con una identidad propia:

- **Paleta:** crema `#f6efe6`, rosa glaseado `#f6dcd3` (bloques de color), cacao `#2e1f18`, frambuesa tostada `#a33a2b` (botones y enlaces) y miel `#c88a2e` (sellos y detalles).
- **Tipografía:** Fraunces en su versión suave para titulares y Figtree para lectura, alojadas en la propia web.
- **Forma:** botones en píldora, fotos redondeadas y en arco, ocasiones en círculo, borde festoneado entre secciones (como el blonda de una tarta) y un sello giratorio «Hecho a mano · Madrid».
- **Espaciado:** escala de 4 px (`--s1` … `--s10`), contenedor de 1200 px.
- **Movimiento:** entrada del hero, aparición suave de los textos al hacer scroll, cinta de texto que se pausa al pasar el ratón, zoom de foto y elevación de tarjetas, microinteracciones en botones y carrito. Todo se detiene con `prefers-reduced-motion`.

## Producción

- **Frontend:** `npm run build` → carpeta `dist/` (Vercel, Netlify, Cloudflare Pages). Variables: `VITE_API_URL` (URL de la API) y `VITE_SITE_URL` (dominio). Configura la redirección de todas las rutas a `index.html`.
- **Backend:** `npm start`, con `npm run db:deploy` antes del primer arranque. SQLite necesita un disco persistente; para PostgreSQL cambia `provider` en `schema.prisma`.
- `CLIENT_URL` en el backend debe incluir el dominio del frontend. Detrás de un proxy, `TRUST_PROXY=1`.
- Tras cambiar el dominio: `SITE_URL=https://tudominio.es npm run seo` y actualiza las URLs de `index.html` y `robots.txt`.

## Pendiente antes de publicar

- [ ] Sustituir las fotos provisionales (Wikimedia Commons) por fotos propias: ver lista en `frontend/scripts/photos.source.json`.
- [ ] Revisar precios, ingredientes y alérgenos de los productos nuevos (`backend/prisma/seed.js`) y del configurador (`backend/src/config/catalog.js`).
- [ ] Confirmar horario, antelación mínima y coste de entrega (`frontend/src/data/site.js` y `catalog.js`).
- [ ] Activar los productos ocultos desde `/admin` cuando tengan foto.
- [ ] Configurar SMTP (dominio con SPF, DKIM y DMARC) para los correos.
- [ ] Revisar la política de privacidad con una asesoría.
- [ ] Añadir opiniones reales desde el panel.
