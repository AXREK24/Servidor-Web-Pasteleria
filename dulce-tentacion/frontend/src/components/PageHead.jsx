/**
 * Cabecera de página interior: banda rosa con borde festoneado,
 * como el hero de la portada pero más baja.
 */
import { useReveal } from "../lib/hooks";

export default function PageHead({ eyebrow, title, lead, id, children }) {
  const ref = useReveal();
  return (
    <header className="page-head section--rose scallop">
      <div className="wrap page-head__inner">
        <div ref={ref}>
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h1 id={id}>{title}</h1>
          {lead && <p className="lead">{lead}</p>}
        </div>
        {children}
      </div>
    </header>
  );
}
