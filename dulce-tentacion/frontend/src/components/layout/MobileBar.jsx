/**
 * Barra fija en móvil: las dos acciones que más se usan (sustituye al botón flotante de WhatsApp).
 */
import { Link, useLocation } from "react-router-dom";
import { MessageCircle } from "lucide-react";
import { BUSINESS } from "../../data/site";

export default function MobileBar() {
  const { pathname } = useLocation();
  // Páginas con su propia barra de acción (configurador, ficha, encargo) o el panel
  if (["/admin", "/encargo", "/personaliza", "/carta/"].some(p => pathname.startsWith(p))) return null;
  return (
    <div className="mobile-bar">
      <a href={BUSINESS.whatsappOrder} className="btn btn--ghost" target="_blank" rel="noopener noreferrer" aria-label="Escribir por WhatsApp">
        <MessageCircle size={18} aria-hidden="true" /> <span className="mobile-bar__label">WhatsApp</span>
      </a>
      <Link to="/personaliza" className="btn">Diseñar mi tarta</Link>
    </div>
  );
}
