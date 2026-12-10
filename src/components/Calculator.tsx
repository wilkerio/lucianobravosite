import { useState } from 'react';
import { FONTES } from '../data/fontes';
import dados from '../data/mercado.json';

const reais = (v: number) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });
const ATALHOS = [10, 50, 100, 500];
const milhoes = (v: number) => `R$ ${v.toLocaleString('pt-BR')} milhões`;

/** Quanto o crédito local custa por ano: valor × taxa, sem comparar com promessa nenhuma. */
export function Calculator() {
  const [valor, setValor] = useState(50);
  const juros = valor * 1e6 * (dados.empresas.valor / 100);

  return (
    <div className="calc reveal">
      <div className="calc__entrada">
        <p className="calc__pais">Brasil · crédito nacional</p>
        <h3>No Brasil, quanto isso custa <em>à sua empresa?</em></h3>
        <label>
          <span>Quanto você tem ou precisa captar?<strong>{milhoes(valor)}</strong></span>
          <input type="range" min={10} max={500} step={5} value={valor} onChange={(e) => setValor(Number(e.target.value))} aria-valuetext={milhoes(valor)} />
        </label>
        <div className="calc__atalhos" role="group" aria-label="Valor a captar">
          {ATALHOS.map((v) => <button type="button" key={v} aria-pressed={valor === v} onClick={() => setValor(v)}>{`R$ ${v} mi`}</button>)}
        </div>
      </div>
      <div className="calc__saida" aria-live="polite">
        <small>Juros em um ano, no Brasil</small>
        <strong>{reais(juros)}</strong>
        <span>{`cerca de ${reais(juros / 12)} por mês`}</span>
        <a className="btn calc__solucao" href="#caminho">Veja a solução abaixo ↓</a>
        <p className="calc__lafora">Lá fora a conta parte de outra base, mais spread, custos e variação cambial.</p>
      </div>
      <p className="note">
        {`Conta ilustrativa: valor × ${dados.empresas.valor.toLocaleString('pt-BR')}% ao ano, sem amortização nem encargos. Taxa média do crédito livre para empresas, ${dados.empresas.ref}. `}
        <a href={FONTES.empresas} target="_blank" rel="noopener noreferrer">Fonte: Banco Central do Brasil ↗</a>
      </p>
    </div>
  );
}
