import { useT } from '../i18n.jsx';
import StoreButtons from './StoreButtons.jsx';
import { Reveal } from './ui.jsx';

export default function Usa() {
  const t = useT();
  return (
    <section className="usa">
      <div className="usa-photo" aria-hidden="true" />
      <div className="container usa-inner">
        <Reveal className="usa-copy">
          <span className="kicker kicker--light">{t('Estados Unidos')}</span>
          <h2>{t('Ride ya está disponible en Estados Unidos')}</h2>
          <p>{t('Descarga la app, crea tu cuenta y pide tu primer viaje o delivery desde tu celular.')}</p>
          <StoreButtons />
        </Reveal>
      </div>
    </section>
  );
}
