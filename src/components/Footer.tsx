import { AVISO, CONTATO, LINKS, MENU } from '../data/site';
import { Brand } from './Brand';
import { EMPRESAS } from '../data/content';
import { asset } from '../lib/asset';

/** Os logos passam em fila contínua; só a primeira cópia é lida e clicável pelo teclado. */
function Marcas({ copia }: { copia: boolean }) {
  return (
    <ul aria-hidden={copia || undefined} aria-label={copia ? undefined : 'Empresas do ecossistema'}>
      {[...EMPRESAS, ...EMPRESAS].map((e, i) => {
        const extra = copia || i >= EMPRESAS.length;
        const logo = <img src={asset(`marca/${e.logo}`)} alt={extra ? '' : e.nome} loading="lazy" />;
        return (
          <li key={i} aria-hidden={extra || undefined}>
            {e.url ? <a href={e.url} target="_blank" rel="noopener noreferrer" tabIndex={extra ? -1 : undefined}>{logo}</a> : logo}
          </li>
        );
      })}
    </ul>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__topo">
        <div className="footer__marca">
          <Brand />
          <p>Capital internacional para empresas brasileiras.</p>
        </div>
        <div className="footer__contato">
          <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href={LINKS.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
          <a href={LINKS.youtube} target="_blank" rel="noopener noreferrer">YouTube</a>
          <a href={`mailto:${CONTATO.email}`}>{CONTATO.email}</a>
        </div>
      </div>

      <div className="footer__fila">
        <Marcas copia={false} />
        <Marcas copia />
      </div>

      <div className="wrap">
        <nav className="footer__menu" aria-label="Navegação do rodapé">
          {MENU.map((item) => <a key={item.href} href={item.href}>{item.texto}</a>)}
          <button type="button" popoverTarget="privacidade">Privacidade</button>
        </nav>
        <div className="footer__bottom">
          <p>{AVISO}</p>
          <p suppressHydrationWarning>{`© ${new Date().getFullYear()} Luciano Bravo. Todos os direitos reservados.`}</p>
        </div>
      </div>
    </footer>
  );
}
