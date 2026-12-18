import { useEffect, useId, useState } from 'react';
import { useT } from '../i18n.jsx';
import { Icon } from './Icons.jsx';

export const SCREEN_LABELS = ['Pide', 'Elige', 'Sigue', 'Califica'];

const ROUTE = 'M90 330 C 90 270, 160 270, 165 215 S 150 150, 225 120';

function MapArt({ routeId }) {
  return (
    <svg className="map" viewBox="0 0 300 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="300" height="600" fill="#EAF1FB" />
      {/* Parques y agua */}
      <path d="M-10 470 C 60 430, 130 500, 200 470 C 250 450, 290 480, 320 460 L320 610 L-10 610Z" fill="#CFE2F9" />
      <rect x="196" y="200" width="70" height="48" rx="10" fill="#D7EBDD" />
      <rect x="14" y="70" width="56" height="44" rx="10" fill="#D7EBDD" />
      {/* Manzanas */}
      <rect x="104" y="150" width="54" height="40" rx="8" fill="#DCE8F7" />
      <rect x="215" y="40" width="70" height="52" rx="8" fill="#DCE8F7" />
      <rect x="-10" y="215" width="50" height="76" rx="8" fill="#DCE8F7" />
      <rect x="110" y="330" width="70" height="44" rx="8" fill="#DCE8F7" />
      <rect x="220" y="300" width="70" height="60" rx="8" fill="#DCE8F7" />
      {/* Calles */}
      <g stroke="#fff" fill="none" strokeLinecap="round">
        <path d="M-10 120 C 80 100, 170 160, 320 125" strokeWidth="16" />
        <path d="M44 -10 C 64 140, 22 260, 74 520" strokeWidth="14" />
        <path d="M-10 285 C 100 262, 200 330, 320 280" strokeWidth="18" />
        <path d="M205 -10 C 226 120, 186 250, 240 520" strokeWidth="12" />
        <path d="M-10 400 C 90 380, 190 430, 320 395" strokeWidth="13" />
      </g>
      {/* Ubicación actual (pantalla 1) */}
      <g className="me">
        <circle cx="150" cy="262" r="22" fill="#004AAD" opacity=".16" className="me-pulse" />
        <circle cx="150" cy="262" r="8" fill="#004AAD" stroke="#fff" strokeWidth="3.500" />
      </g>
      {/* Ruta (pantallas 2-4) */}
      <g className="route-layer">
        <path d={ROUTE} stroke="#fff" strokeWidth="11" strokeLinecap="round" fill="none" />
        <path id={routeId} className="route" d={ROUTE} stroke="#004AAD" strokeWidth="5.500" strokeLinecap="round" fill="none" />
        <circle cx="90" cy="330" r="9" fill="#fff" stroke="#004AAD" strokeWidth="4" />
        <g transform="translate(225 120)">
          <circle r="11" fill="#0B1F3A" />
          <rect x="-4" y="-4" width="8" height="8" rx="1.500" fill="#fff" />
        </g>
        <g className="map-car">
          <circle r="18" fill="#004AAD" opacity=".2" />
          <circle r="9" fill="#004AAD" stroke="#fff" strokeWidth="3.500" />
          <animateMotion dur="7s" repeatCount="indefinite" calcMode="spline" keyPoints="0;1;0" keyTimes="0;.5;1" keySplines=".45 0 .55 1;.45 0 .55 1">
            <mpath href={`#${routeId}`} />
          </animateMotion>
        </g>
      </g>
    </svg>
  );
}

const options = [
  { name: 'Economy', time: '3 min', note: 'Cómodo y directo', active: true },
  { name: 'Comfort', time: '5 min', note: 'Más espacio' },
  { name: 'XL', time: '6 min', note: 'Para grupos' },
];

export default function PhoneMockup({ screen, auto = true, interval = 4200, onChange }) {
  const t = useT();
  const [i, setI] = useState(0);
  const controlled = screen !== undefined;
  const cur = controlled ? screen : i;
  const routeId = 'r' + useId().replace(/[^a-zA-Z0-9]/g, '');

  useEffect(() => {
    if (controlled || !auto) return;
    const id = setInterval(() => setI((v) => (v + 1) % 4), interval);
    return () => clearInterval(id);
  }, [controlled, auto, interval]);

  useEffect(() => {
    onChange?.(cur);
  }, [cur, onChange]);

  const on = (n) => `scr ${cur === n ? 'scr--on' : ''}`;

  return (
    <div className="phone" data-screen={cur}>
      <div className="phone-notch" />
      <div className="phone-btn phone-btn--a" />
      <div className="phone-btn phone-btn--b" />
      <div className="phone-screen">
        <MapArt routeId={routeId} />

        <div className="statusbar">
          <span>9:41</span>
          <span className="sb-icons">
            <i /> <i /> <i className="sb-batt" />
          </span>
        </div>

        {/* 0 — Pide */}
        <div className={on(0)}>
          <div className="phone-top">
            <span className="round-btn">
              <Icon name="menu" size={18} />
            </span>
            <span className="round-btn round-btn--blue">
              <Icon name="user" size={18} />
            </span>
          </div>
          <div className="sheet">
            <div className="sheet-handle" />
            <p className="sheet-title">{t('¿A dónde vamos?')}</p>
            <div className="fld">
              <span className="fld-dot fld-dot--from" />
              <span>{t('Mi ubicación actual')}</span>
            </div>
            <div className="fld fld--active">
              <span className="fld-dot fld-dot--to" />
              <span className="typing">{t('Aeropuerto')}</span>
              <i className="caret" />
            </div>
            <div className="recent">
              <span>
                <Icon name="home" size={15} /> {t('Casa')}
              </span>
              <span>
                <Icon name="briefcase" size={15} /> {t('Trabajo')}
              </span>
              <span>
                <Icon name="star" size={15} /> {t('Favoritos')}
              </span>
            </div>
          </div>
        </div>

        {/* 1 — Elige */}
        <div className={on(1)}>
          <div className="phone-top">
            <div className="chip">
              <Icon name="pin" size={14} /> {t('Aeropuerto')}
            </div>
          </div>
          <div className="sheet">
            <div className="sheet-handle" />
            <p className="sheet-title">{t('Elige tu viaje')}</p>
            {options.map((o, k) => (
              <div key={o.name} className={`opt ${o.active ? 'opt--active' : ''}`} style={{ '--k': k }}>
                <span className="opt-icon">
                  <Icon name="car" size={22} />
                </span>
                <span className="opt-name">
                  {o.name}
                  <small>
                    <Icon name="clock" size={11} /> {o.time} · {t(o.note)}
                  </small>
                </span>
                {o.active && <Icon name="check" size={18} className="opt-check" />}
              </div>
            ))}
            <div className="pay">
              <Icon name="wallet" size={16} /> {t('Método de pago')} <b>{t('Efectivo')}</b>
            </div>
            <div className="sheet-btn">{t('Pedir Ride')}</div>
          </div>
        </div>

        {/* 2 — Sigue */}
        <div className={on(2)}>
          <div className="phone-top">
            <div className="chip chip--green">
              <span className="live" /> Tu conductor llega en 3 min
            </div>
          </div>
          <div className="sheet">
            <div className="sheet-handle" />
            <div className="drv">
              <span className="drv-avatar">
                <Icon name="user" size={26} />
              </span>
              <span className="drv-info">
                <b>{t('Tu conductor')}</b>
                <small>
                  <Icon name="star" size={11} /> 4.9 · {t('Placa ABC-123')}
                </small>
              </span>
              <span className="drv-car">
                <Icon name="car" size={26} />
              </span>
            </div>
            <div className="drv-actions">
              <span>
                <Icon name="chat" size={18} /> Chat
              </span>
              <span>
                <Icon name="phone" size={18} /> {t('Llamar')}
              </span>
              <span className="sos">
                <Icon name="sos" size={18} /> SOS
              </span>
            </div>
            <div className="bar">
              <i />
            </div>
          </div>
        </div>

        {/* 3 — Califica */}
        <div className={on(3)}>
          <div className="done">
            <span className="done-check">
              <Icon name="check" size={34} strokeWidth={3} />
            </span>
            <p className="done-title">{t('¡Llegaste!')}</p>
            <p className="done-sub">{t('¿Cómo estuvo tu viaje?')}</p>
            <div className="stars">
              {[0, 1, 2, 3, 4].map((s) => (
                <span key={s} style={{ '--s': s }}>
                  <Icon name="star" size={30} />
                </span>
              ))}
            </div>
            <div className="sheet-btn done-btn">{t('Enviar calificación')}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
