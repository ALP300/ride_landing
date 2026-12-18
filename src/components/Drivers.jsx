import { useT } from '../i18n.jsx';
import { Icon } from './Icons.jsx';
import { Reveal } from './ui.jsx';

const perks = [
  'Tú decides cuándo conectarte',
  'Recibe solicitudes de viaje al instante',
  'Navegación integrada paso a paso',
];

const steps = [
  ['Regístrate', 'Crea tu cuenta de conductor desde la app.'],
  ['Verifica tus documentos', 'Sube los documentos tuyos y de tu vehículo para que los revisemos.'],
  ['Empieza a conducir', 'Conéctate y acepta los viajes que quieras.'],
];

export default function Drivers() {
  const t = useT();
  return (
    <section className="drivers" id="conductores">
      <div className="container split2">
        <Reveal className="copy">
          <span className="kicker kicker--light">{t('Conduce con Ride')}</span>
          <h2>{t('Genera ingresos manejando cuando quieras')}</h2>
          <p>{t('Regístrate desde la app, sube tus documentos y empieza a aceptar viajes en cuanto verifiquemos tu cuenta.')}</p>
          <ul className="checks checks--light">
            {perks.map((p) => (
              <li key={p}>
                <Icon name="check" size={18} strokeWidth={2.5} />
                {t(p)}
              </li>
            ))}
          </ul>
          <a className="btn btn--white" href="#descargar">
            {t('Quiero ser conductor')}
          </a>
        </Reveal>

        <Reveal delay={100} className="drv-right">
          <img className="photo photo--drv" src="/img/photos/driver.jpg" alt={t('Conductor sonriendo dentro de su auto')} loading="lazy" />
          <div className="steps">
            {steps.map(([title, sub], i) => (
              <div className="step" key={title}>
                <span className="step-n">{i + 1}</span>
                <div>
                  <b>{t(title)}</b>
                  <small>{t(sub)}</small>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
