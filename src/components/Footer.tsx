import { AVISO, CONTATO, LINKS, MENU } from '../data/site';
import { Brand } from './Brand';
import { EMPRESAS } from '../data/content';
import { asset } from '../lib/asset';

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__grid">
        <div>
          <Brand />
          <p>Capital internacional para empresas brasileiras.</p>
        </div>
        <nav aria-label="Navegação do rodapé">
          {MENU.map((item) => <a key={item.href} href={item.href}>{item.texto}</a>)}
          <button type="button" popoverTarget="privacidade">Privacidade</button>
        </nav>
        <div className="footer__col">
          <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href={LINKS.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
          <a href={LINKS.youtube} target="_blank" rel="noopener noreferrer">YouTube</a>
          <a href={`mailto:${CONTATO.email}`}>{CONTATO.email}</a>
        </div>
      </div>
      <ul className="wrap footer__marcas" aria-label="Empresas do ecossistema">
        {EMPRESAS.map((e) => {
          const logo = <img src={asset(`marca/${e.logo}`)} alt={e.nome} loading="lazy" />;
          return <li key={e.nome}>{e.url ? <a href={e.url} target="_blank" rel="noopener noreferrer">{logo}</a> : logo}</li>;
        })}
      </ul>
      <div className="wrap footer__bottom">
        <p>{AVISO}</p>
        <p suppressHydrationWarning>{`© ${new Date().getFullYear()} Luciano Bravo. Todos os direitos reservados.`}</p>
      </div>
    </footer>
  );
}
