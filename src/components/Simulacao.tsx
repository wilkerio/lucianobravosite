import { useState } from 'react';
import dados from '../data/mercado.json';

const ANOS = 10;
const VALORES = [50, 100, 200]; // milhões de euros

/** R$ em milhões ou bilhões, como no relatório do Ecossistema ACI. */
const curto = (v: number) => {
  const bi = Math.abs(v) >= 1e9;
  const n = (v / (bi ? 1e9 : 1e6)).toLocaleString('pt-BR', { maximumFractionDigits: 2, minimumFractionDigits: 2 });
  return `R$ ${n} ${bi ? (Math.abs(v) < 2e9 ? 'bilhão' : 'bilhões') : 'milhões'}`;
};
// taxas do exemplo, como no relatório do Ecossistema ACI
const TAXA_BRASIL = 19;
const TAXA_PFAI = 7;

/**
 * Mesma operação no Brasil e pelo PFAI. Premissas informadas pelo Ecossistema ACI:
 * Brasil a juros compostos, PFAI a juros simples. Elas precisam ficar escritas na tela.
 */
export function Simulacao() {
  const [euros, setEuros] = useState(100);

  const principal = euros * 1e6 * dados.euro.valor;
  const jurosBr = principal * ((1 + TAXA_BRASIL / 100) ** ANOS - 1);
  const jurosFora = principal * (TAXA_PFAI / 100) * ANOS;
  const diferenca = jurosBr - jurosFora;
  const pct = jurosBr ? (Math.abs(diferenca) / jurosBr) * 100 : 0;

  const lado = (classe: string, titulo: string, rotuloTaxa: string, taxa: number, tipo: string, juros: number) => (
    <div className={`sim__lado ${classe}`}>
      <h4>{titulo}</h4>
      <p className="sim__taxa"><span>{rotuloTaxa}</span><strong>{`${taxa}% a.a.`}</strong></p>
      <dl>
        <div><dt>Custo médio mensal</dt><dd>{curto((principal + juros) / (ANOS * 12))}</dd></div>
        <div><dt>{`Juros ${tipo} em ${ANOS} anos`}</dt><dd>{curto(juros)}</dd></div>
        <div><dt>{`Custo total em ${ANOS} anos`}</dt><dd>{curto(principal + juros)}</dd></div>
      </dl>
    </div>
  );

  return (
    <div className="sim reveal">
      <div className="sim__topo">
        <h3>A mesma operação, <em>lado a lado</em></h3>
        <div role="group" aria-label="Valor da operação">
          {VALORES.map((v) => (
            <button type="button" key={v} aria-pressed={euros === v} onClick={() => setEuros(v)}>{`€ ${v} milhões`}</button>
          ))}
        </div>
      </div>

      <div className="sim__grade">
        {lado('sim__lado--br', 'Cenário Brasil', 'Taxa no mercado privado', TAXA_BRASIL, 'compostos', jurosBr)}

        <div className="sim__meio" aria-live="polite">
          <p>{diferenca >= 0 ? 'Diferença de juros que fica no caixa' : 'Juros a mais pelo PFAI'}</p>
          <strong>{curto(Math.abs(diferenca))}</strong>
          <span><b>{`${pct.toLocaleString('pt-BR', { maximumFractionDigits: 1 })}%`}</b>{diferenca >= 0 ? ' menos juros' : ' mais juros'}</span>
          <a className="btn" href="#contato">Fazer meu diagnóstico</a>
        </div>

        {lado('sim__lado--fora', 'Cenário internacional PFAI', 'Taxa de referência do PFAI', TAXA_PFAI, 'simples', jurosFora)}
      </div>

      <p className="note">
        {`Simulação ilustrativa, não é oferta de crédito nem promessa de taxa. Fonte das taxas e das premissas: Relatório Técnico de Aporte de Capital Internacional do Ecossistema ACI. Brasil calculado a juros compostos, sem pagamentos ao longo dos ${ANOS} anos; PFAI a juros simples, conforme informado pelo Ecossistema ACI. Taxa, prazo e forma de pagamento dependem de análise. Não inclui custos, impostos nem variação cambial, que pode reduzir ou anular a diferença. Euro a R$ ${dados.euro.valor.toLocaleString('pt-BR', { maximumFractionDigits: 4 })} (Banco Central, ${dados.euro.ref}).`}
      </p>
    </div>
  );
}
