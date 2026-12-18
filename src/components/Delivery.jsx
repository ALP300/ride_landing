import { Icon } from './Icons.jsx';
import { Reveal } from './ui.jsx';

const steps = [
  ['Pedido confirmado', 'El comercio recibió tu pedido', true],
  ['Preparando tu pedido', 'Estamos alistando todo', true],
  ['En camino', 'Tu repartidor va hacia tu dirección', true],
  ['Entregado', 'Recibe tu pedido en la puerta', false],
];

export default function Delivery() {
  return (
    <section className="section" id="delivery">
      <div className="container split2">
        <Reveal className="copy">
          <span className="kicker">Ride Delivery</span>
          <h2>Lo que necesitas, hasta tu puerta</h2>
          <p>
            Pide desde la misma app que usas para tus viajes y sigue a tu repartidor en el mapa hasta que llegue
            tu pedido.
          </p>
          <ul className="checks">
            {['Seguimiento en tiempo real', 'Del comercio directo a tu puerta', 'Los mismos métodos de pago que en tus viajes'].map(
              (t) => (
                <li key={t}>
                  <Icon name="check" size={18} strokeWidth={2.5} />
                  {t}
                </li>
              ),
            )}
          </ul>
          <a className="btn" href="#descargar">
            Descargar la app
          </a>
        </Reveal>

        <Reveal delay={100} className="panel">
          <div className="panel-head">
            <span className="panel-ico">
              <Icon name="bag" size={22} />
            </span>
            <div>
              <b>Seguimiento del pedido</b>
              <small>Actualizado en tiempo real</small>
            </div>
          </div>
          <ol className="timeline">
            {steps.map(([t, s, done]) => (
              <li key={t} className={done ? 'tl-done' : ''}>
                <span className="tl-dot">{done && <Icon name="check" size={13} strokeWidth={3} />}</span>
                <div>
                  <b>{t}</b>
                  <small>{s}</small>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
