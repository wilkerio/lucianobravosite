import { useEffect, useState } from 'react';

/** Fecha a seção com a pergunta que a próxima responde. */
export function Bridge({ pergunta, para }: { pergunta: string; para: string }) {
  return (
    <a className="ponte reveal" href={`#${para}`}>
      <span>{pergunta}</span>
      <i aria-hidden="true">↓</i>
    </a>
  );
}

const ETAPAS = [
  ['desafio', 'O problema'],
  ['mercado', 'O cenário'],
  ['caminho', 'A saída'],
  ['quem', 'Quem conduz'],
  ['estrutura', 'A estrutura'],
  ['midia', 'As provas'],
  ['duvidas', 'Dúvidas'],
  ['contato', 'Diagnóstico'],
];

/** Trilha lateral: mostra em que etapa a pessoa está. */
export function Steps() {
  const [atual, setAtual] = useState(-1);

  useEffect(() => {
    const medir = () => {
      const meio = innerHeight * 0.45;
      let i = -1;
      ETAPAS.forEach(([id], k) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= meio) i = k;
      });
      setAtual(i);
    };
    medir();
    addEventListener('scroll', medir, { passive: true });
    return () => removeEventListener('scroll', medir);
  }, []);

  return (
    <nav className={`etapas${atual >= 0 ? ' is-on' : ''}`} aria-label="Etapas da página">
      {ETAPAS.map(([id, nome], k) => (
        <a key={id} href={`#${id}`} className={k < atual ? 'is-feita' : undefined} aria-current={k === atual ? 'step' : undefined}>
          <span>{nome}</span>
        </a>
      ))}
    </nav>
  );
}
