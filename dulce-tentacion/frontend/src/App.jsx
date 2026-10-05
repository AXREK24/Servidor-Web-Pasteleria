/**
 * App.jsx — root component
 * ─────────────────────────────────────────────────────────────
 * Router simple por estado (sin react-router) — adecuado para
 * una SPA pequeña con 6 vistas. Si crece a 10+ páginas, cambiar
 * a react-router-dom.
 */

import { useState } from "react";
import { CartProvider } from "./context/CartContext";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import WhatsAppFloat from "./components/layout/WhatsAppFloat";
import CartDrawer from "./components/cart/CartDrawer";
import HomePage from "./pages/HomePage";
import CatalogPage from "./pages/CatalogPage";
import AboutPage from "./pages/AboutPage";
import FAQPage from "./pages/FAQPage";
import ContactPage from "./pages/ContactPage";
import CheckoutForm from "./components/cart/CheckoutForm";

const PAGES = {
  home:     HomePage,
  catalog:  CatalogPage,
  about:    AboutPage,
  faq:      FAQPage,
  contact:  ContactPage,
  checkout: CheckoutForm,
};

export default function App() {
  const [page, setPage] = useState("home");
  const PageComponent = PAGES[page] || HomePage;

  return (
    <CartProvider>
      <div style={{ minHeight: "100vh" }}>
        <Navbar page={page} setPage={setPage} />
        <CartDrawer setPage={setPage} />
        <WhatsAppFloat />

        <PageComponent setPage={setPage} />

        <Footer setPage={setPage} />
      </div>
    </CartProvider>
  );
}
