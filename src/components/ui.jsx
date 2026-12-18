import { useReveal } from '../hooks.js';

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
  return (
    <Reveal className={`head head--${align} ${light ? 'head--light' : ''}`}>
      {kicker && <span className="kicker">{kicker}</span>}
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </Reveal>
  );
}
