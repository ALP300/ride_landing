import { services } from '../data.js';
import { useT } from '../i18n.jsx';
import { Icon } from './Icons.jsx';
import { Reveal, SectionHead } from './ui.jsx';

const meta = {
  economy: { seats: '4 pasajeros', bags: 'Equipaje ligero' },
  comfort: { seats: '4 pasajeros', bags: 'Más espacio' },
  xl: { seats: 'Más pasajeros', bags: 'Maleta grande' },
};

export default function Services() {
  const t = useT();
  return (
    <section className="section section--gray" id="servicios">
      <div className="container">
        <SectionHead
          kicker="Viajes"
          title="Elige el viaje que necesitas"
          text="Tres categorías de vehículo para que pagues solo por lo que necesitas."
        />
        <div className="cards3">
          {services.map((s, i) => (
            <Reveal key={s.id} delay={i * 80} className="vcard">
              <div className="vcard-img">
                <span className="vcard-tag">{s.title.replace('Ride ', '')}</span>
                <img src={s.img} alt={s.title} loading="lazy" />
              </div>
              <div className="vcard-body">
                <h3>{s.title}</h3>
                <p>{t(s.text)}</p>
                <div className="specs">
                  <span>
                    <Icon name="user" size={16} /> {t(meta[s.id]?.seats)}
                  </span>
                  <span>
                    <Icon name="bag" size={16} /> {t(meta[s.id]?.bags)}
                  </span>
                </div>
                <ul>
                  {s.points.map((p) => (
                    <li key={p}>
                      <Icon name="check" size={18} strokeWidth={2.5} />
                      {t(p)}
                    </li>
                  ))}
                </ul>
                <a className="link" href="#descargar">
                  {t('Pedir en la app')} <Icon name="arrow" size={16} />
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
