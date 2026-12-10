import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import { MATERIAS } from '../data/content';
import { asset } from '../lib/asset';

const TOTAL = MATERIAS.length;
const volta = (i: number) => (i + TOTAL) % TOTAL;
/** Distância até o centro, pelo caminho mais curto (o carrossel não tem fim). */
const distancia = (i: number, atual: number) => {
  const d = volta(i - atual);
  return d > TOTAL / 2 ? d - TOTAL : d;
};

/** Vitrine de notícias em arco: a matéria do centro fica na frente, com a legenda embaixo. */
export function PressPhones() {
  const palco = useRef<HTMLDivElement>(null);
  const toque = useRef<number | null>(null);
  const [atual, setAtual] = useState(0);
  const [rodando, setRodando] = useState(true);
  const materia = MATERIAS[atual];

  const ir = (i: number) => {
    setRodando(false);
    setAtual(volta(i));
  };

  useEffect(() => {
    const el = palco.current;
    if (!el || !rodando) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setRodando(false);
      return;
    }
    let visivel = false;
    const olho = new IntersectionObserver(([e]) => { visivel = e.isIntersecting; }, { threshold: 0.4 });
    olho.observe(el);
    const relogio = setInterval(() => {
      // não anda com o mouse em cima, com o foco dentro ou com uma matéria ampliada
      if (visivel && !el.matches(':hover, :focus-within') && !document.querySelector(':popover-open')) setAtual((a) => volta(a + 1));
    }, 4000);
    return () => {
      clearInterval(relogio);
      olho.disconnect();
    };
  }, [rodando]);

  const soltar = (e: PointerEvent) => {
    const dx = toque.current === null ? 0 : e.clientX - toque.current;
    toque.current = null;
    if (Math.abs(dx) > 40) ir(atual + (dx < 0 ? 1 : -1));
  };

  return (
    <div className="arco" ref={palco}>
      <ul className="arco__palco" aria-label="Notícias sobre crédito internacional" onPointerDown={(e) => { toque.current = e.clientX; }} onPointerUp={soltar}>
        {MATERIAS.map((m, i) => {
          const d = distancia(i, atual);
          const centro = d === 0;
          return (
            <li key={m.id} data-a={Math.min(Math.abs(d), 3)} style={{ '--lado': Math.sign(d) } as CSSProperties}>
              <button
                type="button"
                className="phone"
                aria-current={centro || undefined}
                aria-label={`${centro ? 'Ampliar' : 'Trazer para o centro'}: ${m.veiculo}, ${m.titulo}`}
                popoverTarget={centro ? `materia-${m.id}` : undefined}
                onClick={(e) => { if (!centro) { e.preventDefault(); ir(i); } }}
              >
                <img src={asset(`midia/${m.id}.webp`)} alt="" width={585} height={690} loading="lazy" draggable={false} />
              </button>
            </li>
          );
        })}
      </ul>

      <div className="arco__legenda" aria-live={rodando ? 'off' : 'polite'}>
        <div key={materia.id}>
          <p className="arco__veiculo">{[materia.veiculo, materia.data, materia.nota].filter(Boolean).join(' · ')}</p>
          <h3>{materia.titulo}</h3>
          <a href={materia.url} target="_blank" rel="noopener noreferrer">Ler na fonte original ↗</a>
        </div>
      </div>

      <div className="arco__nav">
        <button type="button" onClick={() => ir(atual - 1)} aria-label="Notícia anterior">←</button>
        <div className="arco__pontos">
          {MATERIAS.map((m, i) => (
            <button type="button" key={m.id} aria-label={`Notícia ${i + 1} de ${TOTAL}`} aria-current={i === atual || undefined} onClick={() => ir(i)} />
          ))}
        </div>
        <button type="button" onClick={() => ir(atual + 1)} aria-label="Próxima notícia">→</button>
        <button type="button" onClick={() => setRodando(!rodando)} aria-label={rodando ? 'Pausar' : 'Retomar'}>{rodando ? '❚❚' : '▶'}</button>
      </div>

      {MATERIAS.map((m) => (
        <div key={m.id} id={`materia-${m.id}`} popover="auto" className="janela">
          <button type="button" className="janela__fechar" popoverTarget={`materia-${m.id}`} popoverTargetAction="hide" aria-label="Fechar">×</button>
          <img src={asset(`midia/${m.id}.webp`)} alt={`Print da matéria: ${m.titulo}`} width={585} height={690} loading="lazy" />
          <p><strong>{m.titulo}</strong>{[m.veiculo, m.data, m.nota].filter(Boolean).join(' · ')}</p>
          <a href={m.url} target="_blank" rel="noopener noreferrer">Conferir na fonte original ↗</a>
        </div>
      ))}
    </div>
  );
}
