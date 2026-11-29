import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { Minus, Plus, Trash2, X } from "lucide-react";
import { useCart } from "../../context/CartContext";
import { euro } from "../../lib/format";
import Photo from "../Photo";
import "./Cart.css";

export default function CartDrawer() {
  const { lines, open, setOpen, subtotal, setQuantity, remove } = useCart();
  const panelRef = useRef(null);
  const returnFocus = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    returnFocus.current = document.activeElement;
    panelRef.current?.focus();
    const onKey = e => {
      if (e.key === "Escape") setOpen(false);
      // Mantener el foco dentro del panel
      if (e.key === "Tab" && panelRef.current) {
        const f = panelRef.current.querySelectorAll("a, button, input, [tabindex]:not([tabindex='-1'])");
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      returnFocus.current?.focus?.();
    };
  }, [open, setOpen]);

  return (
    <div className={`drawer${open ? " is-open" : ""}`} aria-hidden={!open} inert={open ? undefined : ""}>
      <div className="drawer__scrim" onClick={() => setOpen(false)} />
      <aside
        ref={panelRef}
        className="drawer__panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="drawer-title"
        tabIndex={-1}
      >
        <div className="drawer__head">
          <h2 id="drawer-title">Tu encargo</h2>
          <button type="button" className="icon-btn" onClick={() => setOpen(false)} aria-label="Cerrar encargo">
            <X size={22} strokeWidth={1.6} />
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="drawer__empty">
            <p className="lead">Todavía no has añadido nada.</p>
            <div className="btn-row">
              <Link to="/carta" className="btn" onClick={() => setOpen(false)}>Ver la carta</Link>
              <Link to="/personaliza" className="btn btn--ghost" onClick={() => setOpen(false)}>Diseñar mi tarta</Link>
            </div>
          </div>
        ) : (
          <>
            <ul className="cart-lines">
              {lines.map(l => (
                <li key={l.key} className="cart-line">
                  {l.photo ? <Photo name={l.photo} ratio="1x1" sizes="72px" className="cart-line__img" /> : <div className="cart-line__img cart-line__img--custom" aria-hidden="true">A medida</div>}
                  <div className="cart-line__body">
                    <p className="cart-line__name">{l.name}</p>
                    <p className="small muted">{l.sizeLabel}</p>
                    {l.summary && <p className="cart-line__summary">{l.summary}</p>}
                    {l.note && <p className="cart-line__summary">Nota: {l.note}</p>}
                    <div className="cart-line__row">
                      <div className="qty" role="group" aria-label={`Cantidad de ${l.name}`}>
                        <button type="button" onClick={() => setQuantity(l.key, l.quantity - 1)} disabled={l.quantity <= 1} aria-label="Quitar uno"><Minus size={14} /></button>
                        <span aria-live="polite">{l.quantity}</span>
                        <button type="button" onClick={() => setQuantity(l.key, l.quantity + 1)} aria-label="Añadir uno"><Plus size={14} /></button>
                      </div>
                      <span className="cart-line__price">{euro(l.unitPrice * l.quantity)}</span>
                      <button type="button" className="icon-btn" onClick={() => remove(l.key)} aria-label={`Quitar ${l.name} del encargo`}>
                        <Trash2 size={17} strokeWidth={1.6} />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <div className="drawer__foot">
              <div className="drawer__total"><span>Subtotal</span><strong>{euro(subtotal)}</strong></div>
              <p className="small muted">La entrega se calcula en el siguiente paso. Recoger en el obrador es gratis.</p>
              <Link to="/encargo" className="btn btn--block" onClick={() => setOpen(false)}>Confirmar encargo</Link>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
