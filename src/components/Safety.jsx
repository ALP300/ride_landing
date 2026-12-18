import { safety } from '../data.js';
import { Icon } from './Icons.jsx';
import { Reveal } from './ui.jsx';

export default function Safety() {
  return (
    <section className="section section--gray" id="seguridad">
      <div className="container split2 split2--top">
        <Reveal className="copy">
          <span className="kicker">Seguridad</span>
          <h2>Tu seguridad es lo primero</h2>
          <p>
            Ride incluye herramientas para que viajes con tranquilidad, antes, durante y después de cada viaje.
          </p>
        </Reveal>
        <div className="grid2">
          {safety.map((f, i) => (
            <Reveal key={f.title} delay={i * 70} className="feat">
              <span className="feat-ico">
                <Icon name={f.icon} size={24} />
              </span>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
