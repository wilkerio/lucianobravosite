import { Bridge } from '../components/Funnel';
import { ESTRUTURA } from '../data/content';
import { asset } from '../lib/asset';

const destacar = (texto: string) => texto.split('**').map((t, i) => (i % 2 ? <b key={i}>{t}</b> : t));

/** Mesmo desenho do slide "Nossa Estrutura": cartões em arco ligados ao ACI. */
export function Structure({ n }: { n?: string }) {
  return (
    <section className="section estr" id="estrutura">
      <div className="wrap">
        <div className="estr__topo reveal">
          <p className="eyebrow"><span>{n}</span>Ecossistema ACI</p>
          <h2>Nossa <b>Estrutura</b></h2>
          <p className="estr__sub">Soluções conectadas para grandes oportunidades</p>
        </div>

        <ol className="estr__cartoes">
          {ESTRUTURA.map((e) => {
            const logo = e.logo && <img src={asset(`marca/${e.logo}`)} alt={e.nome} loading="lazy" />;
            return (
              <li key={e.nome} className="reveal">
                <p className="estr__num"><strong>{e.destaque}</strong><span>{e.legenda}</span></p>
                <div className="estr__corpo">
                  <div className="estr__marca">
                    {e.sobre && <small>{e.sobre}</small>}
                    {logo ? (e.url ? <a href={e.url} target="_blank" rel="noopener noreferrer">{logo}</a> : logo) : <h3>{e.titulo}</h3>}
                  </div>
                  <p className="estr__texto">{destacar(e.texto)}</p>
                  <p className="estr__lema">{e.lema}</p>
                </div>
              </li>
            );
          })}
        </ol>

        <div className="estr__ligacao" aria-hidden="true">
          <svg viewBox="0 0 1000 130" preserveAspectRatio="none">
            <path d="M96 40C96 96 200 94 500 94" />
            <path d="M904 40C904 96 800 94 500 94" />
            <path d="M298 20C298 64 360 60 500 60" />
            <path d="M702 20C702 64 640 60 500 60" />
            <path d="M500 0V40" />
          </svg>
          <span><img src={asset('marca/cor-aci.png')} alt="" loading="lazy" /></span>
        </div>

        <p className="note">Dados informados pelo Ecossistema ACI. Toda operação está sujeita a análise e aprovação; não constituem oferta de crédito.</p>

        <div className="estr__faixa reveal">
          <p>
            <strong>Qual dessas soluções cabe no seu projeto?</strong>
            <span>3 perguntas · menos de 1 minuto</span>
          </p>
          <a className="btn" href="#contato">Fazer meu diagnóstico</a>
        </div>
        <Bridge pergunta="O que o mercado já publicou sobre isso?" para="midia" />
      </div>
    </section>
  );
}
