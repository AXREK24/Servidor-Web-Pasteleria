import { Link } from "react-router-dom";
import { ArrowRight, Clock, Instagram, MapPin, MessageCircle, Star } from "lucide-react";
import { useApi, useMeta, useReveal } from "../lib/hooks";
import { BUSINESS } from "../data/site";
import Photo from "../components/Photo";
import ProductCard from "../components/catalog/ProductCard";
import "./Home.css";

const GALLERY = [
  { photo: "macarons-caramelo", to: "/carta/macarons-caramelo" },
  { photo: "cupcakes-frambuesa", to: "/carta/cupcakes-frambuesa" },
  { photo: "tarta-queso-frutos-rojos", to: "/carta/tarta-queso-frutos-rojos" },
  { photo: "rollos-canela", to: "/carta/rollos-canela" },
  { photo: "galletas-jengibre", to: "/carta/galletas-decoradas" },
  { photo: "trufas-chocolate", to: "/carta/trufas-chocolate" },
];

const STEPS = [
  ["Diseñas", "Eliges tamaño, bizcocho, relleno y cobertura en el configurador y ves el precio al instante."],
  ["Lo afinamos", "Dinamar te escribe en menos de 24 horas para cerrar colores, decoración y fecha."],
  ["Llega a tiempo", "La recoges en el obrador o te la llevamos en una caja rígida, lista para la mesa."],
];

function Reveal({ as: Tag = "div", children, ...rest }) {
  const ref = useReveal();
  return <Tag ref={ref} {...rest}>{children}</Tag>;
}

function Reviews() {
  const { data } = useApi("/reviews");
  const reviews = data?.reviews ?? [];

  if (!reviews.length) {
    // Sin opiniones publicadas todavía: el Instagram es la prueba real
    return (
      <section className="section section--dark home-social" aria-labelledby="social-title">
        <div className="wrap">
          <Reveal className="section-head">
            <p className="eyebrow">Encargos de verdad</p>
            <h2 id="social-title">Cada tarta que sale del obrador acaba en Instagram</h2>
          </Reveal>
          <a href={BUSINESS.instagramUrl} target="_blank" rel="noopener noreferrer" className="home-social__handle">
            <Instagram size={40} strokeWidth={1.4} aria-hidden="true" />
            <span>{BUSINESS.instagram}</span>
            <ArrowRight className="home-social__arrow" size={36} strokeWidth={1.4} aria-hidden="true" />
          </a>
          <p className="lead">Fotos de los encargos, los diseños de temporada y las fechas que quedan libres.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="section section--dark" aria-labelledby="reviews-title">
      <div className="wrap">
        <Reveal className="section-head">
          <p className="eyebrow">Opiniones</p>
          <h2 id="reviews-title">Lo que cuentan después de la celebración</h2>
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
      <section className="hero" aria-labelledby="hero-title">
        <Photo name="tarta-flores-silvestres" ratio="hero" priority sizes="100vw" className="hero__photo" />
        <div className="wrap hero__text" data-enter>
          <h1 id="hero-title">Tartas por encargo en Madrid, hechas a mano por Dinamar</h1>
          <p className="lead">De cumpleaños, de boda o diseñadas por ti. La recoges en el obrador o te la llevamos a casa.</p>
          <ul className="hero__facts">
            <li><strong>Desde 38 €</strong> la tarta de 8 raciones</li>
            <li><strong>3 días</strong> de antelación mínima</li>
            <li><strong>Gratis</strong> la entrega desde 60 € en Madrid</li>
          </ul>
          <div className="btn-row">
            <Link to="/personaliza" className="btn">Diseñar mi tarta</Link>
            <Link to="/carta" className="btn btn--ghost">Ver la carta</Link>
          </div>
        </div>
      </section>

      {/* ── 2. La carta ─────────────────────────────────────── */}
      <section className="section section--sand" aria-labelledby="carta-title">
        <div className="wrap">
          <Reveal className="section-head home-head-row">
            <div>
              <p className="eyebrow">La carta</p>
              <h2 id="carta-title">Las tartas que más salen del obrador</h2>
            </div>
            <Link to="/carta" className="link">Ver toda la carta <ArrowRight size={16} aria-hidden="true" style={{ display: "inline", verticalAlign: "-3px" }} /></Link>
          </Reveal>
          <div className="grid grid--3">
            {featured.data?.products.map(p => <ProductCard key={p.slug} product={p} />)}
            {featured.loading && Array.from({ length: 3 }, (_, i) => <div key={i} className="skeleton skeleton-card" aria-hidden="true" />)}
          </div>
          {featured.error && <p className="alert" role="alert">{featured.error.message}</p>}
        </div>
      </section>

      {/* ── 3. Tartas a medida ──────────────────────────────── */}
      <section className="section" aria-labelledby="medida-title">
        <div className="wrap split split--wide-media">
          <Link to="/personaliza" className="media-link" aria-label="Abrir el configurador de tartas">
            <Photo name="manga-pastelera" ratio="4x3" zoom />
          </Link>
          <div>
            <Reveal>
              <p className="eyebrow">Tarta a medida</p>
              <h2 id="medida-title">Tu sabor, tu tamaño y tu dedicatoria</h2>
              <p className="lead" style={{ marginTop: 16 }}>Cinco bizcochos, seis rellenos y cuatro coberturas. Combínalos como quieras: el precio se actualiza con cada elección.</p>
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

      {/* ── 4. El obrador ───────────────────────────────────── */}
      <section className="section section--sand" aria-labelledby="obrador-title">
        <div className="wrap split">
          <div>
            <Reveal>
              <p className="eyebrow">El obrador</p>
              <h2 id="obrador-title">Una pastelera, un horno y ninguna tarta repetida</h2>
              <p className="lead" style={{ marginTop: 16 }}>Dinamar hornea cada encargo para su fecha, con mantequilla, nata y fruta de temporada. Nada se congela y nada sale de una plantilla: escucha qué celebras y diseña a partir de ahí.</p>
            </Reveal>
            <Link to="/nosotros" className="link" style={{ display: "inline-block", marginTop: 24 }}>Conoce a Dinamar</Link>
          </div>
          <Link to="/nosotros" className="media-link" aria-label="Conoce a Dinamar">
            <Photo name="obrador-masa" ratio="4x5" zoom />
          </Link>
        </div>
      </section>

      {/* ── 5. Galería ──────────────────────────────────────── */}
      <section className="section" aria-labelledby="galeria-title">
        <div className="wrap">
          <Reveal className="section-head">
            <p className="eyebrow">Galería</p>
            <h2 id="galeria-title">También en caja: dulces para regalar</h2>
          </Reveal>
          <ul className="gallery">
            {GALLERY.map(g => (
              <li key={g.photo}>
                <Link to={g.to} className="media-link">
                  <Photo name={g.photo} ratio="1x1" zoom sizes="(min-width: 900px) 33vw, 50vw" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── 6. Opiniones / Instagram ────────────────────────── */}
      <Reviews />

      {/* ── 7. Contacto ─────────────────────────────────────── */}
      <section className="section" aria-labelledby="contacto-title">
        <div className="wrap split">
          <Reveal>
            <p className="eyebrow">Contacto</p>
            <h2 id="contacto-title">Encargos por web, WhatsApp o Instagram</h2>
            <p className="lead" style={{ margin: "16px 0 32px" }}>Si tienes una idea que no encaja en la carta, cuéntala. Respuesta en menos de 24 horas, de lunes a sábado.</p>
            <div className="btn-row">
              <a href={BUSINESS.whatsappOrder} className="btn" target="_blank" rel="noopener noreferrer"><MessageCircle size={18} aria-hidden="true" /> Escribir por WhatsApp</a>
              <Link to="/contacto" className="btn btn--ghost">Pedir presupuesto</Link>
            </div>
          </Reveal>
          <ul className="contact-facts">
            <li><MapPin size={22} strokeWidth={1.5} aria-hidden="true" /><div><h3>Zona de entrega</h3><p className="muted">Madrid capital y el resto de la Comunidad de Madrid. Recogida en el obrador con cita.</p></div></li>
            <li><Clock size={22} strokeWidth={1.5} aria-hidden="true" /><div><h3>Horario de encargos</h3><p className="muted">Lunes a sábado, de 9:00 a 20:00.</p></div></li>
            <li><Instagram size={22} strokeWidth={1.5} aria-hidden="true" /><div><h3>Instagram</h3><p><a className="link" href={BUSINESS.instagramUrl} target="_blank" rel="noopener noreferrer">{BUSINESS.instagram}</a></p></div></li>
          </ul>
        </div>
      </section>
    </main>
  );
}
