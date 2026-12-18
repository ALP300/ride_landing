import { APP_STORE_URL, PLAY_URL } from '../data.js';
import { AppleLogo, PlayLogo } from './Icons.jsx';

export default function StoreButtons({ theme = 'dark' }) {
  return (
    <div className={`stores stores--${theme}`}>
      <a className="store" href={APP_STORE_URL} target="_blank" rel="noopener noreferrer">
        <AppleLogo size={28} />
        <span>
          <small>Descárgala en la</small>
          <strong>App Store</strong>
        </span>
      </a>
      <a className="store" href={PLAY_URL} target="_blank" rel="noopener noreferrer">
        <PlayLogo size={26} />
        <span>
          <small>Disponible en</small>
          <strong>Google Play</strong>
        </span>
      </a>
    </div>
  );
}
