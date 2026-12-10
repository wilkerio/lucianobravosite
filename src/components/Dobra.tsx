import { useState, type ReactNode } from 'react';

/** No celular o conteúdo fica recolhido atrás de um botão; em tela maior aparece direto. */
export function Dobra({ rotulo, children }: { rotulo: string; children: ReactNode }) {
  const [aberta, setAberta] = useState(false);

  return (
    <div className={`dobra${aberta ? ' is-aberta' : ''}`}>
      <button type="button" className="dobra__botao" aria-expanded={aberta} onClick={() => setAberta(!aberta)}>{rotulo}</button>
      <div className="dobra__corpo">{children}</div>
    </div>
  );
}
