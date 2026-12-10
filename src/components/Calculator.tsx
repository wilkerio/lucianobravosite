import { useState } from 'react';
import dados from '../data/mercado.json';

const reais = (v: number) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });
const pct = (v: number) => `${v.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}%`;
const milhoes = (v: number) => `R$ ${v.toLocaleString('pt-BR')} milhões`;

/** Quanto o crédito local custa por ano: valor × taxa, sem comparar com promessa nenhuma. */
export function Calculator() {
  const [valor, setValor] = useState(50);
  const [taxa, setTaxa] = useState(String(dados.empresas.valor));
  const t = Math.max(0, Math.min(200, Number(taxa) || 0));
  const juros = valor * 1e6 * (t / 100);

  return (
    <div className="calc reveal">
      <div className="calc__entrada">
        <p className="calc__pais">Brasil · crédito nacional</p>
        <h3>No Brasil, quanto isso custa <em>à sua empresa?</em></h3>
        <label>
          <span>Quanto você tem ou precisa captar<strong>{milhoes(valor)}</strong></span>
          <input type="range" min={10} max={500} step={5} value={valor} onChange={(e) => setValor(Number(e.target.value))} aria-valuetext={milhoes(valor)} />
        </label>
        <label className="calc__taxa">
          <span>Taxa que você paga no Brasil, % ao ano</span>
          <input type="number" inputMode="decimal" min={0} max={200} step={0.01} value={taxa} onChange={(e) => setTaxa(e.target.value)} />
        </label>
      </div>
      <div className="calc__saida" aria-live="polite">
        <small>Juros em um ano, no Brasil</small>
        <strong>{reais(juros)}</strong>
        <span>{`cerca de ${reais(juros / 12)} por mês`}</span>
        <a className="btn calc__solucao" href="#caminho">Veja a solução abaixo ↓</a>
      </div>
      <div className="calc__fora">
        <p className="calc__pais">Crédito internacional</p>
        <p>{`A conta parte de outra base: taxa básica de ${pct(dados.fed.valor)} nos EUA e ${pct(dados.bce.valor)} na zona do euro, mais spread, custos e variação cambial.`}</p>
      </div>
      <p className="note">{`Conta ilustrativa: valor × taxa, sem amortização nem encargos. A taxa inicial é a média do crédito livre para empresas no Brasil (Banco Central, ${dados.empresas.ref}).`}</p>
    </div>
  );
}
