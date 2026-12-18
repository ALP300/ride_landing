import { safety } from '../data.js';
import { useT } from '../i18n.jsx';
import { Icon } from './Icons.jsx';
import { Reveal } from './ui.jsx';

export default function Safety() {
  const t = useT();
  return (
    <section className="section section--gray" id="seguridad">
      <div className="container split2 split2--top">
        <Reveal className="copy">
          <span className="kicker">{t('Seguridad')}</span>
          <h2>{t('Tu seguridad es lo primero')}</h2>
          <p>{t('Ride incluye herramientas para que viajes con tranquilidad, antes, durante y después de cada viaje.')}</p>
          <img
            className="photo photo--sm"
            src="/img/photos/safety.jpg"
            alt={t('Conductor y pasajera viajando con cinturón')}
            loading="lazy"
          />
        </Reveal>
        <div className="grid2">
          {safety.map((f, i) => (
            <Reveal key={f.title} delay={i * 70} className="feat">
              <span className="feat-ico">
                <Icon name={f.icon} size={24} />
              </span>
              <h3>{t(f.title)}</h3>
              <p>{t(f.text)}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
