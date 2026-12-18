import { useEffect, useRef, useState } from 'react';
import { useMedia } from '../hooks.js';
import { useT } from '../i18n.jsx';
import { Icon } from './Icons.jsx';
import PhoneMockup from './PhoneMockup.jsx';

const blocks = [
  {
    img: '/img/photos/passenger.jpg',
    title: 'Elige a dónde vas',
    text: 'Escribe una dirección o márcala en el mapa. Ride detecta tu ubicación para que tu conductor sepa exactamente dónde recogerte.',
    bullets: ['Guarda tu casa y tu trabajo', 'Elige el punto exacto en el mapa'],
  },
  {
    img: '/img/photos/car-economy.jpg',
    title: 'Escoge tu viaje',
    text: 'Compara Economy, Comfort y XL. Ves el precio y el tiempo de llegada antes de confirmar, sin sorpresas.',
    bullets: ['Precio claro antes de pedir', 'Paga como prefieras'],
  },
  {
    img: '/img/photos/safety.jpg',
    title: 'Sigue tu viaje en vivo',
    text: 'Mira a tu conductor acercarse en el mapa. Chatea o llámalo desde la app sin compartir tu número.',
    bullets: ['Chat y llamadas privadas', 'Botón SOS y viaje compartido'],
  },
  {
    img: '/img/photos/couple.jpg',
    title: 'Llega y califica',
    text: 'Al terminar, califica tu experiencia. Tus opiniones ayudan a mantener la calidad del servicio.',
    bullets: ['Califica a tu conductor', 'Todos tus viajes en tu historial'],
  },
];

export default function Showcase() {
  const t = useT();
  const desktop = useMedia('(min-width: 981px)');
  const [active, setActive] = useState(0);
  const refs = useRef([]);

  useEffect(() => {
    if (!desktop || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(Number(e.target.dataset.i))),
      { rootMargin: '-40% 0px -40% 0px' },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, [desktop]);

  return (
    <section className="showcase" id="como-funciona">
      <div className="showcase-photo" aria-hidden="true" />
      <div className="container showcase-inner">
        <div className="head head--center head--light">
          <span className="kicker kicker--light">{t('Cómo funciona')}</span>
          <h2>{t('Tu viaje, en cuatro pasos')}</h2>
          <p>{t('Abre la app, elige tu viaje y síguelo hasta tu destino.')}</p>
        </div>

        <div className="sc-grid">
          <div className="sc-blocks">
            {blocks.map((b, i) => (
              <div
                key={b.title}
                data-i={i}
                ref={(el) => (refs.current[i] = el)}
                className={`sc-block ${active === i ? 'sc-block--on' : ''}`}
              >
                <div className="sc-img">
                  <img src={b.img} alt="" loading="lazy" />
                  <span className="sc-num">0{i + 1}</span>
                </div>
                <h3>{t(b.title)}</h3>
                <p>{t(b.text)}</p>
                <ul>
                  {b.bullets.map((tx) => (
                    <li key={tx}>
                      <Icon name="check" size={18} strokeWidth={2.5} />
                      {t(tx)}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="sc-phone">
            <div className="sc-phone-inner">
              {desktop ? <PhoneMockup screen={active} /> : <PhoneMockup auto interval={4000} />}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
