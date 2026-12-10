import { COMPARATIVO } from '../data/content';
import dados from '../data/mercado.json';

const pct = (v: number) => `${v.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}%`;
const preencher = (t: string) =>
  t.replace('{empresas}', pct(dados.empresas.valor)).replace('{fed}', pct(dados.fed.valor)).replace('{bce}', pct(dados.bce.valor));

/** Crédito nacional x internacional, um ao lado do outro. */
export function Compare() {
  return (
    <div className="versus reveal">
      <table>
        <caption className="sr-only">Comparação entre crédito nacional e crédito internacional</caption>
        <thead>
          <tr>
            <td />
            <th scope="col">Crédito nacional</th>
            <th scope="col">Crédito internacional</th>
          </tr>
        </thead>
        <tbody>
          {COMPARATIVO.map((l) => (
            <tr key={l.criterio}>
              <th scope="row">{l.criterio}</th>
              <td>{preencher(l.nacional)}</td>
              <td>{preencher(l.internacional)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
