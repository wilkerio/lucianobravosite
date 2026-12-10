import { Bridge } from '../components/Funnel';
import { Heading } from '../components/Heading';
import { ESTRUTURA } from '../data/content';
import { asset } from '../lib/asset';

export function Structure({ n }: { n?: string }) {
  return (
    <section className="section dark" id="estrutura">
      <div className="wrap">
        <Heading n={n} eyebrow="Ecossistema ACI" lead="Da análise do ativo à estrutura de capital, em um só ecossistema.">
          Nossa <em>estrutura</em>
        </Heading>
        <ol className="estrutura">
          {ESTRUTURA.map((e) => (
            <li key={e.nome} className="reveal">
              <div className="estrutura__num">
                <strong>{e.destaque}</strong>
                <span>{e.legenda}</span>
              </div>
              <div className="estrutura__marca">
                {e.logo ? <img src={asset(`marca/${e.logo}`)} alt={e.nome} loading="lazy" /> : <h3>{e.nome}</h3>}
              </div>
              <p className="estrutura__tipo">{e.tipo}</p>
              <p>{e.texto}</p>
              {e.url && <a href={e.url} target="_blank" rel="noopener noreferrer">Conhecer ↗</a>}
            </li>
          ))}
        </ol>
        <p className="note">Dados informados pelo Ecossistema ACI. Toda operação está sujeita a análise e aprovação; não constituem oferta de crédito.</p>
        <Bridge pergunta="O que o mercado já publicou sobre isso?" para="midia" />
      </div>
    </section>
  );
}
