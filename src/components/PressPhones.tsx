import { MATERIAS } from '../data/content';
import { asset } from '../lib/asset';
import { Carousel } from './Carousel';

/** Vitrine de notícias: o print de cada matéria dentro de um celular, com link para a fonte. */
export function PressPhones() {
  return (
    <div className="phones">
      <Carousel rotulo="Notícias sobre crédito internacional" trilho="phones__track" auto>
        {MATERIAS.map((m) => (
          <div key={m.id}>
            <button type="button" className="phones__item" popoverTarget={`materia-${m.id}`}>
              <span className="phone">
                <img src={asset(`midia/${m.id}.webp`)} alt={`Print da matéria: ${m.titulo}`} width={585} height={690} loading="lazy" />
              </span>
              <strong>{m.veiculo}</strong>
              <small>{[m.data, m.nota].filter(Boolean).join(' · ')}</small>
              <span className="phones__go">Ampliar</span>
            </button>
            <div id={`materia-${m.id}`} popover="auto" className="janela">
              <button type="button" className="janela__fechar" popoverTarget={`materia-${m.id}`} popoverTargetAction="hide" aria-label="Fechar">×</button>
              <img src={asset(`midia/${m.id}.webp`)} alt="" width={585} height={690} loading="lazy" />
              <p><strong>{m.titulo}</strong>{[m.veiculo, m.data, m.nota].filter(Boolean).join(' · ')}</p>
              <a href={m.url} target="_blank" rel="noopener noreferrer">Conferir na fonte original ↗</a>
            </div>
          </div>
        ))}
      </Carousel>
    </div>
  );
}
