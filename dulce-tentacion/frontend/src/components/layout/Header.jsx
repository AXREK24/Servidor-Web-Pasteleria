import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, ShoppingBag, X } from "lucide-react";
import { NAV } from "../../data/site";
import { useCart } from "../../context/CartContext";
import Logo from "./Logo";
import "./Header.css";

export default function Header() {
  const { count, setOpen, lastAdded } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setMenuOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    const onKey = e => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <>
    <header className={`site-header${scrolled || menuOpen ? " is-solid" : ""}`}>
      <p className="announce">
        <span>Entrega gratis en Madrid a partir de 60 €</span>
        <span className="announce__sep" aria-hidden="true">✦</span>
        <span className="announce__more">Encargos con 3 días de antelación</span>
      </p>
      <div className="wrap site-header__bar">
        <Link to="/" className="site-header__brand" aria-label="Dulce Tentación, inicio">
          <Logo />
        </Link>

        <nav className="site-nav" aria-label="Principal">
          <ul>
            {NAV.map(item => (
              <li key={item.to}><NavLink to={item.to} className="site-nav__link">{item.label}</NavLink></li>
            ))}
          </ul>
        </nav>

        <div className="site-header__actions">
          <button
            type="button"
            className="cart-button"
            onClick={() => setOpen(true)}
            aria-label={`Ver encargo, ${count} ${count === 1 ? "producto" : "productos"}`}
          >
            <ShoppingBag size={20} strokeWidth={1.6} aria-hidden="true" />
            {count > 0 && <span key={lastAdded} className="cart-button__count">{count}</span>}
          </button>
          <button
            type="button"
            className="menu-button"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setMenuOpen(o => !o)}
          >
            {menuOpen ? <X size={22} strokeWidth={1.6} /> : <Menu size={22} strokeWidth={1.6} />}
          </button>
        </div>
      </div>
    </header>

    {/* Fuera del <header>: en Safari (iPhone) el desenfoque de la cabecera
        recortaba el menú y la página se pintaba por encima */}
    <div id="mobile-menu" className="mobile-menu" hidden={!menuOpen}>
      <nav aria-label="Menú móvil" className="wrap">
        <ul>
          <li><NavLink to="/" end>Inicio</NavLink></li>
          {NAV.map(item => <li key={item.to}><NavLink to={item.to}>{item.label}</NavLink></li>)}
        </ul>
        <Link to="/personaliza" className="btn btn--block">Diseñar mi tarta</Link>
      </nav>
    </div>
    </>
  );
}
