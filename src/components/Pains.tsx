import { useEffect, useState } from 'react';
import { DORES } from '../data/content';

/** Aviso para o diagnóstico: quais situações a pessoa marcou. */
export const SITUACAO = 'situacao';

export function Pains() {
  const [marcadas, setMarcadas] = useState<string[]>([]);
  useEffect(() => { dispatchEvent(new CustomEvent(SITUACAO, { detail: marcadas })); }, [marcadas]);
  const alternar = (t: string) => setMarcadas((m) => (m.includes(t) ? m.filter((x) => x !== t) : [...m, t]));

  return (
    <>
      <ul className="cols dores">
        {DORES.map((d) => (
          <li key={d.titulo} className={`reveal${marcadas.includes(d.titulo) ? ' is-marcada' : ''}`}>
            <h3>{d.titulo}</h3>
            <p>{d.texto}</p>
            <button type="button" aria-pressed={marcadas.includes(d.titulo)} onClick={() => alternar(d.titulo)}>
              {marcadas.includes(d.titulo) ? '✓ Anotado' : 'É o meu caso'}
            </button>
          </li>
        ))}
      </ul>
      <p className="dores__aviso" aria-live="polite">
        {marcadas.length > 0 && <>Anotado. Isso já vai no seu diagnóstico. <a href="#contato">Ir direto para ele →</a></>}
      </p>
    </>
  );
}
