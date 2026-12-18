import { APP_STORE_URL, PLAY_URL } from '../data.js';
import { useT } from '../i18n.jsx';
import { AppleLogo, PlayLogo } from './Icons.jsx';

export default function StoreButtons({ theme = 'dark' }) {
  const t = useT();
  return (
    <div className={`stores stores--${theme}`}>
      <a className="store" href={APP_STORE_URL} target="_blank" rel="noopener noreferrer">
        <AppleLogo size={28} />
        <span>
          <small>{t('Descárgala en la')}</small>
          <strong>App Store</strong>
        </span>
      </a>
      <a className="store" href={PLAY_URL} target="_blank" rel="noopener noreferrer">
        <PlayLogo size={26} />
        <span>
          <small>{t('Disponible en')}</small>
          <strong>Google Play</strong>
        </span>
      </a>
    </div>
  );
}
