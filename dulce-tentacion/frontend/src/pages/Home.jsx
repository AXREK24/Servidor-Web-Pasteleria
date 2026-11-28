import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Clock, Instagram, MapPin, MessageCircle, Star } from "lucide-react";
import { useApi, useMeta, useReveal } from "../lib/hooks";
import { BUSINESS } from "../data/site";
import Photo from "../components/Photo";
import ProductCard from "../components/catalog/ProductCard";
import { Marquee, Stamp } from "../components/Decor";
import "./Home.css";

const OCCASIONS = [
  { label: "Cumpleaños", photo: "porcion-tarta-cacao", to: "/carta?categoria=CUMPLEANOS" },
  { label: "Bodas", photo: "tartas-boda", to: "/carta?categoria=BODAS" },
  { label: "Dulces y cajas", photo: "macarons-caramelo", to: "/carta?categoria=DULCES" },
  { label: "Mesas dulces", photo: "macarons-colores", to: "/carta?categoria=EMPRESAS" },
];

// Cada foto sale una sola vez en la portada
const GALLERY = [
  { photo: "cupcakes-frambuesa", to: "/carta/cupcakes-frambuesa", cls: "g-tall" },
  { photo: "rollos-canela", to: "/carta/rollos-canela", cls: "g-wide" },
  { photo: "trufas-chocolate", to: "/carta/trufas-chocolate", cls: "g-wide" },
];

const STEPS = [
  ["Diseñas", "Eliges tamaño, bizcocho, relleno y cobertura, y ves el precio al instante."],
  ["Lo afinamos", "Dinamar te escribe en menos de 24 horas para cerrar colores, decoración y fecha."],
  ["Llega a tiempo", "La recoges en el obrador o te la llevamos en caja rígida, lista para la mesa."],
];

function Reveal({ as: Tag = "div", children, ...rest }) {
  const ref = useReveal();
  return <Tag ref={ref} {...rest}>{children}</Tag>;
}

function Reviews() {
  const { data } = useApi("/reviews");
  const reviews = data?.reviews ?? [];

  if (!reviews.length) {
    // Sin opiniones publicadas todavía: el Instagram es la prueba real del trabajo
    return (
      <section className="section section--dark home-social" aria-labelledby="social-title">
        <div className="wrap home-social__inner">
          <Reveal>
            <p className="eyebrow">Encargos de verdad</p>
            <h2 id="social-title">Cada tarta que sale del obrador acaba en <em>Instagram</em></h2>
            <p className="lead" style={{ marginTop: 16 }}>Fotos de los encargos, los diseños de temporada y las fechas que quedan libres.</p>
          </Reveal>
          <a href={BUSINESS.instagramUrl} target="_blank" rel="noopener noreferrer" className="home-social__handle">
            <Instagram size={34} strokeWidth={1.5} aria-hidden="true" />
            <span>{BUSINESS.instagramDisplay}</span>
            <ArrowUpRight className="home-social__arrow" size={34} strokeWidth={1.5} aria-hidden="true" />
          </a>
        </div>
      </section>
    );
  }

  return (
    <section className="section section--dark" aria-labelledby="reviews-title">
      <div className="wrap">
        <Reveal className="section-head">
          <p className="eyebrow">Opiniones</p>
          <h2 id="reviews-title">Lo que cuentan <em>después de soplar las velas</em></h2>
        </Reveal>
        <ul className="grid grid--3 reviews">
          {reviews.slice(0, 6).map(r => (
            <li key={r.id} className="review">
              <p className="review__stars" aria-label={`${r.rating} de 5`}>
                {Array.from({ length: 5 }, (_, i) => <Star key={i} size={16} fill={i < r.rating ? "currentColor" : "none"} aria-hidden="true" />)}
              </p>
              <blockquote><p>«{r.text}»</p></blockquote>
              <p className="review__who">{r.author}{r.occasion && <span> · {r.occasion}</span>}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default function Home() {
  useMeta({ path: "/" });
  const featured = useApi("/products?featured=true&limit=3");

  return (
    <main id="contenido">
      {/* ── 1. Hero ─────────────────────────────────────────── */}
      <section className="hero section--rose scallop" aria-labelledby="hero-title">
        <div className="wrap hero__grid">
          <div className="hero__text" data-enter>
            <p className="eyebrow">Pastelería por encargo · Madrid</p>
            <h1 id="hero-title">Tartas por encargo, <span className="squiggle">hechas a mano</span> por Dinamar</h1>
            <p className="lead">De cumpleaños, de boda o diseñadas por ti. La recoges en el obrador o te la llevamos a casa.</p>
            <div className="btn-row">
              <Link to="/personaliza" className="btn">Diseñar mi tarta</Link>
              <Link to="/carta" className="btn btn--ghost">Ver la carta</Link>
            </div>
            <ul className="hero__facts">
              <li><strong>Desde 38 €</strong> la tarta de 8 raciones</li>
              <li><strong>3 días</strong> de antelación</li>
            </ul>
          </div>

          <div className="hero__media">
            <Photo name="tarta-flores-silvestres" ratio="4x5" className="photo--arch hero__main" priority sizes="(min-width: 900px) 42vw, 90vw" />
            <Stamp className="hero__stamp" />
          </div>
        </div>
      </section>

      <Marquee />

      {/* ── 2. Por ocasión ──────────────────────────────────── */}
      <section className="section occasions" aria-labelledby="ocasion-title">
        <div className="wrap">
          <Reveal className="section-head section-head--center">
            <p className="eyebrow">Encarga por ocasión</p>
            <h2 id="ocasion-title">¿Qué celebramos <em>esta vez</em>?</h2>
          </Reveal>
          <ul className="occasions__list">
            {OCCASIONS.map(o => (
              <li key={o.label}>
                <Link to={o.to} className="occasion">
                  <Photo name={o.photo} ratio="1x1" className="photo--round" zoom sizes="(min-width: 900px) 220px, 40vw" />
                  <span className="occasion__label">{o.label} <ArrowRight size={16} aria-hidden="true" /></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── 3. La carta ─────────────────────────────────────── */}
      <section className="section section--sand scallop" aria-labelledby="carta-title">
        <div className="wrap">
          <Reveal className="section-head home-head-row">
            <div>
              <p className="eyebrow">La carta</p>
              <h2 id="carta-title">Las que más salen <em>del horno</em></h2>
            </div>
            <Link to="/carta" className="btn btn--ghost">Ver toda la carta <ArrowRight size={16} aria-hidden="true" /></Link>
          </Reveal>
          <div className="grid grid--3">
            {featured.data?.products.map(p => <ProductCard key={p.slug} product={p} />)}
            {featured.loading && Array.from({ length: 3 }, (_, i) => <div key={i} className="skeleton skeleton-card" aria-hidden="true" />)}
          </div>
          {featured.error && <p className="alert" role="alert">{featured.error.message}</p>}
        </div>
      </section>

      {/* ── 4. Tartas a medida ──────────────────────────────── */}
      <section className="section custom-band" aria-labelledby="medida-title">
        <div className="wrap split split--wide-media">
          <Link to="/personaliza" className="media-link custom-band__media" aria-label="Abrir el configurador de tartas">
            <Photo name="manga-pastelera" ratio="4x3" zoom />
            <span className="price-sticker">Precio<br /><strong>al momento</strong></span>
          </Link>
          <div>
            <Reveal>
              <p className="eyebrow">Tarta a medida</p>
              <h2 id="medida-title">Tu sabor, tu tamaño, <em>tu dedicatoria</em></h2>
              <p className="lead" style={{ marginTop: 16 }}>Cinco bizcochos, seis rellenos y cuatro coberturas. Combínalos como quieras: el precio cambia con cada elección.</p>
            </Reveal>
            <ol className="steps">
              {STEPS.map(([t, d], i) => (
                <li key={t}><span className="steps__n">{i + 1}</span><div><h3>{t}</h3><p className="muted">{d}</p></div></li>
              ))}
            </ol>
            <Link to="/personaliza" className="btn">Empezar el diseño</Link>
          </div>
        </div>
      </section>

      {/* ── 5. El obrador ───────────────────────────────────── */}
      <section className="section section--rose obrador" aria-labelledby="obrador-title">
        <div className="wrap split">
          <div>
            <Reveal>
              <p className="eyebrow">El obrador</p>
              <h2 id="obrador-title">Una pastelera, un horno y <em>ninguna tarta repetida</em></h2>
              <p className="lead" style={{ marginTop: 16 }}>Dinamar hornea cada encargo para su fecha, con mantequilla, nata y fruta de temporada. Nada sale de una plantilla: escucha qué celebras y diseña a partir de ahí.</p>
            </Reveal>
            <Link to="/nosotros" className="btn btn--ghost" style={{ marginTop: 28 }}>Conoce a Dinamar</Link>
          </div>
          <Link to="/nosotros" className="media-link obrador__media" aria-label="Conoce a Dinamar">
            <Photo name="obrador-masa" ratio="4x5" className="photo--arch" zoom />
          </Link>
        </div>
      </section>

      {/* ── 6. Galería ──────────────────────────────────────── */}
      <section className="section" aria-labelledby="galeria-title">
        <div className="wrap">
          <Reveal className="section-head section-head--center">
            <p className="eyebrow">Para regalar</p>
            <h2 id="galeria-title">Dulces en caja, <em>listos para llevar</em></h2>
          </Reveal>
          <ul className="gallery">
            {GALLERY.map(g => (
              <li key={g.photo} className={g.cls}>
                <Link to={g.to} className="media-link">
                  <Photo name={g.photo} ratio="1x1" zoom sizes={g.cls === "g-tall" ? "(min-width: 900px) 50vw, 100vw" : "(min-width: 900px) 50vw, 50vw"} />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── 7. Opiniones / Instagram ────────────────────────── */}
      <Reviews />

      {/* ── 8. Contacto ─────────────────────────────────────── */}
      <section className="section" aria-labelledby="contacto-title">
        <div className="wrap contact-card">
          <Reveal>
            <p className="eyebrow">Contacto</p>
            <h2 id="contacto-title">¿Tienes una idea? <em>Cuéntanosla</em></h2>
            <p className="lead" style={{ margin: "16px 0 28px" }}>Por la web, WhatsApp o Instagram. Respuesta en menos de 24 horas, de lunes a sábado.</p>
            <div className="btn-row">
              <a href={BUSINESS.whatsappOrder} className="btn" target="_blank" rel="noopener noreferrer"><MessageCircle size={18} aria-hidden="true" /> Escribir por WhatsApp</a>
              <Link to="/contacto" className="btn btn--ghost">Pedir presupuesto</Link>
            </div>
          </Reveal>
          <ul className="contact-facts">
            <li><MapPin size={22} strokeWidth={1.6} aria-hidden="true" /><div><h3>Zona de entrega</h3><p className="muted">Madrid capital y el resto de la Comunidad de Madrid. Recogida en el obrador con cita.</p></div></li>
            <li><Clock size={22} strokeWidth={1.6} aria-hidden="true" /><div><h3>Horario de encargos</h3><p className="muted">Lunes a sábado, de 9:00 a 20:00.</p></div></li>
            <li><Instagram size={22} strokeWidth={1.6} aria-hidden="true" /><div><h3>Instagram</h3><p><a className="link" href={BUSINESS.instagramUrl} target="_blank" rel="noopener noreferrer">{BUSINESS.instagramDisplay}</a></p></div></li>
          </ul>
        </div>
      </section>
    </main>
  );
}
