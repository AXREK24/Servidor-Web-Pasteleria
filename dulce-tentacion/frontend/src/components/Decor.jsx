/**
 * Piezas decorativas de marca: cinta de texto en movimiento y sello circular.
 * Ambas se detienen con prefers-reduced-motion y no aportan información
 * que no esté ya en la página (aria-hidden).
 */

const WORDS = ["Tartas de cumpleaños", "Tartas de boda", "Cupcakes", "Macarons", "Galletas decoradas", "Mesas dulces", "Hecho a mano en Madrid"];

export function Marquee({ words = WORDS }) {
  const row = (
    <span className="marquee__row">
      {words.map(w => <span key={w}>{w}<span className="marquee__dot">✦</span></span>)}
    </span>
  );
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">{row}{row}</div>
    </div>
  );
}

/** Sello redondo con texto en círculo, como una pegatina de caja de pastelería. */
export function Stamp({ text = "Hecho a mano · Madrid · Por encargo · ", className = "" }) {
  return (
    <svg className={`stamp ${className}`} viewBox="0 0 160 160" aria-hidden="true" focusable="false">
      <defs>
        <path id="stamp-circle" d="M80,80 m-58,0 a58,58 0 1,1 116,0 a58,58 0 1,1 -116,0" />
      </defs>
      <circle cx="80" cy="80" r="78" fill="#c88a2e" />
      <g className="stamp__ring">
        <text fontSize="13" fontWeight="700" fill="#2e1f18" style={{ fontFamily: "var(--sans)", textTransform: "uppercase" }}>
          {/* textLength reparte el texto justo en la circunferencia (2π·58 ≈ 364) */}
          <textPath href="#stamp-circle" textLength="362" lengthAdjust="spacing">{text}</textPath>
        </text>
      </g>
      {/* Tarta en el centro */}
      <g fill="none" stroke="#2e1f18" strokeWidth="2.6" strokeLinejoin="round">
        <rect x="58" y="84" width="44" height="18" rx="3" />
        <rect x="65" y="70" width="30" height="14" rx="3" />
        <path d="M80 70v-8" />
      </g>
      <circle cx="80" cy="58" r="4" fill="#a33a2b" />
    </svg>
  );
}
