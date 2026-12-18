import { useReveal } from '../hooks.js';
import { useT } from '../i18n.jsx';

/** Aparición suave al entrar en pantalla. */
export function Reveal({ children, className = '', delay = 0, as: Tag = 'div', ...rest }) {
  const [ref, shown] = useReveal();
  return (
    <Tag
      ref={ref}
      className={`reveal ${shown ? 'reveal--in' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

export function SectionHead({ kicker, title, text, align = 'center', light = false }) {
  const t = useT();
  return (
    <Reveal className={`head head--${align} ${light ? 'head--light' : ''}`}>
      {kicker && <span className="kicker">{t(kicker)}</span>}
      <h2>{t(title)}</h2>
      {text && <p>{t(text)}</p>}
    </Reveal>
  );
}
