import { useEffect, useState } from 'react';
import { MENU } from '../data/site';
import { Brand } from './Brand';

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`nav${scrolled ? ' is-scrolled' : ''}${open ? ' is-open' : ''}`}>
      <Brand />
      <nav className="nav__links" aria-label="Principal">
        {MENU.map((item) => (
          <a key={item.href} href={item.href} onClick={() => setOpen(false)}>{item.texto}</a>
        ))}
      </nav>
      <a href="/#contato" className="btn btn--ghost btn--sm nav__cta">Fazer diagnóstico</a>
      <button type="button" className="nav__menu" aria-label={open ? 'Fechar menu' : 'Abrir menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
        <span />
        <span />
      </button>
    </header>
  );
}
