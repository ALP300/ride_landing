import { useT } from '../i18n.jsx';
import { Reveal } from './ui.jsx';

const tiles = [
  { img: '/img/photos/passenger.jpg', tag: 'Pide', text: 'Desde tu celular, en segundos.' },
  { img: '/img/photos/delivery.jpg', tag: 'Recibe', text: 'Tus pedidos, hasta la puerta.' },
  { img: '/img/photos/safety.jpg', tag: 'Viaja', text: 'Con conductores verificados.' },
];

export default function Band() {
  const tr = useT();
  return (
    <section className="section band">
      <div className="container">
        <Reveal className="head head--center">
          <span className="kicker">{tr('Ride en tu día a día')}</span>
          <h2>{tr('Pide, recibe y viaja con una sola app')}</h2>
        </Reveal>
        <div className="tiles">
          {tiles.map((t, i) => (
            <Reveal key={t.tag} delay={i * 90} className="tile">
              <img src={t.img} alt="" loading="lazy" />
              <div className="tile-cap">
                <b>{tr(t.tag)}</b>
                <span>{tr(t.text)}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
