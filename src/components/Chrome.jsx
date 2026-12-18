import { useEffect, useState } from 'react';
import { useScrolled } from '../hooks.js';
import { useLang } from '../i18n.jsx';

export function Logo({ light }) {
  return (
    <a href="#top" className={`logo ${light ? 'logo--light' : ''}`} aria-label="Ride Delivery">
      <img src="/img/icon.png" alt="" width="34" height="34" />
      <span>
        RIDE<small>Delivery</small>
      </span>
    </a>
  );
}

const links = [
  ['#como-funciona', 'Cómo funciona'],
  ['#servicios', 'Viajes'],
  ['#delivery', 'Delivery'],
  ['#seguridad', 'Seguridad'],
  ['#conductores', 'Conduce'],
  ['#faq', 'Ayuda'],
];

export function Nav() {
  const { lang, setLang, t } = useLang();
  const scrolled = useScrolled(8);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive('#' + e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    links.forEach(([h]) => {
      const el = document.querySelector(h);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  const solid = scrolled || open;
  return (
    <header className={`nav ${solid ? 'nav--solid' : ''}`}>
      <div className="container nav-inner">
        <Logo light={!solid} />
        <nav className={`nav-links ${open ? 'nav-links--open' : ''}`}>
          {links.map(([href, label]) => (
            <a key={href} href={href} className={active === href ? 'is-active' : ''} onClick={() => setOpen(false)}>
              {t(label)}
            </a>
          ))}
          <a className="btn btn--sm nav-cta-mobile" href="#descargar" onClick={() => setOpen(false)}>
            {t('Descargar app')}
          </a>
        </nav>
        <button className="lang" onClick={() => setLang(lang === 'en' ? 'es' : 'en')} aria-label="Language">
          <span className={lang === 'en' ? 'on' : ''}>EN</span>
          <span className={lang === 'es' ? 'on' : ''}>ES</span>
        </button>
        <a className="btn btn--sm nav-cta" href="#descargar">
          {t('Descargar app')}
        </a>
        <button className="burger" aria-label={t('Menú')} aria-expanded={open} onClick={() => setOpen(!open)}>
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
