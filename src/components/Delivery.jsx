import { useT } from '../i18n.jsx';
import { Icon } from './Icons.jsx';
import { Reveal } from './ui.jsx';

const steps = [
  ['Pedido confirmado', 'El comercio recibió tu pedido', true],
  ['Preparando tu pedido', 'Estamos alistando todo', true],
  ['En camino', 'Tu repartidor va hacia tu dirección', true],
  ['Entregado', 'Recibe tu pedido en la puerta', false],
];

const points = ['Seguimiento en tiempo real', 'Del comercio directo a tu puerta', 'Los mismos métodos de pago que en tus viajes'];

export default function Delivery() {
  const t = useT();
  return (
    <section className="section" id="delivery">
      <div className="container split2">
        <Reveal className="copy">
          <span className="kicker">Ride Delivery</span>
          <h2>{t('Lo que necesitas, hasta tu puerta')}</h2>
          <p>{t('Pide desde la misma app que usas para tus viajes y sigue a tu repartidor en el mapa hasta que llegue tu pedido.')}</p>
          <ul className="checks">
            {points.map((p) => (
              <li key={p}>
                <Icon name="check" size={18} strokeWidth={2.5} />
                {t(p)}
              </li>
            ))}
          </ul>
          <a className="btn" href="#descargar">
            {t('Descargar la app')}
          </a>
        </Reveal>

        <Reveal delay={100} className="photo-wrap">
          <img className="photo-extra" src="/img/photos/handoff.jpg" alt={t('Entrega de un pedido en la puerta')} loading="lazy" />
          <img className="photo" src="/img/photos/delivery.jpg" alt={t('Repartidor en moto con su pedido')} loading="lazy" />
          <div className="panel panel--float">
            <div className="panel-head">
              <span className="panel-ico">
                <Icon name="bag" size={22} />
              </span>
              <div>
                <b>{t('Seguimiento del pedido')}</b>
                <small>{t('Actualizado en tiempo real')}</small>
              </div>
            </div>
            <ol className="timeline">
              {steps.map(([title, sub, done]) => (
                <li key={title} className={done ? 'tl-done' : ''}>
                  <span className="tl-dot">{done && <Icon name="check" size={13} strokeWidth={3} />}</span>
                  <div>
                    <b>{t(title)}</b>
                    <small>{t(sub)}</small>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
