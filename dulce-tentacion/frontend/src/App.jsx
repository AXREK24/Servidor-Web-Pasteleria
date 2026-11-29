/**
 * App — rutas reales con react-router (cada página tiene su URL,
 * el botón Atrás funciona y los buscadores pueden indexarlas).
 * El panel /admin se carga aparte para no pesar en la web pública.
 */

import { lazy, Suspense, useEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import MobileBar from "./components/layout/MobileBar";
import CartDrawer from "./components/cart/CartDrawer";
import Home from "./pages/Home";

// Cada página se descarga solo cuando se visita (la portada va en el paquete inicial)
const Catalog        = lazy(() => import("./pages/Catalog"));
const ProductPage    = lazy(() => import("./pages/ProductPage"));
const CustomCake     = lazy(() => import("./pages/CustomCake"));
const About          = lazy(() => import("./pages/About"));
const Faq            = lazy(() => import("./pages/Faq"));
const Contact        = lazy(() => import("./pages/Contact"));
const Checkout       = lazy(() => import("./pages/Checkout"));
const OrderConfirmed = lazy(() => import("./pages/OrderConfirmed"));
const Credits        = lazy(() => import("./pages/Legal").then(m => ({ default: m.Credits })));
const Privacy        = lazy(() => import("./pages/Legal").then(m => ({ default: m.Privacy })));
const NotFound       = lazy(() => import("./pages/Legal").then(m => ({ default: m.NotFound })));
const Admin          = lazy(() => import("./pages/admin/Admin"));

/** Al cambiar de página: arriba del todo y foco al contenido (lectores de pantalla). */
function RouteEffects() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    const main = document.getElementById("contenido");
    if (main && document.activeElement !== document.body) {
      main.setAttribute("tabindex", "-1");
      main.focus({ preventScroll: true });
    }
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <a href="#contenido" className="skip-link">Saltar al contenido</a>
        <RouteEffects />
        <Header />
        <CartDrawer />
        <Suspense fallback={<main id="contenido" className="page-top wrap"><p role="status">Cargando…</p></main>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/carta" element={<Catalog />} />
            <Route path="/carta/:slug" element={<ProductPage />} />
            <Route path="/personaliza" element={<CustomCake />} />
            <Route path="/nosotros" element={<About />} />
            <Route path="/preguntas" element={<Faq />} />
            <Route path="/contacto" element={<Contact />} />
            <Route path="/encargo" element={<Checkout />} />
            <Route path="/encargo/confirmado" element={<OrderConfirmed />} />
            <Route path="/creditos" element={<Credits />} />
            <Route path="/privacidad" element={<Privacy />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
        <Footer />
        <MobileBar />
      </CartProvider>
    </BrowserRouter>
  );
}
