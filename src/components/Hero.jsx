import { useT } from '../i18n.jsx';
import { Icon } from './Icons.jsx';
import PhoneMockup from './PhoneMockup.jsx';
import StoreButtons from './StoreButtons.jsx';

const benefits = [
  ['wallet', 'Precio claro', 'Mira cuánto pagas antes de pedir tu viaje.'],
  ['route', 'Seguimiento en vivo', 'Sigue a tu conductor en el mapa en todo momento.'],
  ['shield', 'Seguridad integrada', 'Botón SOS y viaje compartido desde la app.'],
  ['bag', 'Viajes y delivery', 'Una sola app para moverte y recibir tus pedidos.'],
];

export default function Hero() {
  const t = useT();
  return (
    <>
      <section className="hero" id="top">
        <div className="hero-photo" aria-hidden="true" />
        <div className="container hero-inner">
          <div className="hero-copy">
            <span className="badge"><i /> {t('Disponible en Estados Unidos')}</span>
            <h1>
              {t('Muévete con Ride.')}
              <span>{t('Viajes y delivery en una sola app.')}</span>
            </h1>
            <p className="lead">
              {t('Pide tu viaje o tu pedido en minutos desde el celular. Conductores verificados, precio claro y seguimiento en tiempo real.')}
            </p>

            <div className="quick">
              <div className="quick-fields">
                <label className="field">
                  <span className="field-dot field-dot--from" />
                  <input type="text" placeholder={t('Punto de recojo')} aria-label={t('Punto de recojo')} />
                </label>
                <label className="field">
                  <span className="field-dot field-dot--to" />
                  <input type="text" placeholder={t('¿A dónde vas?')} aria-label={t('¿A dónde vas?')} />
                </label>
              </div>
              <a className="btn btn--dark quick-btn" href="#descargar">
                {t('Ver precios')}
              </a>
            </div>
            <p className="hint">{t('Descarga la app para pedir tu viaje y ver el precio exacto.')}</p>

            <StoreButtons />
          </div>

          <div className="hero-visual">
            <div className="hero-disc" />
            <PhoneMockup auto interval={4500} />
          </div>
        </div>
      </section>

      <section className="benefits">
        <div className="container benefits-grid">
          {benefits.map(([icon, title, text]) => (
            <div className="benefit" key={title}>
              <span className="benefit-ico">
                <Icon name={icon} size={24} />
              </span>
              <h3>{t(title)}</h3>
              <p>{t(text)}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
