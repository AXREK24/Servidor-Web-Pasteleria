/**
 * <Field> — etiqueta visible, ayuda y error asociados al control por id.
 * El hijo recibe id, aria-invalid y aria-describedby automáticamente.
 */

import { Children, cloneElement, useId } from "react";

export default function Field({ label, hint, error, children, className = "", optional = false }) {
  const generated = useId();
  const child = Children.only(children);
  const id = child.props.id ?? generated;
  const hintId = hint ? `${id}-hint` : undefined;
  const errId = error ? `${id}-err` : undefined;

  return (
    <div className={`field ${className}`}>
      <label htmlFor={id}>
        {label}{optional && <span className="muted" style={{ fontWeight: 400 }}> (opcional)</span>}
      </label>
      {cloneElement(child, {
        id,
        "aria-invalid": error ? "true" : undefined,
        "aria-describedby": [hintId, errId].filter(Boolean).join(" ") || undefined,
      })}
      {hint && <span id={hintId} className="hint">{hint}</span>}
      {error && <span id={errId} className="error" role="alert">{error}</span>}
    </div>
  );
}
