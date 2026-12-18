import { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { APP_STORE_URL, PLAY_URL, faqs } from '../data.js';
import { useT } from '../i18n.jsx';
import { Icon } from './Icons.jsx';
import StoreButtons from './StoreButtons.jsx';
import { Reveal, SectionHead } from './ui.jsx';
import { Logo } from './Chrome.jsx';

export function Download() {
  const t = useT();
  return (
    <section className="section" id="descargar">
      <div className="container">
        <Reveal className="download">
          <div className="download-photo" aria-hidden="true" />
          <div className="download-copy">
            <h2>{t('Descarga Ride')}</h2>
            <p>{t('Disponible gratis en Estados Unidos para Android y iPhone. Elige tu tienda o escanea el código con tu celular.')}</p>
            <StoreButtons />
          </div>
          <div className="qrs">
            <div className="qr">
              <div className="qr-box">
                <QRCodeSVG value={APP_STORE_URL} size={132} fgColor="#0B1F3A" level="M" />
              </div>
              <span>iPhone · App Store</span>
            </div>
            <div className="qr">
              <div className="qr-box">
                <QRCodeSVG value={PLAY_URL} size={132} fgColor="#0B1F3A" level="M" />
              </div>
              <span>Android · Google Play</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Faq() {
  const t = useT();
  const [open, setOpen] = useState(0);
  return (
    <section className="section section--gray" id="faq">
      <div className="container faq">
        <div>
          <SectionHead align="left" kicker="Ayuda" title="Preguntas frecuentes" text="Lo más común sobre Ride." />
          <img className="photo photo--faq" src="/img/photos/faq.jpg" alt={t('Pasajera sonriendo en el asiento trasero')} loading="lazy" />
        </div>
        <div className="faq-list">
          {faqs.map((f, i) => (
            <div key={f.q} className={`qa ${open === i ? 'qa--open' : ''}`}>
              <button aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
                {t(f.q)}
                <Icon name="plus" size={20} />
              </button>
              <div className="qa-body">
                <p>{t(f.a)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const t = useT();
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <Logo light />
          <p>{t('Viajes y delivery desde tu celular. Disponible en Estados Unidos.')}</p>
          <StoreButtons />
        </div>
        <div className="footer-cols">
          <div>
            <h4>Ride</h4>
            <a href="#como-funciona">{t('Cómo funciona')}</a>
            <a href="#servicios">{t('Viajes')}</a>
            <a href="#delivery">Delivery</a>
            <a href="#seguridad">{t('Seguridad')}</a>
          </div>
          <div>
            <h4>{t('Conductores')}</h4>
            <a href="#conductores">{t('Conduce con Ride')}</a>
            <a href="#descargar">{t('Descargar app')}</a>
          </div>
          <div>
            <h4>{t('Ayuda')}</h4>
            <a href="#faq">{t('Preguntas frecuentes')}</a>
          </div>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Ride Delivery. {t('Todos los derechos reservados.')}</span>
        <span className="credit">{t('Fotografías: Unsplash')}</span>
      </div>
    </footer>
  );
}
