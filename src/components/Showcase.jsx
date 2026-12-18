import { useEffect, useRef, useState } from 'react';
import { useMedia } from '../hooks.js';
import { Icon } from './Icons.jsx';
import PhoneMockup from './PhoneMockup.jsx';
import { SectionHead } from './ui.jsx';

const blocks = [
  {
    title: 'Indica a dónde vas',
    text: 'Escribe tu destino o márcalo en el mapa. Ride detecta tu ubicación para que el punto de recojo sea exacto.',
    bullets: ['Direcciones guardadas: casa y trabajo', 'Selección del punto en el mapa'],
  },
  {
    title: 'Elige tu viaje',
    text: 'Compara Economy, Comfort y XL, revisa el tiempo de llegada y el precio antes de confirmar.',
    bullets: ['Precio claro antes de pedir', 'Elige tu método de pago'],
  },
  {
    title: 'Sigue a tu conductor',
    text: 'Mira su ruta en el mapa, escríbele o llámalo desde la app sin compartir tu número, y activa el SOS si lo necesitas.',
    bullets: ['Chat y llamadas privadas', 'Botón de emergencia SOS'],
  },
  {
    title: 'Llega y califica',
    text: 'Al terminar tu viaje, califica la experiencia. Tus opiniones ayudan a mantener la calidad del servicio.',
    bullets: ['Calificación del conductor', 'Historial de todos tus viajes'],
  },
];

export default function Showcase() {
  const desktop = useMedia('(min-width: 981px)');
  const [active, setActive] = useState(0);
  const refs = useRef([]);

  useEffect(() => {
    if (!desktop || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(Number(e.target.dataset.i))),
      { rootMargin: '-45% 0px -45% 0px' },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, [desktop]);

  return (
    <section className="section" id="como-funciona">
      <div className="container">
        <SectionHead
          kicker="Cómo funciona"
          title="Pedir un viaje es simple"
          text="Desde que abres la app hasta que llegas, en cuatro pasos."
        />

        <div className="sc-grid">
          <div className="sc-blocks">
            {blocks.map((b, i) => (
              <div
                key={b.title}
                data-i={i}
                ref={(el) => (refs.current[i] = el)}
                className={`sc-block ${active === i ? 'sc-block--on' : ''}`}
              >
                <span className="sc-num">0{i + 1}</span>
                <h3>{b.title}</h3>
                <p>{b.text}</p>
                <ul>
                  {b.bullets.map((t) => (
                    <li key={t}>
                      <Icon name="check" size={18} strokeWidth={2.5} />
                      {t}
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
