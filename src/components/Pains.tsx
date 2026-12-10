import { useEffect, useState } from 'react';
import { DORES } from '../data/content';

/** Aviso para o diagnóstico: quais situações a pessoa marcou. */
export const SITUACAO = 'situacao';

const ICONES = [
  // teto
  'M3 6h18M12 21V10M8 14l4-4 4 4',
  // relógio
  'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3.5 2',
  // caixa travado
  'M5 11h14v10H5zM8 11V8a4 4 0 0 1 8 0v3M12 15v2',
];

/** Cartões clicáveis: ao marcar, a pessoa vê o que o crédito internacional muda no caso dela. */
export function Pains() {
  const [marcadas, setMarcadas] = useState<string[]>([]);
  useEffect(() => { dispatchEvent(new CustomEvent(SITUACAO, { detail: marcadas })); }, [marcadas]);
  const alternar = (t: string) => setMarcadas((m) => (m.includes(t) ? m.filter((x) => x !== t) : [...m, t]));
  const quantas = marcadas.length;

  return (
    <>
      <ul className="dor">
        {DORES.map((d, i) => {
          const marcada = marcadas.includes(d.titulo);
          return (
            <li key={d.titulo} className="reveal">
              <button type="button" aria-pressed={marcada} onClick={() => alternar(d.titulo)}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d={ICONES[i]} /></svg>
                <strong>{d.titulo}</strong>
                <span className="dor__texto">{d.texto}</span>
                {marcada && <span className="dor__muda"><b>O que muda</b>{d.muda}</span>}
                <span className="dor__marcar">{marcada ? '✓ É o meu caso' : 'Toque se for o seu caso'}</span>
              </button>
            </li>
          );
        })}
      </ul>
      <div aria-live="polite">
        {quantas > 0 && (
          <div className="dor__seguir">
            <p>
              <strong>{quantas === 1 ? '1 situação marcada' : `${quantas} situações marcadas`}</strong>
              <span>Já vai no seu diagnóstico. Toda operação depende de análise.</span>
            </p>
            <a className="btn" href="#contato">Fazer meu diagnóstico</a>
          </div>
        )}
      </div>
    </>
  );
}
