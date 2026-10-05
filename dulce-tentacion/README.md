# 🍰 Dulce Tentación Bakery — Madrid

Tienda online + sistema de gestión de encargos para **Dulce Tentación Bakery by Dinamar** — pastelería artesanal especializada en tartas personalizadas en Madrid.

> **Instagram**: [@dulcetentacionbakery_madrid](https://www.instagram.com/dulcetentacionbakery_madrid)
> **WhatsApp**: +34 624 453 805

---

## 📐 Arquitectura

Proyecto **monorepo** con frontend y backend completamente separados. Cada uno tiene su propio `package.json`, `node_modules` y se despliega de forma independiente.

```
dulce-tentacion/
│
├── frontend/                         ← React + Vite (cliente)
│   ├── src/
│   │   ├── components/
│   │   │   ├── ui/                   ← Button, Badge, AnimatedSection, Illustrations
│   │   │   ├── layout/               ← Navbar, Footer, WhatsAppFloat
│   │   │   ├── home/                 ← HeroSection, FeaturedProducts, AboutPreview, InstagramFeed
│   │   │   ├── catalog/              ← ProductCard, ProductGrid, CategoryFilter, ProductModal
│   │   │   └── cart/                 ← CartDrawer, CartItem, CheckoutForm
│   │   ├── pages/                    ← HomePage, CatalogPage, AboutPage, FAQPage, ContactPage
│   │   ├── context/CartContext.jsx   ← Estado global del carrito (useReducer)
│   │   ├── hooks/                    ← useScrollAnimation
│   │   ├── data/products.js          ← Mock catalog (sustituible por API)
│   │   ├── styles/globals.css        ← Variables CSS + animaciones
│   │   ├── App.jsx                   ← Router por estado
│   │   └── main.jsx                  ← Entrypoint
│   ├── index.html
│   ├── vite.config.js                ← Proxy /api → :4000
│   └── package.json
│
└── backend/                          ← Node + Express + Prisma (API)
    ├── src/
    │   ├── routes/                   ← products, orders, payments, contact, instagram
    │   ├── services/                 ← prisma client, stripe, email (nodemailer)
    │   ├── middleware/auth.js        ← Admin check (placeholder)
    │   ├── utils/orderNumber.js      ← Genera DT-XXXXX
    │   └── index.js                  ← Express app + Stripe webhook
    ├── prisma/
    │   ├── schema.prisma             ← 9 modelos + 4 enums
    │   └── seed.js                   ← Carga 12 productos iniciales
    ├── .env.example
    ├── .gitignore
    └── package.json
```

---

## 🎨 Sistema de diseño

**Paleta** — extraída del logo de Dinamar:

| Variable        | Hex       | Uso                                |
|-----------------|-----------|------------------------------------|
| `--ink`         | `#18281C` | Verde bosque oscuro · tipografía   |
| `--pine`        | `#2B4A30` | Verde medio · CTAs primarios       |
| `--sage`        | `#4A7055` | Verde suave · estados hover        |
| `--cream`       | `#F2E8D9` | Crema · fondo principal            |
| `--parchment`   | `#EAD9C4` | Crema oscuro · secciones alternas  |
| `--linen`       | `#F9F4EC` | Blanco cálido · cards              |
| `--gold`        | `#B08D5C` | Dorado · acentos y eyebrows        |
| `--gold-pale`   | `#E8D4B0` | Dorado pálido · selecciones        |
| `--dust`        | `#9A8E80` | Gris tostado · texto secundario    |

**Tipografía** (Google Fonts):
- **DM Serif Display** — titulares editoriales (regular + italic)
- **Outfit** — body, navegación, formularios

**Estética**: editorial luxury, ilustraciones SVG inline (sin emojis decorativos), texturas de grano con `feTurbulence`, círculos decorativos, layouts asimétricos.

---

## 🚀 Setup local

### 1. Clonar e instalar

```bash
git clone <repo-url> dulce-tentacion
cd dulce-tentacion

# Frontend
cd frontend && npm install && cd ..

# Backend
cd backend && npm install && cd ..
```

### 2. Configurar variables de entorno

```bash
cd backend
cp .env.example .env
# Editar .env con tus credenciales
```

Variables necesarias en `backend/.env`:
```env
DATABASE_URL="postgresql://user:pass@localhost:5432/dulce_tentacion"
STRIPE_SECRET_KEY="sk_test_..."
STRIPE_WEBHOOK_SECRET="whsec_..."
EMAIL_HOST="smtp.gmail.com"
EMAIL_USER="hola@dulcetentacion.es"
EMAIL_PASS="..."
INSTAGRAM_ACCESS_TOKEN="..."
CLIENT_URL="http://localhost:5173"
PORT=4000
```

### 3. Inicializar base de datos

```bash
cd backend
npx prisma migrate dev --name init    # Crea tablas
npx prisma db seed                     # Carga productos iniciales
```

### 4. Levantar el proyecto (2 terminales)

**Terminal 1** — Backend:
```bash
cd backend
npm run dev                            # http://localhost:4000
```

**Terminal 2** — Frontend:
```bash
cd frontend
npm run dev                            # http://localhost:5173
```

El frontend tiene un proxy en `vite.config.js` que reenvía `/api/*` al backend automáticamente.

---

## 🗄️ Modelo de datos

Resumen de los modelos de Prisma (`backend/prisma/schema.prisma`):

| Modelo            | Qué guarda                                                    |
|-------------------|---------------------------------------------------------------|
| `Product`         | Catálogo de tartas. `slug`, `category`, `basePrice`, badges   |
| `ProductSize`     | Tamaños/precios de cada producto (8/12/16 personas, etc.)     |
| `ProductImage`    | Galería de imágenes por producto (URL + alt + orden)          |
| `Customer`        | Clientes (email único). Reutilizado entre pedidos y mensajes  |
| `Order`           | Encargos. `orderNumber DT-XXXXX`, status, totales, dirección  |
| `OrderItem`       | Líneas de cada encargo (producto + tamaño + cantidad)         |
| `ContactMessage`  | Mensajes del formulario de contacto                           |
| `InstagramPost`   | Cache local de posts de Instagram para mostrar en la home     |
| `SiteConfig`      | Pares clave/valor para configuración (envío gratis €, etc.)   |

**Enums**: `Category`, `OrderStatus`, `PaymentMethod`, `PaymentStatus`, `MessageStatus`.

---

## 🔌 API endpoints

| Método | Endpoint                  | Descripción                               |
|--------|---------------------------|-------------------------------------------|
| GET    | `/api/products`           | Listar productos (filtros: category, featured) |
| GET    | `/api/products/:slug`     | Detalle de un producto                    |
| POST   | `/api/orders`             | Crear pedido + Stripe Checkout            |
| GET    | `/api/orders/:orderNumber`| Consultar estado de un pedido             |
| POST   | `/api/contact`            | Formulario de contacto + email a Dinamar  |
| GET    | `/api/instagram`          | Posts cacheados                           |
| POST   | `/api/instagram/sync`     | Sincronizar desde Instagram Graph API     |
| POST   | `/api/payments/webhook`   | Webhook Stripe (checkout.session.completed) |
| GET    | `/health`                 | Health check                              |

---

## 🛒 Flujo de un pedido

1. Usuario añade tartas al carrito (`CartContext`, `useReducer`)
2. Pulsa "Confirmar encargo" en `CartDrawer` → abre `CheckoutForm` (3 pasos)
3. Frontend hace `POST /api/orders` con shape `{ items, customer, deliveryDate, notes }`
4. Backend valida productos contra BD, recalcula precios server-side, crea `Customer` (upsert) y `Order` con status `PENDING`
5. Backend crea sesión de Stripe Checkout y devuelve `checkoutUrl`
6. Usuario paga en Stripe
7. Stripe llama al webhook → `Order.status` pasa a `CONFIRMED`, se envía email de confirmación al cliente y notificación a Dinamar

---

## 📦 Despliegue

**Frontend** (Vercel / Netlify / Cloudflare Pages):
- Build command: `npm run build`
- Output: `dist/`
- Variable: `VITE_API_URL=https://api.dulcetentacion.es`

**Backend** (Railway / Render / Fly.io):
- Start: `npm start`
- Migrar BD: `npm run db:deploy` antes del primer arranque
- Webhook Stripe: configurar URL pública en dashboard de Stripe

**Base de datos**: PostgreSQL (Supabase, Neon o Railway).

---

## ⚠️ Antes de producción — checklist

- [ ] Sustituir mocks de `frontend/src/data/products.js` por llamadas reales a `/api/products`
- [ ] Reemplazar placeholders SVG por fotografías reales de tartas (Instagram → S3/Cloudflare R2)
- [ ] Configurar dominio de email (SPF, DKIM, DMARC) para que los correos no caigan en spam
- [ ] Stripe en modo `live` y webhook con firma secret real
- [ ] Configurar HTTPS y CORS estricto en `backend/src/index.js`
- [ ] Habilitar rate limiting agresivo en `/api/contact` y `/api/orders`
- [ ] RGPD: enlace a política de privacidad en formularios + checkbox de consentimiento
- [ ] Backup automático de PostgreSQL
- [ ] Sentry o similar para tracking de errores en producción

---

© 2025 Dulce Tentación Bakery by Dinamar · Madrid
