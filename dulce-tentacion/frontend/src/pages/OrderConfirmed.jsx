import { Link, useSearchParams } from "react-router-dom";
import { Check, MessageCircle } from "lucide-react";
import { useApi, useMeta } from "../lib/hooks";
import { euro, longDate } from "../lib/format";
import { BUSINESS } from "../data/site";
import "./Checkout.css";

const STATUS = {
  PENDING: "Recibido: pendiente de confirmar", CONFIRMED: "Confirmado", IN_PRODUCTION: "En el obrador",
  READY: "Listo para recoger o entregar", DELIVERED: "Entregado", CANCELLED: "Cancelado",
};
const PAY = { BIZUM: "Bizum", TRANSFER: "Transferencia", CASH: "Efectivo", STRIPE: "Tarjeta" };

export default function OrderConfirmed() {
  useMeta({ title: "Encargo recibido", noindex: true });
  const [params] = useSearchParams();
  const number = params.get("pedido") || "";
  const { data: order, error, loading } = useApi(number ? `/orders/${encodeURIComponent(number)}` : null, { enabled: Boolean(number) });

  return (
    <main id="contenido" className="page-top">
      <section className="wrap section" style={{ paddingTop: 0 }}>
        <div className="order-status">
          {loading && <p role="status">Buscando tu encargo…</p>}
          {(error || !number) && !loading && (
            <>
              <h1>No encontramos ese encargo</h1>
              <p className="lead">Revisa el número que te llegó por correo o escríbenos por WhatsApp.</p>
              <a href={BUSINESS.whatsapp} className="btn" target="_blank" rel="noopener noreferrer"><MessageCircle size={18} aria-hidden="true" /> WhatsApp</a>
            </>
          )}
          {order && (
            <>
              <span className="success__icon"><Check size={28} aria-hidden="true" /></span>
              <h1>Encargo <span style={{ whiteSpace: "nowrap" }}>{order.orderNumber}</span> recibido</h1>
              <p className="lead">Te hemos enviado un correo con el resumen. Dinamar te escribe en menos de 24 horas para confirmar los detalles y el pago.</p>
              <dl>
                <div><dt>Estado</dt><dd>{STATUS[order.status] ?? order.status}</dd></div>
                <div><dt>Fecha</dt><dd>{longDate(order.eventDate)}</dd></div>
                <div><dt>Entrega</dt><dd>{order.deliveryMethod === "DELIVERY" ? "A domicilio" : "Recogida en el obrador"}</dd></div>
                <div><dt>Pago</dt><dd>{PAY[order.paymentMethod] ?? order.paymentMethod}</dd></div>
                {order.items.map((i, k) => (
                  <div key={k}><dt>{i.productName} · {i.sizeLabel} × {i.quantity}</dt><dd>{euro(i.subtotal)}</dd></div>
                ))}
                {order.shipping > 0 && <div><dt>Entrega</dt><dd>{euro(order.shipping)}</dd></div>}
                <div><dt><strong>Total</strong></dt><dd><strong>{euro(order.total)}</strong></dd></div>
              </dl>
              <div className="btn-row">
                <Link to="/" className="btn">Volver al inicio</Link>
                <a href={BUSINESS.whatsapp} className="btn btn--ghost" target="_blank" rel="noopener noreferrer">Escribir a Dinamar</a>
              </div>
            </>
          )}
        </div>
      </section>
    </main>
  );
}
