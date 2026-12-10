import { useState } from 'react';
import { ROTA } from '../data/content';
import { Compare } from './Compare';

/** O comparativo e, em seguida, o caminho do empresário parada por parada. */
export function Route() {
  // no celular os detalhes de cada parada abrem no toque
  const [aberta, setAberta] = useState(-1);
  return (
    <>
      <Compare />
      <p className="note">Comparação geral. Taxas básicas não são a taxa de uma operação: há spread, custos e variação cambial, e as condições dependem de análise. Fontes das taxas no painel de mercado acima.</p>

      <h3 className="trilha__titulo reveal">O seu caminho, <em>parada por parada</em></h3>
      <div className="trilha">
        <span className="trilha__linha" aria-hidden="true"><i /></span>
        <p className="trilha__ponta">Você está aqui: projeto pronto, capital faltando</p>
        <ol>
          {ROTA.map((p, i) => (
            <li key={p.titulo} className={`reveal${aberta === i ? ' is-aberta' : ''}`}>
              <span className="trilha__no" aria-hidden="true">{i + 1}</span>
              <article>
                <h4>{p.titulo}</h4>
                <p>{p.texto}</p>
                <button type="button" className="trilha__mais" aria-expanded={aberta === i} onClick={(e) => { setAberta(aberta === i ? -1 : i); e.currentTarget.closest('li')!.classList.add('is-in'); }}>
                  {aberta === i ? 'Fechar −' : p.caminhos ? 'Ver os dois caminhos +' : 'O que você leva e recebe +'}
                </button>
                {p.caminhos ? (
                  <div className="trilha__bifurca">
                    {p.caminhos.map((c) => (
                      <div key={c.nome}><small>{c.quando}</small><strong>{c.nome}</strong><span>{c.texto}</span></div>
                    ))}
                  </div>
                ) : (
                  <dl>
                    <div><dt>Você leva</dt><dd>{p.leva}</dd></div>
                    <div><dt>Você recebe</dt><dd>{p.recebe}</dd></div>
                  </dl>
                )}
              </article>
            </li>
          ))}
        </ol>
        <p className="trilha__ponta trilha__ponta--fim">Destino: capital no seu projeto</p>
      </div>
      <p className="note">A ordem e as exigências variam conforme a operação. Cada etapa depende de análise, e o aporte depende da aprovação de quem fornece o capital.</p>
    </>
  );
}
