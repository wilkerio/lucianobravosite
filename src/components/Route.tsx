import { useEffect, useRef, useState } from 'react';
import { ROTA } from '../data/content';
import { Compare } from './Compare';

const FASES = [
  { nome: 'Preparação', paradas: 3 },
  { nome: 'Estruturação', paradas: 2 },
  { nome: 'Captação', paradas: 1 },
];
const FASE_DA_PARADA = FASES.flatMap((f) => Array<string>(f.paradas).fill(f.nome));

/** O comparativo e, em seguida, o caminho em um painel só: escolhe a parada, vê o detalhe. */
export function Route() {
  const caixa = useRef<HTMLDivElement>(null);
  // -1 só acontece no celular, onde a parada aberta pode ser fechada
  const [atual, setAtual] = useState(0);
  const [rodando, setRodando] = useState(true);
  const [visivel, setVisivel] = useState(false);

  const ir = (i: number) => {
    setRodando(false);
    setAtual(i);
  };

  // avança sozinho só em tela larga, onde a troca não empurra a leitura
  useEffect(() => {
    if (!matchMedia('(min-width: 901px) and (prefers-reduced-motion: no-preference)').matches) {
      setRodando(false);
      // no celular a lista começa fechada: seis linhas para escolher
      if (matchMedia('(max-width: 640px)').matches) setAtual(-1);
      return;
    }
    const el = caixa.current;
    if (!el) return;
    const olho = new IntersectionObserver(([e]) => setVisivel(e.isIntersecting), { threshold: 0.4 });
    olho.observe(el);
    return () => olho.disconnect();
  }, []);

  return (
    <>
      <Compare />
      <p className="note">Comparação geral. Taxas básicas não são a taxa de uma operação: há spread, custos e variação cambial, e as condições dependem de análise. Fontes das taxas no painel de mercado acima.</p>

      <h3 className="jornada__titulo reveal">O seu caminho, <em>parada por parada</em></h3>
      <div className={`jornada${rodando ? ' is-auto' : ''}${visivel ? ' is-visivel' : ''}`} ref={caixa}>
        <p className="jornada__pontas">
          <span>Você está aqui: projeto pronto, capital faltando</span>
          <span>Destino: capital no seu projeto</span>
        </p>
        <div className="jornada__fases" aria-hidden="true">
          {FASES.map((f) => <span key={f.nome} style={{ gridColumn: `span ${f.paradas}` }}>{f.nome}</span>)}
        </div>

        <ol className="jornada__passos">
          {ROTA.map((p, i) => {
            const aberta = i === atual;
            return (
              <li key={p.titulo}>
                <button
                  type="button"
                  className={i < atual ? 'is-feita' : undefined}
                  aria-expanded={aberta}
                  aria-controls={`parada-${i}`}
                  onClick={() => ir(aberta && matchMedia('(max-width: 900px)').matches ? -1 : i)}
                >
                  <i>{i + 1}</i>
                  <span>
                    <small>{FASE_DA_PARADA[i]}</small>
                    {p.titulo}
                    {p.caminhos && <em>2 rotas</em>}
                  </span>
                </button>

                <div className="jornada__painel" id={`parada-${i}`} hidden={!aberta}>
                  {rodando && aberta && (
                    <span className="jornada__tempo" aria-hidden="true" onAnimationEnd={() => setAtual((a) => (a + 1) % ROTA.length)} />
                  )}
                  <div className="jornada__texto">
                    <p className="jornada__onde">{`Parada ${i + 1} de ${ROTA.length} · ${FASE_DA_PARADA[i]}`}</p>
                    <h4>{p.titulo}</h4>
                    <p>{p.texto}</p>
                    <div className="jornada__acoes">
                      {i < ROTA.length - 1
                        ? <button type="button" className="jornada__proxima" onClick={() => ir(i + 1)}>Próxima parada →</button>
                        : <a className="jornada__proxima" href="#contato">Começar pelo diagnóstico →</a>}
                      <button type="button" className="jornada__pausa" onClick={() => setRodando(!rodando)}>{rodando ? '❚❚ Pausar' : '▶ Avançar sozinho'}</button>
                    </div>
                  </div>

                  {p.caminhos ? (
                    <div className="garfo">
                      <p className="garfo__origem">Qual é o momento da empresa?</p>
                      <ul>
                        {p.caminhos.map((c) => (
                          <li key={c.nome}><small>{c.quando}</small><strong>{c.nome}</strong><span>{c.texto}</span></li>
                        ))}
                      </ul>
                    </div>
                  ) : (
                    <div className="troca">
                      <div className="troca__leva">
                        <p><i aria-hidden="true">↑</i>Você traz</p>
                        <ul>{p.leva!.map((t) => <li key={t}>{t}</li>)}</ul>
                      </div>
                      <span className="troca__seta" aria-hidden="true">→</span>
                      <div className="troca__recebe">
                        <p><i aria-hidden="true">✓</i>Você recebe</p>
                        <ul>{p.recebe!.map((t) => <li key={t}>{t}</li>)}</ul>
                      </div>
                    </div>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
      <p className="note">A ordem e as exigências variam conforme a operação. Cada etapa depende de análise, e o aporte depende da aprovação de quem fornece o capital.</p>
    </>
  );
}
