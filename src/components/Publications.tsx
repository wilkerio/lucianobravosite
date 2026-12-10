import { useState } from 'react';
import { PUBLICACOES } from '../data/publicacoes';

const MESES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
const mesAno = (data: string) => `${MESES[Number(data.slice(5, 7)) - 1]} ${data.slice(0, 4)}`;

const FILTROS = [
  { id: 'todas', texto: 'Todas', itens: PUBLICACOES },
  { id: 'empresas', texto: 'Sobre as empresas', itens: PUBLICACOES.filter((p) => p.empresa) },
];
const POR_VEZ = 8;

/** Acervo com filtro e "ver mais". Todos os links ficam no HTML, para o Google. */
export function Publications() {
  const [filtro, setFiltro] = useState(FILTROS[0].id);
  const [limite, setLimite] = useState(POR_VEZ);
  const itens = FILTROS.find((f) => f.id === filtro)!.itens;

  return (
    <div className="pubs">
      <div className="pubs__filtros" role="group" aria-label="Filtrar publicações">
        {FILTROS.map((f) => (
          <button type="button" key={f.id} aria-pressed={filtro === f.id} onClick={() => { setFiltro(f.id); setLimite(POR_VEZ); }}>
            {`${f.texto} (${f.itens.length})`}
          </button>
        ))}
      </div>
      <ul className="pubs__lista">
        {itens.map((p, i) => (
          <li key={p.url} hidden={i >= limite}>
            <a href={p.url} target="_blank" rel="noopener noreferrer">
              <span className="pubs__meta">{`${p.veiculo ?? 'Valor Econômico'} · ${mesAno(p.data)}`}</span>
              <span className="pubs__titulo">{p.titulo}</span>
              <span className="pubs__go" aria-hidden="true">↗</span>
            </a>
          </li>
        ))}
      </ul>
      {limite < itens.length && (
        <button type="button" className="btn btn--line" onClick={() => setLimite(limite + POR_VEZ * 2)}>Ver mais publicações</button>
      )}
      <p className="note">Publicações em espaços de conteúdo patrocinado dos portais.</p>
    </div>
  );
}
