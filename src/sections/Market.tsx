import { Calculator } from '../components/Calculator';
import { Dobra } from '../components/Dobra';
import { Bridge } from '../components/Funnel';
import { Heading } from '../components/Heading';
import { FONTES } from '../data/fontes';
import dados from '../data/mercado.json';

const ABR = 'https://agenciabrasil.ebc.com.br/economia/noticia';

const NOTICIAS = [
  { data: '09 dez 2026', titulo: 'Copom mantém juros básicos em 13,75% ao ano pela segunda vez seguida', url: `${ABR}/2026-12/copom-mantem-juros-basicos-em-1375-ao-ano-por-segunda-vez-seguida` },
  { data: '26 nov 2026', titulo: 'Investimento estrangeiro no país chega a US$ 1,416 trilhão em 2025', url: `${ABR}/2026-11/investimento-estrangeiro-no-pais-chega-us-1416-trilhao-em-2025` },
  { data: '09 out 2026', titulo: 'Indústria aponta juros altos como principal barreira ao crédito', url: `${ABR}/2026-10/industria-aponta-juros-altos-como-principal-barreira-ao-credito` },
];

const num = (v: number) => v.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

/** Só taxas básicas entre si: o que a empresa paga no banco aparece separado. */
const BASICAS = [
  { nome: 'Selic', onde: 'Brasil', fonte: 'Banco Central do Brasil', url: FONTES.selic, valor: dados.selic.valor, br: true },
  { nome: 'Fed funds', onde: 'Estados Unidos', fonte: 'Federal Reserve (FRED)', url: FONTES.fed, valor: dados.fed.valor },
  { nome: 'Depósito no BCE', onde: 'Zona do euro', fonte: 'Banco Central Europeu', url: FONTES.bce, valor: dados.bce.valor },
];

/** Cenário em duas leituras: quanto custa o dinheiro e quanto custa para a empresa. */
export function Market({ n }: { n?: string }) {
  return (
    <section className="section ivory mercado" id="mercado">
      <div className="wrap">
        <Heading n={n} eyebrow="O cenário" lead="O custo do dinheiro no Brasil e lá fora, em números oficiais.">
          Quanto custa <em>esperar o banco?</em>
        </Heading>

        <div className="mercado__paineis">
          <Dobra rotulo="Comparar as taxas">
          <div className="painel reveal">
            <p className="paga">
              <span>O que a empresa paga no Brasil</span>
              <strong>{`${num(dados.empresas.valor)}%`}</strong>
              <small>{`ao ano · média do crédito livre para empresas, ${dados.empresas.ref}`}</small>
              <a href={FONTES.empresas} target="_blank" rel="noopener noreferrer">Fonte: Banco Central do Brasil, série 20718 ↗</a>
            </p>
            <h3>Taxas básicas, lado a lado</h3>
            <p className="painel__sub">% ao ano</p>
            <ul className="barras">
              {BASICAS.map((t) => (
                <li key={t.nome} className={t.br ? 'is-br' : undefined}>
                  <div><strong>{t.nome}</strong><small>{t.onde} · <a href={t.url} target="_blank" rel="noopener noreferrer">{`${t.fonte} ↗`}</a></small></div>
                  <span className="barras__trilho"><i style={{ width: `${(t.valor / BASICAS[0].valor) * 100}%` }} /></span>
                  <b>{`${num(t.valor)}%`}</b>
                </li>
              ))}
            </ul>
            <p className="note">Taxas básicas não são a taxa de uma operação. Captação no exterior soma spread, variação cambial, impostos e custos.</p>
          </div>
          </Dobra>
          <Calculator />
        </div>

        <Dobra rotulo="Ver notícias e fontes">
        <ul className="manchetes">
          {NOTICIAS.map((m) => (
            <li key={m.url} className="reveal">
              <a href={m.url} target="_blank" rel="noopener noreferrer">
                <span>{`Agência Brasil · ${m.data}`}</span>
                <strong>{m.titulo}</strong>
                <em>Ler na fonte ↗</em>
              </a>
            </li>
          ))}
        </ul>

        <p className="note">{`Fontes: Banco Central do Brasil, Federal Reserve (FRED), Banco Central Europeu e Agência Brasil. Consulta em ${dados.consultadoEm}.`}</p>
        </Dobra>
        <Bridge pergunta="Existe saída para esse cenário?" para="caminho" />
      </div>
    </section>
  );
}
