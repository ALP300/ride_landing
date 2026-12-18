import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import EN from './en.js';

const Ctx = createContext({ lang: 'en', setLang: () => {}, t: (s) => s });

const initial = () => {
  try {
    const saved = localStorage.getItem('ride-lang');
    if (saved === 'en' || saved === 'es') return saved;
  } catch {}
  return (navigator.language || 'en').toLowerCase().startsWith('es') ? 'es' : 'en';
};

const DESC = {
  en: 'Request a ride or delivery in minutes. Ride is now available in the United States: download the app on Google Play and the App Store.',
  es: 'Pide tu viaje o delivery en minutos. Ride ya está disponible en Estados Unidos: descarga la app en Google Play y App Store.',
};

export function LangProvider({ children }) {
  const [lang, setLang] = useState(initial);
  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem('ride-lang', lang);
    } catch {}
    document.title = lang === 'en' ? 'Ride — Rides and delivery from your phone' : 'Ride — Viaja y pide delivery desde tu celular';
    const m = document.querySelector('meta[name="description"]');
    if (m) m.setAttribute('content', DESC[lang]);
  }, [lang]);
  const value = useMemo(() => ({ lang, setLang, t: (s) => (lang === 'en' ? EN[s] ?? s : s) }), [lang]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useLang = () => useContext(Ctx);
export const useT = () => useContext(Ctx).t;
