import { NUMEROS } from '../data/content';

const NOTA = 'Indicadores informados pelo próprio Luciano Bravo e pelo Ecossistema ACI.';

/** Faixa de indicadores. Com `hero`, vira a base da primeira tela (rótulos curtos). */
export function Numbers({ hero = false }: { hero?: boolean }) {
  const Bloco = hero ? 'div' : 'section';
  return (
    <Bloco className={hero ? 'hero__numeros' : 'numbers dark'} aria-label="Indicadores">
      <div className="wrap">
        <dl>
          {NUMEROS.map((n) => (
            <div key={n.texto} className={hero ? undefined : 'reveal'}>
              <dt>{hero ? n.curto : n.texto}</dt>
              <dd data-count>{n.valor}</dd>
            </div>
          ))}
        </dl>
        <p className="note">{NOTA}</p>
      </div>
    </Bloco>
  );
}
