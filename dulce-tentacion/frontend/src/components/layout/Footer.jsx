import { Link } from "react-router-dom";
import { Instagram, MessageCircle, Phone } from "lucide-react";
import { BUSINESS, NAV } from "../../data/site";
import Logo from "./Logo";
import "./Footer.css";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="site-footer__top">
          <div className="site-footer__brand">
            <Logo inverse />
            <p>Pastelería por encargo de {BUSINESS.owner}. Tartas, cajas de dulces y mesas para celebraciones en {BUSINESS.area}.</p>
            <Link to="/personaliza" className="btn">Diseñar mi tarta</Link>
          </div>

          <nav aria-label="Pie de página" className="site-footer__col">
            <h2>La web</h2>
            <ul>
              {NAV.map(i => <li key={i.to}><Link to={i.to} className="link">{i.label}</Link></li>)}
              <li><Link to="/encargo" className="link">Mi encargo</Link></li>
            </ul>
          </nav>

          <div className="site-footer__col">
            <h2>Encargos</h2>
            <ul>
              <li><a href={BUSINESS.whatsapp} className="link" target="_blank" rel="noopener noreferrer" aria-label={`WhatsApp ${BUSINESS.phoneDisplay}`}><MessageCircle size={16} aria-hidden="true" /> WhatsApp</a></li>
              <li><a href={BUSINESS.phoneHref} className="link" aria-label={`Llamar al ${BUSINESS.phoneDisplay}`}><Phone size={16} aria-hidden="true" /> {BUSINESS.phoneDisplay}</a></li>
              <li><a href={BUSINESS.instagramUrl} className="link" target="_blank" rel="noopener noreferrer" aria-label={`Instagram ${BUSINESS.instagram}`}><Instagram size={16} aria-hidden="true" /> Instagram</a></li>
            </ul>
          </div>

          <div className="site-footer__col">
            <h2>Horario de encargos</h2>
            <dl className="hours">
              {BUSINESS.hours.map(([d, h]) => <div key={d}><dt>{d}</dt><dd>{h}</dd></div>)}
            </dl>
          </div>
        </div>

        <div className="site-footer__legal">
          <p>© {year} Dulce Tentación · {BUSINESS.area}</p>
          <ul>
            <li><Link to="/privacidad" className="link">Privacidad</Link></li>
            <li><Link to="/creditos" className="link">Fotografías: Wikimedia Commons</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
